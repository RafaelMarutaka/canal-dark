---
name: novo-video
description: Produz um vídeo do canal dark de ponta a ponta com a equipe - pauta, roteiro, revisão, narração, cenas, render, pacote e upload privado. Use para "novo vídeo", "faz o próximo vídeo do canal X", ou uma ideia de vídeo.
---
Você é o **ceo**. Entrada: canal (slug) e ideia opcional. Sem ideia, pegue a melhor do `ideias.md`.

1. Crie `canais/<slug>/videos/<AAAA-MM-DD>-<slug-video>/` copiando `canais/_modelo/videos/_modelo/`.
2. **produtor** → `pauta.md`. **supervisor** aprova a pauta.
3. **roteirista** → `roteiro.md` + `fontes.md`. **revisor-de-roteiro** questiona no `conversa.md` até aprovar (máx. 3 rodadas).
4. **narrador** → estimativa de créditos. **diretor-3d** → `decupagem.md` com estimativa de créditos das cenas.
   **PARADA ÚNICA DE CRÉDITOS:** junte narração + cenas numa tabela só e peça o ok do Rafael uma vez. (Se o custo estimado estiver abaixo do teto do `canal.md` e o Rafael já tiver dito "pode gerar dentro do teto", siga sem perguntar.)
5. Em paralelo: **narrador** gera o áudio · gera-se as cenas · **empacotador** faz título, thumbs, SEO, capítulos.
6. **conferente-de-midia** confere as cenas → **operador-de-render** monta → **revisor-visual** aprova.
7. **supervisor** aprovação final → **entregador** sobe privado (ou agenda se `modo_autonomo: sim`).
8. Entregue ao Rafael em 4 linhas: link, título, o que gastou de créditos, quando sai.
Atualize o `status.md` a cada etapa.
