<div align="center">

# 🎬 Canal Dark

### Equipe de agentes do Claude que cria, monta e publica vídeos de canais dark no YouTube

**Nicho → Ideia → Pauta → Roteiro → Revisão → Narração → Cenas → Render → Thumb/SEO → Upload → Análise**

![Agentes](https://img.shields.io/badge/agentes-15-1f6feb?style=for-the-badge)
![YouTube](https://img.shields.io/badge/YouTube-faceless-ff0000?style=for-the-badge&logo=youtube&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-agentes-D97757?style=for-the-badge&logo=anthropic&logoColor=white)

```
/novo-canal   →   /novo-video   →   /lote
```

</div>

---

## ⚡ Como usar

| Comando | O que faz |
|---|---|
| `/novo-canal` | Pesquisa nichos, monta a bíblia do canal, 20 ideias e o calendário |
| `/novo-video <canal> [ideia]` | Um vídeo de ponta a ponta, sobe privado no YouTube |
| `/lote <canal> <N>` | N vídeos em paralelo, uma aprovação de créditos só |
| "CEO, como tá?" | Resumo de todos os canais em 8 linhas |

Você só é chamado pra: escolher o nicho, aprovar os créditos do lote e (até ligar o `modo_autonomo`) apertar publicar.

## 👥 A equipe

| Agente | Faz |
|---|---|
| 👔 **ceo** | Coordena, distribui, cobra e resume |
| 🛡️ **supervisor** | Guarda a monetização: barra vídeo repetitivo, sem fonte ou sem ângulo |
| 🔎 **pesquisador** | Nichos e ideias que estão estourando acima da média |
| 🗂️ **produtor** | Pauta de cada vídeo e calendário do canal |
| ✍️ **roteirista** | Roteiro falado com gancho, retenção e fontes |
| 🧐 **revisor-de-roteiro** | Questiona o roteirista até o roteiro ficar bom |
| 🎙️ **narrador** | Narração no ElevenLabs com a voz do canal |
| 🎥 **diretor-3d** | Decupa as cenas e escolhe a ferramenta mais barata que resolve |
| 📦 **conferente-de-midia** | Confere cada cena gerada e alimenta a biblioteca |
| 🖥️ **operador-de-render** | Monta o vídeo 16:9 e os Shorts 9:16 |
| 👀 **revisor-visual** | Inspeciona o render: sincronia, artefatos, ritmo |
| 🏷️ **empacotador** | Título, thumbs A/B, descrição, tags, capítulos |
| 🚚 **entregador** | Sobe no YouTube Studio (privado ou agendado) |
| 🗄️ **arquivista** | Manda renders antigos pro Drive e libera espaço |
| 📊 **analista** | CTR, retenção e o que mudar no próximo vídeo |

Os agentes conversam pelo `conversa.md` de cada vídeo: o revisor pergunta "por que essa CTA no meio?", o roteirista explica ou corrige. É assim que a equipe se autocorrige.

## 🛡️ Regras que protegem a monetização
O YouTube desmonetiza conteúdo "inautêntico": produzido em massa, repetitivo ou com cara de template. Por isso todo vídeo precisa de ângulo próprio, variação real de estrutura e estilo, fatos com fonte, nada de terceiros sem licença e rótulo de conteúdo sintético quando tiver cena realista de IA. Detalhes em `referencias/politica-youtube.md`.

## 💰 Créditos
Estimativa antes de gerar, sempre. 720p, cada cena com a duração que precisar, cenas coringa reaproveitadas da `biblioteca/`, modelo potente (Seedance) só pra cena com pessoa.

## 🗂️ Estrutura
```
canal-dark/
├── CLAUDE.md
├── .claude/agents/        ← os 15 agentes
├── .claude/skills/        ← /novo-canal, /novo-video, /lote, yt-completo, filmes-em-codigo
├── referencias/           ← política do YouTube, escrita humanizada
├── biblioteca/            ← cenas coringa reaproveitáveis
└── canais/<canal>/
    ├── canal.md           ← bíblia do canal
    ├── ideias.md · calendario.md · aprendizados.md
    └── videos/<data-video>/  pauta · roteiro · fontes · conversa · decupagem · render · pacote · status
```

## 🔌 Precisa ter
- Plugin **youtube-agent** instalado (yt-viral, yt-script, yt-package, yt-seo, yt-shorts, yt-retention...)
- Vídeo **100% em filmes-em-codigo** (sem Higgsfield por enquanto)
- Conectores: **ElevenLabs**, **Google Drive**, Canva, Adobe Express, HyperFrames
- Brave logado no YouTube Studio, ChatGPT e Google Flow
- Sem assinatura nova: o que faltar é feito com alternativa nativa. Quando monetizar, assinar **NexLev/vidIQ**, **Pikzels** e **Higgsfield** (lista em `referencias/ferramentas.md`)

<div align="center"><sub>Inspirado no fluxo de agentes mostrado pelo canal Projeto Renda Digital.</sub></div>
