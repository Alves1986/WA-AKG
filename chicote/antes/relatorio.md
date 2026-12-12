# Chicotada · 44.5/100 (só portões; preencha a rubrica)

`http://localhost:3210/` · público `geral` · aparelho `medio`

## Portões medidos: 44.5/70

| Portão | Nota | Medida |
|---|---|---|
| ✗ `cta-360` | 0/8 | a.w-full.sm:w-auto "Enter Dashboard" (primeiro botão/link da página: o texto não diz a ação (marque com data-cta="principal")) · topo 607px, base 663px, dobra 640px → FORA DA PRIMEIRA TELA |
| ✓ `cta-desktop` | 2/2 | a.w-full.sm:w-auto "Enter Dashboard" · base 675px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✗ `contraste` | 3.5/7 | 88/94 textos passam em 4.5:1 (texto grande: 3:1) · 6 abaixo de 3:1 · sobre imagem (conferir no print): 1 |
| ✗ `alvos` | 1.8/4 | 8/18 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 24/24 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 1.32 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: p.mx-auto.max-w-[42rem] |
| ✓ `cls` | 2/2 | CLS 0.001 |
| ✓ `peso` | 3/3 | 287 KB transferidos (orçamento 1200 KB) · JS 195 KB (orçamento 250 KB) |
| ✗ `seo` | 3.2/4 | ✓ lang="en" · ✓ title com 33 caracteres · ✓ description com 125 caracteres · ✓ 1 h1 · ✗ og:image faltando, viewport ok |
| ✗ `movimento` | 0/2 | com reduced-motion ainda rodam: div.absolute pulse-glow, div.absolute float, div.absolute float, span.animate-ping ping |
| ✗ `atmosfera` | 0/6 | 0/4 capítulos com camada visual (gradiente, luz, textura, foto) · chapados: section.relative.pt-32 "Release v1.7.1-beta.3 is live Next-G; #features; section.py-24.relative "BUILT WITH INDUSTRY STANDARDS Next.j; footer.border-t.border-border/50 "WA-AKG Privacy Terms GitHu |
| ✓ `visual` | 5/5 | tipo sistema: fotos não exigidas |
| ✓ `tipografia` | 3/3 | h1 em "Plus Jakarta Sans Variable" (carregada) · 96px a 1440 (mín. 56) · letter-spacing -0.05em (≤ −0,01) · entrelinha 1 (≤ 1,12) |
| ✗ `profundidade` | 3/5 | 15 elementos com sombra em camadas (mín. 3) · CTA CHAPADO: dê brilho interno, borda inferior e sombra |
| ✓ `eixo` | 4/4 | 0/0 cards e botões centralizados (ou à direita com texto à esquerda) · 0 cards · conteúdo dos cards centralizado |
| ✗ `enxuto` | 2/3 | 1/3 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**contraste**
- span.text-gradient.block "Gateway Engine.": 1:1 (mín. 4.5)
- button.inline-flex.items-center "Enter Dashboard": 1.98:1 (mín. 4.5)
- span.text-gradient.block "Gateway Engine.": 1:1 (mín. 4.5)
- button.inline-flex.items-center "Enter Dashboard": 1.98:1 (mín. 4.5)

**alvos**
- a.sm:hidden "Dashboard": 103×32
- button.inline-flex.items-center "Dashboard": 103×32
- a.text-muted-foreground.hover:text-foreground "Privacy": 45×20
- a.text-muted-foreground.hover:text-foreground "Terms": 38×20
- a.text-muted-foreground.hover:text-foreground "GitHub": 45×20

**atmosfera**
- section.relative.pt-32 "Release v1.7.1-beta.3 is live Next-G: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #features: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- section.py-24.relative "BUILT WITH INDUSTRY STANDARDS Next.j: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- footer.border-t.border-border/50 "WA-AKG Privacy Terms GitHu: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

**enxuto**
- section.relative.pt-32 "Release v1.7.1-beta.3 is live Next-Gen W": 37 palavras (limite 35)
- #features: 99 palavras (limite 90)

## Rubrica: pendente

Preencha `rubrica.json` (ver `referencias/10-pontuacao.md`) e rode de novo com `--rubrica`.

## Avisos (não pontuam, mas pesam na rubrica)
- CTA visível em só 0 de 6 telas de rolagem a 360px: repita o CTA a cada ~1,5 tela ou use barra fixa
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- sem link canonical
- CTA detectado pelo texto: marque o principal com data-cta="principal" para a medida ser exata

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**44.5/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
