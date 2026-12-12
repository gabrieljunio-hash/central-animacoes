# Ferramenta pré-definida por etapa

| Etapa | Ferramenta | Custo em tokens |
|---|---|---|
| Gancho + roteiro | Claude + skill (única etapa com raciocínio pesado) | médio |
| Voz | ElevenLabs (dono gera o mp3) | zero |
| Planos/cenas | Claude gera JSON de planos; motor renderiza | baixo |
| Render | motor do repositório (quadro a quadro + áudio) | zero |
| Legenda | transcrição (Whisper/Cardboard) → script | zero |
| Footage/imagem (dark) | Pexels/Pixabay; Cardboard search_footage | baixo |
| Música/SFX | Cardboard search_music/search_sfx ou CC0 | baixo |
| Capa | Picsart ou gerada em código | baixo |
| Retenção | dono exporta CSV → skill analisa | baixo |

Obs.: Cardboard e Picsart são conectores — conferir limites/custo do plano antes de depender.
