# Canal: Steel Arteries (slug: infra-explicada)

modo_autonomo: nao        # sim = o entregador agenda e publica sozinho

## Identidade
- Nicho: infraestrutura, logística e indústria explicadas (portos, navios, ferrovias, cabos submarinos, energia, água, cadeias de suprimento). Foco no "por que é assim" e "quanto custa", não só "como funciona".
- Idioma e país-alvo: inglês, público EUA/Reino Unido/Canadá/Austrália (maior CPM; ver `referencias` da pesquisa em `/mnt/project-files/novo-canal/nichos.md`). Escolha do idioma: recomendação do Claude, aprovada implicitamente pelo Rafael ao mandar prosseguir; confirmar se ele quiser português.
- Público: adultos de 20 a 45 anos, curiosos, que gostam de entender como o mundo físico funciona e por que as coisas custam o que custam. Procuram "how does X work", "why is X so expensive", "who controls X".
- Promessa do canal (1 frase): Você aprende, em 8 a 12 minutos, por que as coisas que movem o mundo (navios, trens, cabos, redes) são do jeito que são e quem paga a conta.
- Nome, @ e link: **Steel Arteries** (escolhido pelo Claude a pedido do Rafael em 2026-11-30). Na busca do YouTube de 2026-11-30 não apareceu canal com esse título. O @ só se confirma na criação do canal no Studio. "Quiet Machinery", "The Long Haul" e "How It Ships" foram descartados: já existem canais com esses nomes.

## Voz
- voice_id ElevenLabs: **Hartley** `mwQAr9Sf3hyS0e4rIpYV` (britânico, curioso, feito pra YouTube explainer e geografia; lida bem com nomes de lugar e números). Escolhida pelo Claude a pedido do Rafael. Reserva: Reid `wrHdxd5OU8KhX2yo1gWt` (americano, calmo). Fixa pro canal inteiro. Antes de gerar o primeiro vídeo, testar um trecho curto de roteiro (estimativa de créditos antes).
- Tom: calmo, curioso, direto, com opinião. Um amigo que explica algo fascinante, sem tom de aula.
- Usamos: números concretos com fonte, comparação ("é como..."), frase curta depois de frase longa, pergunta que o próprio vídeo responde. Evitamos: vocabulário de IA (ver `referencias/escrita-humanizada.md`), "let's dive in", "in today's video", "game-changer", gancho com promessa vazia, fechamento resumindo tudo.

## Visual
- Estilos permitidos (alternar entre eles, nunca o mesmo duas vezes seguidas): blueprint, objetos 3D, lousa, quintal em corte 3D, bonecos de blocos. IDs exatos a confirmar com a skill `filmes-em-codigo` na decupagem.
- Mapas animados, diagramas, cortes transversais, gráficos de custo e linhas do tempo são o núcleo de cada cena. Cena é movimento, informação ou demonstração, nunca imagem parada.
- Material orgânico (filmagem real de fundo): só de fonte licenciada (Pexels, Pixabay, Wikimedia Commons CC0/domínio público, NASA e órgãos públicos com licença livre), sempre registrado em `fontes.md` com link e licença, e usado como textura dentro de cena com gráfico ou legenda que adiciona informação. NUNCA vídeo de outro canal do YouTube.
- Paleta e fonte das legendas: a definir na decupagem do primeiro vídeo e fixar. Legenda palavra por palavra, grande, contraste alto.
- Estilo de thumbnail: um objeto grande e reconhecível (navio, contêiner, cabo), 3 a 4 palavras, uma pergunta ou número. Feita no Canva, Adobe Express ou HTML.

## Formato
- Duração dos vídeos longos: 7 a 12 minutos (a pesquisa achou vídeos de ~8 min de canais pequenos com 300 a 650 mil views). Varia de vídeo pra vídeo.
- Frequência: 2 a 3 longos por semana no início. Shorts: a decidir depois dos 3 primeiros longos.
- Estruturas de roteiro já usadas (o produtor alterna): nenhuma ainda. Catálogo: história narrada, problema e solução, comparação A x B, quebra de mito, jornada ("siga o dado/a carga"), análise de custo, caso de risco.

## Orçamento
- Créditos de IA por vídeo (teto): sem teto fixo (Rafael, 2026-11-30: "pode usar quantos quiser"). Mesmo assim, a regra do CLAUDE.md vale: mostrar a estimativa do lote e esperar o ok do Rafael antes de gerar qualquer coisa paga. Padrão 720p e só ElevenLabs por enquanto.
- Assinaturas ativas: só ElevenLabs (confirmado pelo Rafael em 2026-11-30). Higgsfield, Pikzels e NexLev/vidIQ não (ver `referencias/ferramentas.md`).

## Regras do canal
- Nada de conselho de saúde, finanças ou investimento. Economia só como explicação de como a cadeia funciona.
- Todo número tem fonte em `fontes.md`. Sem fonte, não entra.
- Cada vídeo tem ângulo próprio escrito na pauta.
- Sem conteúdo chocante: acidente e crise só quando explicam o sistema.

## Monetização
- Status YPP: inscritos 0 / 1.000 · horas 0 / 4.000 (ou Shorts 10 mi views/90 dias)
- Canal criado no YouTube pelo Rafael em 2026-11-30. Login e senha ficam só com o Rafael: nenhum agente guarda credenciais nem faz login por ele.
