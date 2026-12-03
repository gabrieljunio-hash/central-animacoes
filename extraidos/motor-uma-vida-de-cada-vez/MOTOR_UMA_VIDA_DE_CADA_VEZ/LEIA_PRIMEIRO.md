# Motor "Uma Vida de Cada Vez" — como usar em uma conversa nova

1. Envie este ZIP na conversa e diga: "Use o motor para criar o episódio N" + roteiro aprovado + MP3 das vozes.
2. O Claude descompacta em /home/claude/anim (`unzip -o ... -d /home/claude/anim`), lê o CLAUDE.md e segue o passo a passo.
3. Nada precisa ser recriado: os cenários, personagens, sons e ferramentas já estão prontos. Ep. 1 e 2 estão incluídos como exemplo funcionando.
4. Para ver tudo funcionando de ponta a ponta (ex.: ep. 2): `setsid nohup ferramentas/rodar_episodio.sh ep02 > /dev/null 2>&1 &`.
5. As regras de produção do usuário (sem silêncio > 1,5 s, braços invertidos, passos do áudio do usuário, capa por episódio...) estão no topo do CLAUDE.md.
Os arquivos originais do kit (CLAUDE.md, LEIA_PRIMEIRO.md, PROMPT.txt) estão em docs/ para consulta.
