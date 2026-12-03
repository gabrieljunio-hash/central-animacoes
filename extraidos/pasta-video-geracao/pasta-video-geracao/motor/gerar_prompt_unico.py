#!/usr/bin/env python3
"""Regenera PROMPT_UNICO.md (versão para colar no chat) a partir dos arquivos da pasta."""
from pathlib import Path
R = Path(__file__).resolve().parent.parent
arqs = ["CLAUDE.md", "DECISOES.md", *sorted(str(p.relative_to(R)) for p in (R/"regras").glob("0*.md")),
        "motor/MOTOR.md", "modelos/plano_modelo.md", "modelos/folha_personagem_modelo.md"]
out = ["# PROMPT ÚNICO — cole no chat do Claude (sem Claude Code não há montagem automática; use para roteiro, plano de cenas e prompts)\n",
       "Siga TODO o conteúdo abaixo como manual. Comece pelo meu pedido no fim. Pare e espere minha aprovação em cada etapa.\n"]
for a in arqs:
    out += ["\n---", f"## ARQUIVO: {a}", (R/a).read_text(encoding="utf-8")]
out += ["\n---", "## MEU PEDIDO", (R/"PROMPT.txt").read_text(encoding="utf-8")]
(R/"PROMPT_UNICO.md").write_text("\n".join(out), encoding="utf-8")
print("PROMPT_UNICO.md gerado")
