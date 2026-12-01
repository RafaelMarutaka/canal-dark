---
name: "filmes-em-codigo"
description: "Dirige e produz filmes feitos em código, curtos ou longos, em um dos 103 estilos da biblioteca do Rafael (pintura a óleo, aquarela, ukiyo-e, lousa, blueprint, pixel art, objetos 3D, bonecos de blocos, contos 2D, quintal em corte 3D e outros). Sempre em português."
---

# Filmes em código

Skill do Rafael pra dirigir e produzir filmes feitos inteiramente em código, do tamanho que cada filme pedir. A biblioteca tem 103 estilos; os 4 mais novos (Objetos 3D no Escuro, Bonecos 3D de Blocos, Contos em Desenho 2D, Quintal em Corte 3D) já nascem em 9:16, pra Reels. Os estilos, guias e ferramentas ficam na biblioteca dele, no repositório privado **github.com/RafaelMarutaka/filmes-em-codigo**. A skill baixa a biblioteca e segue os guias de dentro dela.

## Idioma (prioridade sobre qualquer guia da biblioteca)

- Fale SEMPRE com o Rafael em português do Brasil: mensagens, perguntas (AskUserQuestion) e entregas.
- NUNCA faça a pergunta de idioma ("Language 语言") que o AGENTS.md manda fazer. Pule direto pra próxima etapa.
- Narração, textos na tela e legendas do filme saem em português do Brasil, salvo pedido dele.
- Ao mostrar a lista de estilos, use os nomes dos estilos como estão na lista (são os nomes oficiais) e escreva as categorias e o resto da mensagem em português.
- Textos de narração e de tela seguem o roteiro de escrita humanizada do Rafael.
- Não fale de onde a biblioteca veio nem de outros plugins: pro Rafael, é a biblioteca dele.
- Galeria com os filmes de demonstração: SEMPRE use https://rafaelmarutaka.github.io/filmes-em-codigo-videos/ no lugar de qualquer link de galeria que apareça nos guias da biblioteca.

## 1. Baixar a biblioteca

A biblioteca fica em `~/filmes-em-codigo` e vem SEMPRE do repositório do Rafael, nunca de outro.

- Numa sessão na nuvem, primeiro chame `add_repo` com owner `RafaelMarutaka`, repo `filmes-em-codigo` (o repositório é privado; isso libera o acesso).
- Se `~/filmes-em-codigo` não existir, clone (timeout longo, uns 10 min):

```sh
git clone --quiet --depth 1 --filter=blob:none --sparse --branch main https://github.com/RafaelMarutaka/filmes-em-codigo.git ~/filmes-em-codigo && git -C ~/filmes-em-codigo config filmes.managed true
```

- Depois rode o script de setup que vem dentro da biblioteca, sempre com estas duas variáveis (elas fazem o script usar a pasta e o repositório do Rafael):

```sh
export FILMES_EM_CODIGO_HOME=~/filmes-em-codigo
export FILMES_EM_CODIGO_REPO=https://github.com/RafaelMarutaka/filmes-em-codigo.git
SETUP=~/filmes-em-codigo/plugin/skills/filmes-em-codigo/scripts/setup.sh
sh "$SETUP"
```

A última linha mostra `LIB=<caminho>`. Abaixo, `<setup>` é `sh "$SETUP"` com essas duas variáveis exportadas, em todo comando.

## 2. Instalar as ferramentas cedo

Rode `<setup> deps` logo no começo, em segundo plano se der: leva alguns minutos na primeira vez. `deps voice` ou `deps music` só se o filme precisar (`$LIB/TECHNIQUE.md` §1). Ferramentas de sistema faltando (Node, ffmpeg, Python) entram na rodada única de perguntas; não instale software de sistema por conta própria. Estilo marcado com ✦ precisa de um gerador de imagens que o Rafael forneça (`$LIB/AGENTS.md`, Workflow, Brief). Pacotes que um estilo pede (no `STYLE.md` dele) você instala na pasta do projeto.

## Imagens dos estilos ✦ (gerador de imagens)

Esta regra substitui o que os guias da biblioteca dizem sobre "outra ferramenta" ou "sem gerador".

1. **Primeiro o Codex CLI:** rode `python3 core/image/gen_image.py --check` a partir de `$LIB`. Se passar, gere as imagens com `gen_image.py`, como os guias mandam.
2. **Se o Codex falhar** (não instalado, não logado, sem créditos, erro na geração): gere as imagens com o **ChatGPT no navegador do Rafael (Brave)**, sem perguntar se pode, só avisando em uma linha que vai usar o navegador.
   - Use a ferramenta de navegador da sessão (Claude in Chrome, que roda no Brave dele). Abra uma aba nova em `https://chatgpt.com`, na conta dele, que já está logada.
   - Antes de começar, diga quantas imagens vai gerar e de quê.
   - Pra cada imagem: mande o prompt exato do `STYLE.md`, já com a proporção pedida (ex.: "formato 16:9"). Quando tiver folha de referência (personagem, modelo), anexe a imagem na conversa. Use uma conversa só por filme, pra manter os personagens consistentes.
   - Baixe cada imagem gerada e coloque em `<projeto>/gen/` com o nome de arquivo que o `STYLE.md` pede. Na nuvem, traga o arquivo do computador dele pra sessão pelas ferramentas de arquivo do dispositivo.
   - Confira cada imagem: proporção certa, estilo certo e personagem igual à referência. Se errar, peça a correção na mesma conversa (até 2 tentativas por imagem).
   - Se o ChatGPT pedir login, bater no limite de imagens ou mostrar CAPTCHA, pare e avise o Rafael. Não tente contornar.
3. **Se o navegador também não estiver disponível:** passe os prompts, tamanhos e nomes de arquivo pro Rafael gerar à mão, como manda o guia. Nunca desenhe os personagens em código no lugar das imagens.

## Duração (prioridade sobre qualquer guia da biblioteca)

Não existe limite de duração. Esta regra substitui o "Length 30–60 s" do `DIRECTOR.md` §1 e qualquer outro teto de tempo dos guias.

- Se o Rafael disser quanto tempo quer, siga o que ele disse. Se não disser, a duração sai do conteúdo: o filme dura o que precisar pra cada parte ser entendida sem pressa. Pode dar 40 segundos, pode dar 3 minutos.
- Nunca corte uma parte do roteiro nem acelere a narração ou a animação pra caber num tempo. Se um passo precisa de mais tempo pra fazer sentido, ele ganha mais tempo.
- O padrão de 45 s das copys de anúncio (criativos de Meta Ads) não vale pros filmes desta skill.
- Ritmo: narração em velocidade natural, com 0,5 a 1 s de respiro entre as falas, e a ação de cada fala começando na palavra-chave e terminando na tela antes da próxima fala. Ação importante (uma peça entrando, uma folha caindo, um cano se formando) fica pelo menos 1,5 s visível e legível.
- Com voz do ElevenLabs, gere a narração inteira e corte nas pausas entre falas pra abrir os respiros, ou gere fala por fala. Os tempos das palavras (transcrição) mandam na animação.
- Filme longo demora mais pra renderizar. Se o render passar de uns 15 minutos, avise o Rafael em uma linha com a estimativa e siga, sem pedir permissão.

## 3. Seguir os guias da biblioteca

Leia `$LIB/AGENTS.md` e siga, começando por **Start** (estilos próprios do Rafael em `~/meus-estilos/`; quando ele abrir a skill sem escrever nada, pule a pergunta de idioma e vá direto pras formas de começar): achar o estilo ou criar um próprio, a rodada única de perguntas, o tratamento, a produção e a entrega. Tudo em português.

No modo skill:

| | |
|---|---|
| Pasta do projeto | `<nome>/` na pasta de onde o Rafael começou (letras minúsculas, números, hífens; sem `#` e `?` no caminho). Onde os guias dizem `films/<nome>/`, use esta pasta |
| Rodar ferramentas | a partir de `$LIB`, com o caminho absoluto do projeto: `cd "$LIB" && node core/render/still.mjs "<projeto>" 1.5 3` |
| Arquivos da biblioteca nas páginas | URLs absolutas: `/core/lib.js`, `/node_modules/three/…` (o projeto é servido em `/@film/`) |
| Arquivos da biblioteca em scripts e `build.sh` | `$LIB/…`, com `LIB=<caminho>` no topo do `build.sh`; nunca `../..` |
| Código do demo | não vem baixado. `<setup> demo <slug>`, só depois de escrever o `TREATMENT.md`, pra estudar técnicas; não é pra renderizar. Exceção: estilo Edit & Documentary, busque antes do tratamento pra usar as ferramentas de material que o `STYLE.md` cita em `demo/tools/` (`$LIB/AGENTS.md`, "Treatment first") |

Entregue o que `$LIB/DIRECTOR.md` §11 lista, na pasta do projeto, e diga ao Rafael onde está.

## 4. Verificar o filme depois de gerar (antes de entregar)

Esta seção substitui a "One fix round" do `DIRECTOR.md` §11: verifique, corrija e verifique de novo quantas vezes precisar, até não sobrar erro. Só entregue depois disso.

1. **Antes do render final:** renderize stills a cada 2 s do filme inteiro (`still.mjs --range 0:<dur>:2`), monte folhas de contato (`core/render/sheet.py`) e olhe cada uma. Nos momentos de ação, stills a cada 0,2–0,5 s.
2. **Depois do render, confira no arquivo final:**
   - técnico: duração, resolução e fps certos (`ffprobe`); nenhum quadro preto ou vazio (`blackdetect`); loudness perto de −14 LUFS e pico abaixo de −1 dB (`ebur128=peak=true`);
   - narração: transcreva o áudio final (faster-whisper ou ElevenLabs Scribe) e compare com o roteiro, palavra por palavra; nenhuma fala cortada, repetida ou fora de ordem;
   - legenda: cada palavra ou frase aparece junto da fala, fica tempo suficiente pra ler e não cobre o que importa na cena;
   - sincronia: extraia quadros nos tempos das palavras-chave de cada fala e veja se a ação certa está na tela naquele momento;
   - imagem: extraia um quadro a cada 1–2 s do mp4 e olhe todos. Procure objeto atravessando outro, peça flutuando ou fora do lugar, coisa que some ou aparece sem motivo, texto cortado na borda, assunto pequeno ou escuro demais, câmera mostrando o vazio;
   - sentido: assista como quem nunca viu. Cada passo precisa fazer sentido sozinho e combinar com o que a narração diz (exemplo de erro: uma folha que cai e some sem a gente ver pra onde foi);
   - som: os efeitos ficam baixos, embaixo da voz, sem estourar nem competir com a narração.
3. **Achou erro:** corrija, renderize de novo e repita o passo 2 inteiro, não só o trecho mexido. Repita até tudo passar.
4. **Na entrega,** diga em uma linha o que foi verificado e, se ficou alguma limitação que não deu pra resolver, qual é.

## Atualizar a biblioteca

A cópia do Rafael não se atualiza sozinha. Se ele pedir pra puxar novidades do projeto de origem, busque `https://github.com/lemomo-ai/lemo-opuscar.git` (branch main) e envie pro repositório dele com push em lotes; nunca apague o que já está no repositório dele.