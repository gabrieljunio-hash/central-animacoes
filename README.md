# Central de Animações

Repositório central para motores, séries, ferramentas, bibliotecas visuais, roteiros e materiais de produção.

## Painel

Abra o [index.html](index.html) para acessar projetos, arquivos extraídos e auditorias.

## Estrutura dos arquivos extraídos

- `extraidos/ferramentas/geracao-de-video/` — motor genérico de montagem por clipes gerados, regras, modelos e prompts.
- `extraidos/motores/uma-vida-de-cada-vez/` — motor 2D, cenas, personagens, roteiros, vozes e ferramentas.
- `extraidos/series/motor-aventura/` — motor 2D Canvas, sons e documentação.
- `extraidos/series/plantao-da-madrugada/episodios/ep02/fontes/` — código, dados e tempos do episódio 2.
- `extraidos/series/plantao-da-madrugada/pacote-pronto/` — motores, episódios, roteiros, vozes e capas do Plantão.

## Referências

- [`referencias/`](referencias/README.md) — poses, luta, animais, expressões, ângulos de câmera, animais e efeitos.

## Ferramentas gerais

- `ferramentas/editor-de-curvas.html` — editor de curvas/easing.
- `auditoria/` — inventário, duplicatas exatas e análise de funções sobrepostas.
- `scripts/extrair_pacotes.py` — extrator seguro; ignora arquivos auxiliares e evita cópias idênticas.

## Pacotes originais

Os ZIPs continuam guardados nas pastas de origem como cópia de segurança. Os arquivos internos já foram extraídos para as pastas acima.

## Projetos originais

- [Motor 3D Viral](https://github.com/gabrieljunio-hash/motor3d-viral)
- [O Plantão da Madrugada](https://github.com/gabrieljunio-hash/serie_planta-madrugada)
- [You Were There / Jesus em Inglês](https://github.com/gabrieljunio-hash/serie_jesus-ingles)
- [Motor Aventura](https://github.com/gabrieljunio-hash/Serie_motor-aventura)
- [Colônia Perdida](https://github.com/gabrieljunio-hash/serie_colonia-perdida)
- [Análises de Vídeos Virais](https://github.com/gabrieljunio-hash/analises-videos-virais)

## Regras de preservação

1. Os repositórios originais permanecem intactos.
2. Cada série mantém seus próprios personagens, cenários, roteiros e regras.
3. Motores reutilizáveis ficam separados das séries.
4. Ferramentas gerais ficam em `ferramentas/`.
5. Não apagar versões diferentes sem verificar se são históricas, específicas de episódio ou substituíveis.
6. Arquivos de mesma função devem ter uma fonte principal documentada; cópias portáteis/históricas ficam identificadas.

Consulte [auditoria/duplicatas-funcionais.md](auditoria/duplicatas-funcionais.md) antes de remover ou substituir qualquer material.
