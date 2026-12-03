#!/usr/bin/env python3
"""
MOTOR GENÉRICO DE MONTAGEM (ver motor/MOTOR.md)

Lê um episodio.json (lista de cenas já geradas: imagens ou clipes) e monta o vídeo
vertical com câmera, transições, acabamento, legenda e áudio, usando só ffmpeg.

Comandos:
  novo NOME                 cria episodios/NOME/episodio.json a partir do modelo
  tabela EP.json            mostra/salva a tabela de aprovação (cena, início, duração, contexto, câmera)
  aprovar EP.json C01 C02   marca cenas como aprovadas ("todas" aprova tudo)
  validar EP.json           confere regras (ritmo, câmera, arquivos, áudio)
  revisar EP.json           gera folha de contato em trabalho/folha_contato.png
  teste EP.json C07         monta só uma cena em saida/teste_C07.mp4
  final EP.json             monta o episódio completo (exige todas as cenas aprovadas)
"""
import argparse, hashlib, json, re, subprocess, sys
from pathlib import Path

MOTOR_VERSAO = "1.1"
ROOT = Path(__file__).resolve().parent.parent
S_UP = 2  # fator de ampliação antes do zoompan (evita tremor de arredondamento)

CAMERAS = ["push-in", "pull-out", "pan-dir", "pan-esq", "tilt-cima", "tilt-baixo", "fixa"]
# nome -> (transição do ffmpeg xfade, duração padrão em s)
TRANSICOES = {
    "corte":    ("fade", 0.04),
    "suave":    ("fade", 0.20),
    "dissolve": ("fade", 0.60),
    "flash":    ("fadewhite", 0.15),
    "whip":     ("slideleft", 0.12),
    "scan":     ("wipeup", 0.30),
    "preto":    ("fadeblack", 0.40),
}
EXT_IMG = {".png", ".jpg", ".jpeg", ".webp"}
LIM = json.loads((Path(__file__).resolve().parent / "limites.json").read_text(encoding="utf-8"))


# ---------- utilidades ----------
def P(p):
    return ROOT / p

def sh(cmd):
    r = subprocess.run([str(c) for c in cmd], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        sys.exit("ERRO no ffmpeg:\n" + " ".join(map(str, cmd))[:600] + "\n" + r.stderr[-1500:])
    return r

def dur_arquivo(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", str(P(path))], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return None

def carregar(ep):
    path = Path(ep)
    cfg = json.loads(path.read_text(encoding="utf-8"))
    cfg["_path"] = path
    cfg.setdefault("formato", {"largura": 1080, "altura": 1920, "fps": 30})
    cfg.setdefault("audio", {})
    cfg.setdefault("legenda", {})
    cfg.setdefault("acabamento", {"grao": True, "vinheta": True})
    if str(cfg.get("motor_versao", "0")).split(".")[0] != MOTOR_VERSAO.split(".")[0]:
        print(f"Aviso: episódio feito para motor {cfg.get('motor_versao')}, motor atual é {MOTOR_VERSAO}.")
    return cfg

def salvar(cfg):
    d = {k: v for k, v in cfg.items() if not k.startswith("_")}
    cfg["_path"].write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")

def transicao(cena):
    nome = cena.get("transicao", "suave")
    if nome not in TRANSICOES:
        sys.exit(f"{cena['id']}: transição '{nome}' não existe. Use: {', '.join(TRANSICOES)}")
    xf, d = TRANSICOES[nome]
    return xf, float(cena.get("transicao_dur", d))

def eh_imagem(arq):
    return Path(arq).suffix.lower() in EXT_IMG

def hex_bgr(h):
    h = h.lstrip("#")
    return f"&H00{h[4:6]}{h[2:4]}{h[0:2]}&"

def tempo_ass(t):
    cs = int(round(t * 100))
    return f"{cs//360000}:{(cs//6000)%60:02d}:{(cs//100)%60:02d}.{cs%100:02d}"


# ---------- câmera ----------
def cam_lista(v):
    """'push-in+pan-dir' ou ['push-in','pan-dir'] -> lista."""
    if isinstance(v, list):
        return v
    return [x.strip() for x in str(v).split("+") if x.strip()]

def cam_valida(v):
    c = cam_lista(v)
    if not c or any(x not in CAMERAS for x in c) or len(c) != len(set(c)):
        return False
    if "fixa" in c and len(c) > 1:
        return False
    zoom = [x for x in c if x in ("push-in", "pull-out")]
    hor = [x for x in c if x in ("pan-dir", "pan-esq")]
    ver = [x for x in c if x in ("tilt-cima", "tilt-baixo")]
    return len(zoom) <= 1 and len(hor) <= 1 and len(ver) <= 1

def cam_texto(v):
    return " + ".join(cam_lista(v))

def zoompan_expr(cam, k, n):
    """Combina até 1 zoom (push-in/pull-out), 1 pan e 1 tilt."""
    c = cam_lista(cam)
    n = max(n, 1)
    cx, cy = "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    mov = [x for x in c if x != "fixa"]
    if "push-in" in c:    z = f"1+{k}*on/{n}"
    elif "pull-out" in c: z = f"{1+k}-{k}*on/{n}"
    elif mov:             z = f"{1+k}"
    else:                 z = f"1+0.015*on/{n}"  # fixa: respiro mínimo
    # com pull-out o espaço de deslocamento diminui: limita ao que cabe no zoom atual
    def lim(expr, eixo):
        return f"min({expr},{eixo}-{eixo}/zoom)" if "pull-out" in c else expr
    x, y = cx, cy
    if "pan-dir" in c:    x = lim(f"(iw-iw/{1+k})*on/{n}", "iw") if "pull-out" in c else f"(iw-iw/zoom)*on/{n}"
    if "pan-esq" in c:    x = lim(f"(iw-iw/{1+k})*(1-on/{n})", "iw") if "pull-out" in c else f"(iw-iw/zoom)*(1-on/{n})"
    if "tilt-baixo" in c: y = lim(f"(ih-ih/{1+k})*on/{n}", "ih") if "pull-out" in c else f"(ih-ih/zoom)*on/{n}"
    if "tilt-cima" in c:  y = lim(f"(ih-ih/{1+k})*(1-on/{n})", "ih") if "pull-out" in c else f"(ih-ih/zoom)*(1-on/{n})"
    return z, x, y


# ---------- render de uma cena ----------
def render_cena(cena, t_out, cfg, destino=None):
    W, H, fps = cfg["formato"]["largura"], cfg["formato"]["altura"], cfg["formato"]["fps"]
    arq = cena.get("arquivo")
    if not arq or not P(arq).exists():
        sys.exit(f"{cena['id']}: arquivo não encontrado ({arq!r}).")
    L = float(cena["duracao"]) + t_out
    n = round(L * fps)
    cam = cena.get("camera", "push-in")
    if not cam_valida(cam):
        sys.exit(f"{cena['id']}: câmera '{cam_texto(cam)}' inválida. Use {', '.join(CAMERAS)}; combine com '+' (ex.: push-in+pan-dir), no máximo 1 zoom, 1 pan e 1 tilt.")
    k = cena.get("camera_intensidade", 0.12)
    img = eh_imagem(arq)
    aplicar_cam = img or cena.get("camera_montagem", False)

    chave = hashlib.md5(json.dumps([cena, t_out, W, H, fps, MOTOR_VERSAO, P(arq).stat().st_mtime],
                                   sort_keys=True).encode()).hexdigest()[:10]
    cache = P("trabalho/cache"); cache.mkdir(parents=True, exist_ok=True)
    out = Path(destino) if destino else cache / f"{cena['id']}_{chave}.mp4"
    if out.exists() and not destino:
        return out

    pre = "" if img else f"fps={fps},tpad=stop_mode=clone:stop_duration={L:.3f},trim=duration={L:.3f},setpts=PTS-STARTPTS,"
    if aplicar_cam:
        z, x, y = zoompan_expr(cam, k, n)
        chain = (f"{pre}scale={W*S_UP}:{H*S_UP}:force_original_aspect_ratio=increase,"
                 f"crop={W*S_UP}:{H*S_UP},setsar=1,"
                 f"zoompan=z='{z}':x='{x}':y='{y}':d=1:s={W}x{H}:fps={fps}")
    else:
        chain = f"{pre}scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1"
    if "tremida" in cena.get("efeito", []):
        sw, sh_ = int(W * 1.08) // 2 * 2, int(H * 1.08) // 2 * 2
        chain += (f",scale={sw}:{sh_},crop={W}:{H}:'(in_w-{W})/2+14*sin(t*55)':"
                  f"'(in_h-{H})/2+14*cos(t*43)'")

    cmd = ["ffmpeg", "-y", "-v", "error"]
    if img:
        cmd += ["-loop", "1", "-framerate", fps, "-t", f"{L:.3f}", "-i", arq]
    else:
        cmd += ["-ss", cena.get("inicio_corte", 0), "-i", arq]
    fc = [f"[0:v]{chain}[v0]"]
    ult = "v0"
    for j, s in enumerate(cena.get("sobreposicoes", []), start=1):
        cmd += ["-i", s["arquivo"]]
        a, b = s.get("inicio", 0), s.get("fim", L)
        fc.append(f"[{ult}][{j}:v]overlay={s.get('x','(W-w)/2')}:{s.get('y','(H-h)/2')}:"
                  f"enable='between(t,{a},{b})'[o{j}]")
        ult = f"o{j}"
    cmd += ["-filter_complex", ";".join(fc), "-map", f"[{ult}]", "-t", f"{L:.3f}", "-r", fps,
            "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "14", "-preset", "veryfast", "-an", out]
    sh(cmd)
    return out


# ---------- legenda ----------
def gerar_ass(cfg):
    leg = cfg["legenda"]
    pal_path = cfg["audio"].get("palavras")
    if not leg.get("ligada", True) or not pal_path or not P(pal_path).exists():
        return None
    palavras = json.loads(P(pal_path).read_text(encoding="utf-8"))
    chaves = {re.sub(r"\W", "", w.lower()) for w in leg.get("palavras_chave", [])}
    W, H = cfg["formato"]["largura"], cfg["formato"]["altura"]
    base = leg.get("tamanho", 92)
    y = leg.get("y", 1300)
    cor = hex_bgr(leg.get("cor_destaque", "#FF8A00"))

    grupos, atual = [], []
    for i, w in enumerate(palavras):
        if atual and (len(atual) >= 3 or w["inicio"] - atual[-1]["fim"] > 0.6):
            grupos.append(atual); atual = []
        atual.append(w)
        if re.search(r"[.!?,;:]$", w["palavra"]):
            grupos.append(atual); atual = []
    if atual:
        grupos.append(atual)

    linhas = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 2", "",
        "[V4+ Styles]",
        "Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,"
        "Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding",
        f"Style: Padrao,{leg.get('fonte','Montserrat ExtraBold')},{base},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,"
        "-1,0,0,0,100,100,0,0,1,9,0,5,40,40,40,1", "",
        "[Events]", "Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text",
    ]
    for gi, g in enumerate(grupos):
        ini = g[0]["inicio"]
        fim = g[-1]["fim"] + 0.12
        if gi + 1 < len(grupos):
            fim = min(fim, grupos[gi + 1][0]["inicio"])
        texto = " ".join(w["palavra"].upper() for w in g)
        escala = 1.0 if len(texto) <= 14 else (0.88 if len(texto) <= 20 else 0.75)
        partes = []
        for w in g:
            t = re.sub(r"[.!?,;:]+$", "", w["palavra"]).upper()
            if re.sub(r"\W", "", w["palavra"].lower()) in chaves:
                partes.append(f"{{\\fs{int(base*escala*1.3)}\\c{cor}}}{t}{{\\r}}")
            else:
                partes.append(f"{{\\fs{int(base*escala)}}}{t}{{\\r}}")
        linhas.append(f"Dialogue: 0,{tempo_ass(ini)},{tempo_ass(fim)},Padrao,,0,0,0,,"
                      f"{{\\an5\\pos({W//2},{y})}}{' '.join(partes)}")
    out = P("trabalho/legenda.ass")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(linhas), encoding="utf-8")
    return "trabalho/legenda.ass"


# ---------- montagem ----------
def montar(cfg, cenas, destino):
    fps = cfg["formato"]["fps"]
    n = len(cenas)
    trans = [transicao(c) for c in cenas[:-1]]
    clips = []
    for i, c in enumerate(cenas):
        t_out = trans[i][1] if i < n - 1 else 0.0
        print(f"  render {c['id']} ({i+1}/{n})")
        clips.append(render_cena(c, t_out, cfg))
    durs = [float(c["duracao"]) for c in cenas]
    total = sum(durs)

    cmd = ["ffmpeg", "-y", "-v", "error"]
    for c in clips:
        cmd += ["-i", c]
    fc, prev, acc = [], "[0:v]", 0.0
    for i in range(n - 1):
        xf, d = trans[i]
        acc += durs[i]
        fc.append(f"{prev}[{i+1}:v]xfade=transition={xf}:duration={d:.3f}:offset={acc:.3f}[x{i}]")
        prev = f"[x{i}]"

    post = ["format=yuv420p"]
    ac = cfg["acabamento"]
    if ac.get("grao", True):    post.append("noise=alls=5:allf=t")
    if ac.get("vinheta", True): post.append("vignette=PI/5")
    ass = gerar_ass(cfg)
    if ass:
        post.append(f"subtitles={ass}")
    fc.append(f"{prev}{','.join(post)}[vout]")

    # áudio
    au = cfg["audio"]
    idx, labels, silencios = n, [], au.get("silencios", [])
    def mudo(extra=""):
        return "".join(f",volume=0:enable='between(t,{s['inicio']},{s['fim']})'" for s in silencios) + extra
    if au.get("narracao") and P(au["narracao"]).exists():
        cmd += ["-i", au["narracao"]]
        fc.append(f"[{idx}:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[nar]")
        labels.append("[nar]"); idx += 1
    if au.get("musica") and P(au["musica"]).exists():
        cmd += ["-stream_loop", "-1", "-i", au["musica"]]
        fc.append(f"[{idx}:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,volume={au.get('musica_db',-14)}dB"
                  f"{mudo()},afade=t=out:st={max(total-1.5,0):.2f}:d=1.5[mus]")
        labels.append("[mus]"); idx += 1
    for j, s in enumerate(au.get("sfx", [])):
        if not s.get("arquivo") or not P(s["arquivo"]).exists():
            continue
        ms = int(float(s.get("t", 0)) * 1000)
        cmd += ["-i", s["arquivo"]]
        fc.append(f"[{idx}:a]aresample=48000,adelay={ms}|{ms},volume={s.get('db',-18)}dB{mudo()}[sfx{j}]")
        labels.append(f"[sfx{j}]"); idx += 1
    tem_audio = bool(labels)
    if len(labels) > 1:
        fc.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,alimiter=limit=0.95[aout]")
    elif labels:
        fc.append(f"{labels[0]}alimiter=limit=0.95[aout]")

    cmd += ["-filter_complex", ";".join(fc), "-map", "[vout]"]
    if tem_audio:
        cmd += ["-map", "[aout]", "-c:a", "aac", "-b:a", "192k"]
    cmd += ["-t", f"{total:.3f}", "-r", fps, "-c:v", "libx264", "-crf", "21", "-preset", "medium",
            "-maxrate", "14M", "-bufsize", "28M",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", destino]
    print("  montagem final...")
    sh(cmd)
    print(f"Pronto: {destino}  ({total:.1f} s)")


# ---------- comandos ----------
def cmd_novo(a):
    pasta = P(f"episodios/{a.nome}")
    if pasta.exists():
        sys.exit("Já existe.")
    pasta.mkdir(parents=True)
    modelo = json.loads((ROOT / "motor/episodio_modelo.json").read_text(encoding="utf-8"))
    modelo["titulo"] = a.nome
    (pasta / "episodio.json").write_text(json.dumps(modelo, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Criado: episodios/{a.nome}/episodio.json")

def tabela_md(cfg, com_frase=False):
    t, linhas = 0.0, []
    cab = "| Cena | Início | Dur. | Contexto | Câmera |" + (" Frase |" if com_frase else "")
    linhas += [cab, "|---|---|---|---|---|" + ("---|" if com_frase else "")]
    for c in cfg["cenas"]:
        cam = " · ".join(x for x in [c.get("enquadramento", ""), cam_texto(c["camera"]) if c.get("camera") else ""] if x)
        if c.get("camera_obs"): cam += f" ({c['camera_obs']})"
        marca = "✅ " if c.get("status") == "aprovada" else ""
        lin = f"| {marca}{c['id']} | {t:.1f}s | {c['duracao']}s | {c.get('contexto','')} | {cam} |"
        if com_frase: lin += f" {c.get('frase','')} |"
        linhas.append(lin)
        t += float(c["duracao"])
    linhas.append(f"\nTotal: {t:.1f} s em {len(cfg['cenas'])} cenas.")
    return "\n".join(linhas)

def cmd_tabela(a):
    cfg = carregar(a.ep)
    md = tabela_md(cfg, a.com_frase)
    (cfg["_path"].parent / "plano_cenas.md").write_text(md, encoding="utf-8")
    print(md)

def cmd_aprovar(a):
    cfg = carregar(a.ep)
    ids = {c["id"] for c in cfg["cenas"]} if "todas" in a.ids else set(a.ids)
    desconhecidos = ids - {c["id"] for c in cfg["cenas"]}
    if desconhecidos:
        sys.exit(f"Cenas inexistentes: {sorted(desconhecidos)}")
    for c in cfg["cenas"]:
        if c["id"] in ids:
            c["status"] = "aprovada"
    salvar(cfg)
    ok = sum(c.get("status") == "aprovada" for c in cfg["cenas"])
    print(f"{ok}/{len(cfg['cenas'])} cenas aprovadas.")

def cmd_validar(a, silencioso=False):
    cfg = carregar(a.ep)
    cenas = cfg["cenas"]
    erros, avisos = [], []
    ids = [c["id"] for c in cenas]
    if len(ids) != len(set(ids)): erros.append("IDs de cena repetidos.")
    total = sum(float(c["duracao"]) for c in cenas)
    for i, c in enumerate(cenas):
        d = float(c["duracao"])
        if not (LIM["duracao_cena"][0] <= d <= LIM["duracao_cena"][1]) and not c.get("longo"):
            avisos.append(f"{c['id']}: duração {d}s fora de {LIM['duracao_cena'][0]}–{LIM['duracao_cena'][1]} s (marque \"longo\": true se for pausa de explicação/clímax).")
        if c.get("longo") and d > LIM["duracao_cena_longa_max"]:
            avisos.append(f"{c['id']}: plano longo de {d}s passa de {LIM['duracao_cena_longa_max']} s.")
        if not cam_valida(c.get("camera", "push-in")):
            erros.append(f"{c['id']}: câmera inválida.")
        if c.get("transicao", "suave") not in TRANSICOES:
            erros.append(f"{c['id']}: transição inválida.")
        arq = c.get("arquivo")
        if c.get("status") == "aprovada" and (not arq or not P(arq).exists()):
            erros.append(f"{c['id']}: arquivo ausente ({arq!r}).")
        if arq and P(arq).exists() and not eh_imagem(arq):
            dv = dur_arquivo(arq)
            if dv and dv + 0.01 < d and not c.get("inicio_corte"):
                avisos.append(f"{c['id']}: clipe de {dv:.1f}s é menor que a cena ({d}s); o último quadro será congelado.")
        if i < len(cenas) - 1:
            _, td = transicao(c)
            if td > min(d, float(cenas[i+1]["duracao"])):
                erros.append(f"{c['id']}: transição ({td}s) maior que a duração da cena.")
    if cenas and cenas[0].get("enquadramento") not in ("close", "detalhe"):
        avisos.append("Gancho: a primeira cena deve ser close/detalhe.")
    cortes = sum(1 for c in cenas[:-1] if c.get("transicao") == "corte")
    if cenas and cortes / max(len(cenas) - 1, 1) > LIM["cortes_secos_max_fracao"]:
        avisos.append(f"{cortes} cortes secos (>{int(100*LIM['cortes_secos_max_fracao'])}% das trocas). Corte seco só para impacto.")
    fl = sum(1 for c in cenas if c.get("transicao") == "flash")
    if fl and not (LIM["flashes"][0] <= fl <= LIM["flashes"][1]): avisos.append(f"{fl} flashes (regra: {LIM['flashes'][0]}–{LIM['flashes'][1]} por vídeo).")
    tr = sum(1 for c in cenas if "tremida" in c.get("efeito", []))
    if tr > LIM["tremidas_max"]: avisos.append(f"{tr} tremidas (regra: até {LIM['tremidas_max']}).")
    push = sum(1 for c in cenas if "push-in" in cam_lista(c.get("camera", "push-in")))
    if cenas and not (LIM["push_in_fracao"][0] <= push / len(cenas) <= LIM["push_in_fracao"][1]):
        avisos.append(f"push-in em {100*push//len(cenas)}% das cenas (referência ~55%).")
    if cfg.get("tipo") == "episodio" and not (LIM["episodio_total_s"][0] <= total <= LIM["episodio_total_s"][1]):
        avisos.append(f"Duração total {total:.1f}s fora de {LIM['episodio_total_s'][0]}–{LIM['episodio_total_s'][1]} s.")
    nar = cfg["audio"].get("narracao")
    if nar and P(nar).exists():
        dn = dur_arquivo(nar)
        if dn and abs(dn - total) > LIM["narracao_diferenca_max_s"]:
            avisos.append(f"Narração tem {dn:.1f}s e as cenas somam {total:.1f}s: ajuste as durações.")
    for s in cfg["audio"].get("silencios", []):
        if s["fim"] - s["inicio"] > LIM["silencio_max_s"]:
            avisos.append(f"Silêncio de {s['fim']-s['inicio']:.1f}s passa do máximo de {LIM['silencio_max_s']} s.")
    aprov = sum(c.get("status") == "aprovada" for c in cenas)
    print(f"Cenas: {len(cenas)} | aprovadas: {aprov} | total: {total:.1f}s")
    for e in erros: print("ERRO :", e)
    for w in avisos: print("AVISO:", w)
    if not erros and not avisos: print("Tudo certo.")
    return erros

def cmd_revisar(a):
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        sys.exit("Instale o Pillow: pip install pillow")
    cfg = carregar(a.ep)
    tmp = P("trabalho/contato"); tmp.mkdir(parents=True, exist_ok=True)
    tw, th, cols = 270, 480, 8
    miniaturas = []
    for c in cfg["cenas"]:
        arq = c.get("arquivo")
        if not arq or not P(arq).exists():
            im = Image.new("RGB", (tw, th), (40, 40, 40))
        elif eh_imagem(arq):
            im = Image.open(P(arq)).convert("RGB")
        else:
            f = tmp / f"{c['id']}.png"
            sh(["ffmpeg", "-y", "-v", "error", "-ss", float(c["duracao"]) / 2, "-i", arq, "-frames:v", "1", f])
            im = Image.open(f).convert("RGB")
        im = im.resize((tw, th))
        d = ImageDraw.Draw(im)
        d.rectangle([0, 0, tw, 18], fill=(0, 0, 0))
        d.text((4, 3), f"{c['id']}  {c['duracao']}s  {cam_texto(c['camera']) if c.get('camera') else ''}", fill=(255, 255, 255))
        d.line([(0, int(th*330/1920)), (tw, int(th*330/1920))], fill=(0, 255, 0), width=1)
        d.line([(0, int(th*1100/1920)), (tw, int(th*1100/1920))], fill=(0, 255, 0), width=1)
        miniaturas.append(im)
    linhas = (len(miniaturas) + cols - 1) // cols
    folha = Image.new("RGB", (cols * tw, linhas * th), (0, 0, 0))
    for i, im in enumerate(miniaturas):
        folha.paste(im, ((i % cols) * tw, (i // cols) * th))
    out = P("trabalho/folha_contato.png")
    folha.save(out)
    print(f"Folha de contato: {out} (linhas verdes = faixa segura y 330–1100)")

def cmd_teste(a):
    cfg = carregar(a.ep)
    cena = next((c for c in cfg["cenas"] if c["id"] == a.id), None)
    if not cena: sys.exit("Cena não encontrada.")
    P("saida").mkdir(exist_ok=True)
    out = P(f"saida/teste_{a.id}.mp4")
    render_cena(cena, 0.0, cfg, destino=out)
    print(f"Pronto: {out}")

def cmd_final(a):
    cfg = carregar(a.ep)
    if not a.forcar:
        pend = [c["id"] for c in cfg["cenas"] if c.get("status") != "aprovada"]
        if pend:
            sys.exit(f"Cenas sem aprovação: {', '.join(pend)}. Aprove ou use --forcar.")
    if cmd_validar(a):
        sys.exit("Corrija os erros acima antes de montar.")
    P("saida").mkdir(exist_ok=True)
    nome = cfg.get("titulo") or cfg["_path"].parent.name
    destino = cfg.get("saida") or f"saida/{re.sub(r'[^A-Za-z0-9_-]+', '_', nome)}.mp4"
    montar(cfg, cfg["cenas"], destino)

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("novo"); s.add_argument("nome"); s.set_defaults(f=cmd_novo)
    s = sp.add_parser("tabela"); s.add_argument("ep"); s.add_argument("--com-frase", action="store_true"); s.set_defaults(f=cmd_tabela)
    s = sp.add_parser("aprovar"); s.add_argument("ep"); s.add_argument("ids", nargs="+"); s.set_defaults(f=cmd_aprovar)
    s = sp.add_parser("validar"); s.add_argument("ep"); s.set_defaults(f=lambda a: cmd_validar(a))
    s = sp.add_parser("revisar"); s.add_argument("ep"); s.set_defaults(f=cmd_revisar)
    s = sp.add_parser("teste"); s.add_argument("ep"); s.add_argument("id"); s.set_defaults(f=cmd_teste)
    s = sp.add_parser("final"); s.add_argument("ep"); s.add_argument("--forcar", action="store_true"); s.set_defaults(f=cmd_final)
    a = ap.parse_args()
    a.f(a)

if __name__ == "__main__":
    main()
