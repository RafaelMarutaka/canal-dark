# Status do vídeo

| Etapa | Agente | Situação | Obs. |
|---|---|---|---|
| Pauta | produtor | pendente | |
| Pauta aprovada | supervisor | pendente | |
| Roteiro | roteirista | pendente | |
| Roteiro aprovado | revisor-de-roteiro | pendente | |
| Narração | narrador | pendente | créditos: |
| Decupagem + créditos | diretor-3d | pendente | estimado: / aprovado pelo Rafael: |
| Cenas conferidas | conferente-de-midia | pendente | |
| Render | operador-de-render | pendente | |
| Revisão visual | revisor-visual | pendente | |
| Pacote (título, thumb, SEO) | empacotador | pendente | |
| Aprovação final | supervisor | pendente | |
| Upload | entregador | pendente | link: / visibilidade: |
| 48h e 7 dias | analista | pendente | |

## v2 da prévia (2026-12-01)
Rafael achou a v1 pouco dinâmica. v2: 12 janelas de imagem real (Mixkit, licença livre, ver `fontes.md`) alternando com os gráficos, gancho refeito sobre imagem de navio. Sem áudio, sem crédito pago. Render: `filme/prep.sh` e `node filme/render.mjs`. Próximo: ok do Rafael, depois narração ElevenLabs eleven_v4 (Hartley).

## v3 da prévia (2026-12-01)
Rafael gostou das imagens, mas achou a edição e a legenda fracas. v3 refeita no Remotion (`remotion/`): cortes de 2 a 4 s com transição em cunha, legenda palavra por palavra, marcadores de capítulo, números em destaque. Camada de gráficos = render do `filme/` com `?nofoot&nosub` (`remotion/public/iso.mp4`, não versionado). Render: `cd remotion && npm i && npm run render`. Sem áudio, sem crédito pago.
