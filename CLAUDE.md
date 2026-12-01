# Canal Dark do Rafael

Aqui roda uma equipe de agentes que produz e publica vídeos de canais dark (faceless) no YouTube, da ideia ao upload, com o mínimo de intervenção do Rafael. O objetivo é monetizar pelo YouTube Partner Program.

## Como a equipe trabalha
- Cada canal tem uma pasta `canais/<slug>/`. A bíblia do canal é `canais/<slug>/canal.md` (nicho, idioma, público, voz, estilo visual, regras). Todo agente lê o canal.md antes de qualquer coisa e nunca contradiz ele.
- Cada vídeo tem uma pasta `canais/<slug>/videos/<AAAA-MM-DD>-<slug-do-video>/` copiada de `canais/_modelo/videos/_modelo/`. O `status.md` do vídeo diz o que foi feito e por quem.
- Os agentes conversam entre si pelos arquivos e pelo `conversa.md` do vídeo: quando um agente questiona ou devolve trabalho pra outro, escreve lá (`[revisor-de-roteiro → roteirista] por que essa CTA no meio?`) e o outro responde embaixo. Isso é o que faz a equipe se autocorrigir.
- O `ceo` coordena e resume. O `supervisor` guarda as regras de monetização e pode barrar qualquer vídeo.
- Use `/novo-canal` pra montar um canal, `/novo-video` pra um vídeo e `/lote` pra produzir vários.

## Regras de monetização (o supervisor barra quem quebrar)
O YouTube não paga vídeo "inautêntico": produzido em massa, repetitivo, com cara de template ou sem valor próprio. Ver `referencias/politica-youtube.md`. Na prática:
1. Cada vídeo tem um **ângulo próprio** (opinião, pesquisa, comparação, história bem contada) escrito no `pauta.md`. Sem ângulo, não sai.
2. **Variar de verdade** entre vídeos: estrutura de roteiro, gancho, estilo de cena, transições, duração. Nunca a mesma receita duas vezes seguidas.
3. Nada de "slideshow narrado" com imagens trocadas: cada cena tem movimento, informação ou demonstração.
4. Nada de persona de IA falando de saúde, finanças ou temas sensíveis como se fosse especialista. Nada de conteúdo chocante ou apelativo.
5. Fatos verificados, com fonte em `fontes.md`. Nunca inventar número, citação ou acontecimento.
6. Rótulo de conteúdo alterado/sintético no upload quando houver cena realista gerada por IA (pessoa, lugar ou evento que parece real).
7. Material de terceiros (YouTube, Pinterest etc.) só em trechos curtos (poucos segundos), de muitas fontes diferentes, alternando e sempre por baixo de gráfico, texto ou narração própria: nunca um vídeo inteiro copiado com legenda. Regra liberada pelo Rafael em 2026-11-30; cada trecho entra no `fontes.md` com link, canal e tempo usado. Prefira licença livre (Commons, Pexels, CC) quando houver. Música de terceiros continua proibida.

## Regras de operação
- **Créditos de IA** (ElevenLabs, Google Flow, Higgsfield quando assinar, qualquer geração paga): sempre mostrar a estimativa de créditos do lote e esperar o ok do Rafael antes de gerar. 720p por padrão. Cada cena tem a duração que ela precisar (o diretor-3d decide pelo áudio da cena). Modelo potente (ex.: Seedance 2.5) só pra cena com pessoa/UGC.
- **Publicação**: o entregador sobe sempre como **privado** e avisa o Rafael (atenção: vídeo privado não conta horas pro YPP, então o Rafael precisa tornar público depois de conferir). Só agenda ou publica sozinho se o `canal.md` tiver `modo_autonomo: sim` (o Rafael liga quando confiar no padrão).
- **Navegador**: Brave (YouTube Studio, ChatGPT, Google Flow). `playwright-cli` pra páginas públicas.
- **Textos** (roteiro, título, descrição, comentário) humanizados conforme `referencias/escrita-humanizada.md`, no idioma do canal.
- **Arquivos pesados**: o arquivista apaga renders e brutos só de vídeos já publicados e com cópia no Drive. Nunca apaga a pasta do vídeo nem o que não foi publicado.

## Skills e ferramentas
- Plugin `youtube-agent` (yt-viral, yt-plan, yt-script, yt-package, yt-seo, yt-chapters, yt-shorts, yt-retention, yt-audit, yt-comment, yt-edit) e a skill `yt-completo`.
- `filmes-em-codigo`: vídeo em código nos estilos da biblioteca do Rafael.
- **Vídeo 100% em filmes-em-codigo** (o Rafael ainda não assina o Higgsfield). Imagens de apoio vêm do ChatGPT e são animadas dentro do filme.
- Conectores que o Rafael tem: ElevenLabs (narração), Google Drive (backup), Canva e Adobe Express (thumbs), HyperFrames (montagem). No Brave: ChatGPT (imagens), Google Flow, YouTube Studio.
- **Use só o que ele tem.** Se uma etapa pedir uma ferramenta que ele não tem (ex.: Pikzels, NexLev), faça com a alternativa nativa e anote qual usou. Tabela completa em `referencias/ferramentas.md`, com o que assinar quando o canal monetizar.
