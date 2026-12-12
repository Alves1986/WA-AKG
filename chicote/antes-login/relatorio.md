# Chicotada · 52.9/100 (só portões; preencha a rubrica)

`http://localhost:3210/auth/login` · público `geral` · aparelho `medio`

## Portões medidos: 52.9/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | button.border-input.data-[placeholder]:text-muted-foreground "English" (primeiro botão/link da página: o texto não diz a ação (marque com data-cta="principal")) · topo 16px, base 48px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | button.border-input.data-[placeholder]:text-muted-foreground "English" · base 48px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✗ `contraste` | 3.5/7 | 12/18 textos passam em 4.5:1 (texto grande: 3:1) · 6 abaixo de 3:1 |
| ✗ `alvos` | 1.7/4 | 6/14 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 0/0 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 1.75 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1.text-3xl.font-bold |
| ✓ `cls` | 2/2 | CLS 0.001 |
| ✗ `peso` | 2/3 | 356 KB transferidos (orçamento 1200 KB) · JS 277 KB (orçamento 250 KB) |
| ✗ `seo` | 3.2/4 | ✓ lang="en" · ✓ title com 33 caracteres · ✓ description com 120 caracteres · ✓ 1 h1 · ✗ og:image faltando, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✗ `atmosfera` | 0/6 | 0/2 capítulos com camada visual (gradiente, luz, textura, foto) · chapados: div.fixed.inset-0; div.flex.items-center "English Welcome Back Sign in to your  |
| ✓ `visual` | 5/5 | tipo sistema: fotos não exigidas |
| ✗ `tipografia` | 1.5/3 | h1 em "Plus Jakarta Sans Variable" (carregada) · 30px a 1440 (mín. 56) · letter-spacing -0.025em (≤ −0,01) · entrelinha 1.2 (≤ 1,12) |
| ✗ `profundidade` | 3/5 | 6 elementos com sombra em camadas (mín. 3) · CTA CHAPADO: dê brilho interno, borda inferior e sombra |
| ✓ `eixo` | 4/4 | 0/0 cards e botões centralizados (ou à direita com texto à esquerda) · 0 cards · conteúdo dos cards centralizado |
| ✓ `enxuto` | 3/3 | 2/2 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**contraste**
- button.inline-flex.items-center "Sign In": 1.98:1 (mín. 4.5)
- a.font-semibold.text-primary "Create an account": 1.9:1 (mín. 4.5)
- button.inline-flex.items-center "Sign In": 1.98:1 (mín. 4.5)
- a.font-semibold.text-primary "Create an account": 1.9:1 (mín. 4.5)

**alvos**
- button.border-input.data-[placeholder]:text-muted-foreground "English": 118×32
- label.flex.items-center "Email": 262×14
- label.flex.items-center "Password": 262×14
- a.font-semibold.text-primary "Create an account": 116×18

**atmosfera**
- div.fixed.inset-0: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- div.flex.items-center "English Welcome Back Sign in to your : fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

## Rubrica: pendente

Preencha `rubrica.json` (ver `referencias/10-pontuacao.md`) e rode de novo com `--rubrica`.

## Avisos (não pontuam, mas pesam na rubrica)
- cabeçalho fixo com 640px a 360×640 (100% da tela): o limite é 12% (77px)
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- sem link canonical
- CTA principal com 32px de altura no celular; o perfil pede 48px
- CTA detectado pelo texto: marque o principal com data-cta="principal" para a medida ser exata

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**52.9/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
