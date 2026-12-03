from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256
import json, re, shutil

ROOT = Path(".")
OUT = ROOT / "extraidos"
AUDIT = ROOT / "auditoria"
if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir(parents=True, exist_ok=True)
AUDIT.mkdir(exist_ok=True)

archives = sorted(p for p in ROOT.rglob("*.zip") if ".git" not in p.parts and OUT not in p.parents)
seen, records, errors = {}, [], []

ROUTES = {
    "pasta-video-geracao.zip": ("ferramentas/geracao-de-video", "pasta-video-geracao/"),
    "motor-uma-vida-de-cada-vez.zip": ("motores/uma-vida-de-cada-vez", "MOTOR_UMA_VIDA_DE_CADA_VEZ/"),
    "pacote-base.zip": ("series/motor-aventura", ""),
    "fontes.zip": ("series/plantao-da-madrugada/episodios/ep02/fontes", "episodios/ep02/"),
    "pacote-pronto.zip": ("series/plantao-da-madrugada/pacote-pronto", "pacote_plantao/"),
}

def safe_name(name):
    p = Path(name.replace("\\", "/"))
    if p.is_absolute() or ".." in p.parts:
        raise ValueError("caminho inseguro")
    return p

for archive in archives:
    if archive.name not in ROUTES:
        errors.append({"pacote": archive.as_posix(), "erro": "Pacote sem rota de organização"})
        continue
    destination_root, strip_prefix = ROUTES[archive.name]
    try:
        with ZipFile(archive) as z:
            for info in z.infolist():
                if info.is_dir():
                    continue
                rel = safe_name(info.filename)
                if strip_prefix:
                    prefix = Path(strip_prefix)
                    try: rel = rel.relative_to(prefix)
                    except ValueError: pass
                if not rel.parts or rel.name == ".gitkeep" or "__pycache__" in rel.parts or rel.suffix == ".pyc" or rel.name == ".DS_Store":
                    records.append({"arquivo": f"{archive.as_posix()}::{info.filename}", "status": "arquivo_auxiliar_ignorado"})
                    continue
                data = z.read(info)
                digest = sha256(data).hexdigest()
                original = f"{archive.as_posix()}::{info.filename}"
                if digest in seen:
                    records.append({"arquivo": original, "status": "duplicata_exata", "igual_a": seen[digest], "sha256": digest, "bytes": len(data)})
                    continue
                dest = OUT / destination_root / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                if dest.exists():
                    dest = dest.with_name(dest.stem + "__" + digest[:8] + dest.suffix)
                dest.write_bytes(data)
                seen[digest] = dest.as_posix()
                records.append({"arquivo": original, "status": "extraido", "destino": dest.as_posix(), "sha256": digest, "bytes": len(data)})
    except Exception as e:
        errors.append({"pacote": archive.as_posix(), "erro": str(e)})

(AUDIT / "inventario.json").write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
summary = {
 "pacotes": len(archives), "arquivos_processados": len(records),
 "extraidos": sum(x["status"] == "extraido" for x in records),
 "duplicatas_exatas": sum(x["status"] == "duplicata_exata" for x in records),
 "auxiliares_ignorados": sum(x["status"] == "arquivo_auxiliar_ignorado" for x in records),
 "erros": errors
}
(AUDIT / "relatorio-inicial.md").write_text(
 "# Auditoria inicial dos pacotes\n\n" +
 f"- Pacotes encontrados: {summary['pacotes']}\n- Arquivos processados: {summary['arquivos_processados']}\n" +
 f"- Arquivos extraídos: {summary['extraidos']}\n- Duplicatas exatas ignoradas: {summary['duplicatas_exatas']}\n" +
 f"- Arquivos auxiliares ignorados (.gitkeep, cache Python): {summary['auxiliares_ignorados']}\n- Erros: {len(errors)}\n",
 encoding="utf-8")
print(json.dumps(summary, ensure_ascii=False, indent=2))
