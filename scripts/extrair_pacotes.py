from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256
import json
import re

ROOT = Path(".")
OUT = ROOT / "extraidos"
AUDIT = ROOT / "auditoria"
OUT.mkdir(exist_ok=True)
AUDIT.mkdir(exist_ok=True)

archives = sorted(p for p in ROOT.rglob("*.zip") if ".git" not in p.parts and OUT not in p.parents)
seen = {}
records = []
errors = []

def safe_name(name):
    p = Path(name.replace("\\", "/"))
    if p.is_absolute() or ".." in p.parts:
        raise ValueError("caminho inseguro")
    return p

for archive in archives:
    package = re.sub(r"[^a-zA-Z0-9._-]+", "-", archive.stem).strip("-") or "pacote"
    target = OUT / package
    target.mkdir(parents=True, exist_ok=True)
    try:
        with ZipFile(archive) as z:
            for info in z.infolist():
                if info.is_dir():
                    continue
                rel = safe_name(info.filename)
                data = z.read(info)
                digest = sha256(data).hexdigest()
                original = f"{archive.as_posix()}::{info.filename}"
                if digest in seen:
                    records.append({"arquivo": original, "status": "duplicata_exata", "igual_a": seen[digest], "sha256": digest, "bytes": len(data)})
                    continue
                dest = target / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                # Preserve same-name/different-content files inside their package folders.
                if dest.exists():
                    dest = dest.with_name(dest.stem + "__" + digest[:8] + dest.suffix)
                dest.write_bytes(data)
                seen[digest] = dest.as_posix()
                records.append({"arquivo": original, "status": "extraido", "destino": dest.as_posix(), "sha256": digest, "bytes": len(data)})
    except Exception as e:
        errors.append({"pacote": archive.as_posix(), "erro": str(e)})

(AUDIT / "inventario.json").write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
summary = {
    "pacotes": len(archives),
    "arquivos_processados": len(records),
    "extraidos": sum(x["status"] == "extraido" for x in records),
    "duplicatas_exatas": sum(x["status"] == "duplicata_exata" for x in records),
    "erros": errors,
    "observacao": "Duplicatas por função (não idênticas) serão avaliadas após inspeção do conteúdo; este relatório detecta igualdade byte a byte."
}
(AUDIT / "relatorio-inicial.md").write_text(
    "# Auditoria inicial dos pacotes\n\n" +
    f"- Pacotes encontrados: {summary['pacotes']}\n" +
    f"- Arquivos processados: {summary['arquivos_processados']}\n" +
    f"- Arquivos extraídos: {summary['extraidos']}\n" +
    f"- Duplicatas exatas ignoradas: {summary['duplicatas_exatas']}\n" +
    f"- Erros: {len(errors)}\n\n" +
    "A igualdade funcional ainda exige comparação do conteúdo e do propósito dos arquivos.\n",
    encoding="utf-8"
)
print(json.dumps(summary, ensure_ascii=False, indent=2))
