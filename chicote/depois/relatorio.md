# Chicotada · 91.6/100

`http://localhost:3210/` · público `geral` · aparelho `medio`

## Portões medidos: 69.6/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | button.inline-flex.items-center "Enter Dashboard" (data-cta=principal) · topo 466px, base 522px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | button.inline-flex.items-center "Enter Dashboard" · base 631px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 103/103 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 20/20 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 27/27 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 1.85 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: p.mx-auto.max-w-[42rem] |
| ✓ `cls` | 2/2 | CLS 0.002 |
| ✓ `peso` | 3/3 | 289 KB transferidos (orçamento 1200 KB) · JS 195 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="en" · ✓ title com 33 caracteres · ✓ description com 125 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 5/5 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | tipo sistema: fotos não exigidas |
| ✓ `tipografia` | 3/3 | h1 em "Plus Jakarta Sans Variable" (carregada) · 96px a 1440 (mín. 56) · letter-spacing -0.05em (≤ −0,01) · entrelinha 1.02 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 22 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✗ `eixo` | 3.6/4 | 7/8 cards e botões centralizados (ou à direita com texto à esquerda) · 6 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 4/4 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

**eixo**
- button.inline-flex.items-center "Enter Dashboard": fora do eixo (encostado à esquerda)

## Rubrica: 22/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 4/6 | Print 360-dobra: fonte de título carregada (Plus Jakarta Sans, 42px mobile/96px desktop), pílula de versão, CTA pílula 56px com relevo, atmosfera com luz da marca. Não é 6: sistema sem peça visual forte/foto e cards de feature são ícone+texto (tipo sistema dispensa foto, mas o teste do nível cobra). |
| `hero-frase` | 2/4 | h1 existente mantido: 'Next-Gen WhatsApp Gateway Engine.' — curta e na dobra, mas genérica (não diz resultado nem para quem); apoio 'The complete open-source solution for WhatsApp sessions, smart auto-replies, and a robust REST API.' compensa em parte. Reescrever a frase é decisão de posicionamento, fora do polish. |
| `roteiro` | 2.5/3 | Hero (fisgar+CTA) → features (explicar) → tech stack (provar) → chamada final (CTA repetido) → rodapé. CTA em 2 de 6 telas a 360px (aviso do script), sem barra fixa. |
| `metafora` | 3/4 | Balão de conversa aceso: luz verde difusa de cima em toda seção, CTA verde com relevo como botão de enviar, og.svg desenha o balão. Cards ainda são grade uniforme de 6 (sem composição por importância). |
| `composicao` | 3/3 | chicote/composicao.md completo com eixo/peso/porquê em número; medidas de chicote/medidas/ (geral/medio). |
| `costuras` | 2/3 | Gradientes escorrem entre capítulos e o rodapé tem luz própria; cabeçalho flutuante em pílula. Sem elemento que atravesse seções. |
| `copy` | 1.5/2 | Botões dizem a ação ('Enter Dashboard', 'Read Documentation'); nenhuma prova inventada; enxuto 4/4 capítulos. 'Next-Gen'/'Premium' são clichê que ficou por ser copy existente. |
| `publico` | 2/2 | Portões medidos: leitura 27/27 ≥16px, 0 textos <13px, alvos ≥44px, contraste 103/103, reduced-motion respeitado, viewport sem bloquear zoom. |
| `imagem` | 2/3 | og.svg desenhado em código (balão + luz) ligado em layout e landing; prompt do PNG 1200×630 em chicote/prompts.md porque WhatsApp não renderiza og SVG com confiabilidade. Sem foto real do produto (print do painel seria a prova). |

## Avisos (não pontuam, mas pesam na rubrica)
- CTA visível em só 2 de 6 telas de rolagem a 360px: repita o CTA a cada ~1,5 tela ou use barra fixa
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- sem link canonical

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**91.6/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
