---
name: "yt-completo"
description: "Skill mãe do YouTube: a partir de uma ideia (ou do nicho), roda em sequência as skills do youtube-agent, gera narração e vídeo (longo e Shorts) com a filmes-em-codigo e entrega o pacote completo. Use para 'yt completo', 'faz o vídeo inteiro', 'pacote do vídeo'."
---

# yt-completo (skill mãe)

Orquestra as skills do plugin youtube-agent e a skill filmes-em-codigo de ponta a ponta, **sem parar entre as etapas**. Só para no começo, se faltar informação essencial, e no fim, com o pacote pronto pra aprovação. Nada é publicado: quem grava e sobe o vídeo é o Rafael.

## 0. Perfil do canal (uma vez só)

1. Ler `~/.claude/youtube/canal.md` e `~/.claude/youtube/voice.md` se existirem.
2. Se `canal.md` não existir, perguntar numa única mensagem (só o que faltar):
   - nicho e tema do canal
   - público (quem assiste, idade, nível)
   - idioma e país (PT-BR ou espanhol LATAM)
   - formato: rosto na câmera, narração com b-roll, tela gravada, canal dark
   - modo de vídeo: **gerar** (canal dark, vídeo feito pela filmes-em-codigo), **só editar** (ele grava e manda o arquivo) ou **só textos**
   - estilo visual preferido da biblioteca (se não souber, a filmes-em-codigo ajuda a escolher uma vez e o estilo fica salvo)
   - objetivo: monetizar, vender infoproduto, gerar leads pro WhatsApp
   - tempo disponível por semana
   Salvar as respostas em `~/.claude/youtube/canal.md`.
3. Se ainda não tiver canal/nicho definido, rodar `/yt-viral` em 3 a 5 nichos candidatos que ele citar (ou sugerir candidatos ligados aos produtos dele) e entregar um ranking com o nicho recomendado. Parar aqui até ele escolher.
4. Se `voice.md` não existir e não houver vídeos dele ainda, montar um voice.md provisório a partir do canal.md e do roteiro de escrita humanizada (`/topics/escrita-humanizada.md` na memória), avisando que será refinado depois dos 3 primeiros vídeos.

## 1. Entrada

- Se ele mandou uma ideia: usar.
- Se mandou só "faz o próximo vídeo": rodar `/yt-viral` no nicho do canal.md, escolher a ideia com maior múltiplo sobre a mediana do próprio canal e seguir.
- Se mandou gravação/transcrição: pular o roteiro e começar no passo 3.

## 2. Pipeline (rodar em sequência, sem pedir aprovação entre etapas)

Carregar cada skill com a ferramenta Skill e seguir as regras dela, mas ignorar o "ship it, or change it?" intermediário de cada uma: essa pergunta só aparece uma vez, no final.

1. `/yt-script`: gerar os hooks, escolher o de maior nota no hookscore.py e escrever o roteiro falado com os beats de retenção.
2. `/yt-package`: 3 pares título + texto da thumb, linter no title.py, escolher o melhor e manter 2 reservas.
3. Se houver transcrição da gravação: `/yt-edit` (lista de cortes) e `/yt-chapters` (capítulos validados). Sem gravação: capítulos provisórios a partir do roteiro, marcados como "ajustar depois de gravar".
4. `/yt-seo`: descrição, até 15 tags, as 3 buscas que o vídeo deve ganhar e o teste das buscas contra o título escolhido.
5. `/yt-shorts`: 3 a 5 Shorts tirados do roteiro/transcrição, cada um com primeira linha nova.
6. Comentário fixado: escrever 1 comentário pra fixar (pergunta que puxa resposta).
7. **Vídeo** (conforme o modo de vídeo do canal.md):
   - **gerar**: carregar a skill `filmes-em-codigo` (nunca a lemo-opuscar original) e produzir o vídeo longo em 16:9 no estilo salvo, usando o roteiro do passo 1 como narração (voz pelo ElevenLabs quando ela pedir narração). Depois produzir cada Short do passo 5 em 9:16 no mesmo estilo. Usar o idioma do canal no filme. Não fazer perguntas de briefing que o canal.md e o roteiro já respondem.
   - **só editar**: usar o vídeo que ele mandou; preservar duração, cortes, sequência e fala originais, aplicar os cortes do `/yt-edit`, legendas e elementos por cima, e recortar os Shorts em 9:16 a partir dos trechos do `/yt-shorts`. Não substituir cenas.
   - **só textos**: pular este passo.
   - Sem música de fundo; efeitos sonoros podem. Sem barra de progresso no topo. Metadados só os reais da exportação.
   - Variar transições e elementos visuais de vídeo pra vídeo; nada de repetir a mesma receita.
   - Thumbnail: gerar uma imagem 1280x720 com o texto da thumb escolhido no passo 2, no mesmo estilo visual.

## 3. Regras

- Todo texto humanizado conforme o roteiro de escrita humanizada, no idioma do canal.
- Nunca inventar número, resultado, depoimento ou fonte. Se faltar, escrever sem ele e listar em "Pendências".
- Nunca publicar, agendar ou subir nada no YouTube.
- Monetização: o roteiro precisa trazer ângulo, opinião ou informação própria; nada de vídeo genérico em série, que o YouTube desmonetiza como conteúdo repetitivo.
- Se uma etapa falhar (script Python indisponível, sem transcrição), seguir com o que der e registrar em "Pendências".

## 4. Entrega final

Um único documento (artifact Docs) com:

1. Ideia e por que foi escolhida
2. Roteiro completo (hook escolhido + nota)
3. Título + texto da thumb (escolhido e 2 reservas)
4. Descrição, tags, as 3 buscas-alvo
5. Capítulos
6. Lista de cortes (se houver gravação)
7. Shorts
8. Comentário fixado
9. Pendências (o que ele precisa fornecer ou checar)

E enviar os arquivos (SendUserFile): vídeo longo .mp4 16:9, cada Short .mp4 9:16 e a thumbnail .png.

Terminar com uma única pergunta: **publica assim ou muda alguma parte?**