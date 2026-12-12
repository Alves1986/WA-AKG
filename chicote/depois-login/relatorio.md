# Chicotada · 67.5/100 (só portões; preencha a rubrica)

`http://localhost:3210/auth/login` · público `geral` · aparelho `medio`

## Portões medidos: 67.5/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | button.inline-flex.items-center "Sign In" (data-cta=principal) · topo 477px, base 525px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | button.inline-flex.items-center "Sign In" · base 650px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 18/18 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 6 |
| ✓ `alvos` | 4/4 | 14/14 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 0/0 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 1.98 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1.text-3xl.font-bold |
| ✓ `cls` | 2/2 | CLS 0.002 |
| ✗ `peso` | 2/3 | 357 KB transferidos (orçamento 1200 KB) · JS 278 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="en" · ✓ title com 33 caracteres · ✓ description com 120 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 2/2 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | tipo sistema: fotos não exigidas |
| ✗ `tipografia` | 1.5/3 | h1 em "Plus Jakarta Sans Variable" (carregada) · 30px a 1440 (mín. 56) · letter-spacing -0.025em (≤ −0,01) · entrelinha 1.2 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 6 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 1/1 cards e botões centralizados (ou à direita com texto à esquerda) · 0 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 2/2 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

## Rubrica: pendente

Preencha `rubrica.json` (ver `referencias/10-pontuacao.md`) e rode de novo com `--rubrica`.

## Avisos (não pontuam, mas pesam na rubrica)
- cabeçalho fixo com 640px a 360×640 (100% da tela): o limite é 12% (77px)
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- sem link canonical

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**67.5/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
