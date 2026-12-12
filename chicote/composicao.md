# Composição — WA-AKG

Medidas de `chicote/medidas/` (público geral, aparelho médio): leitura 16px, mínimo absoluto 13px, alvo 44px, contraste 4,5:1.

| Capítulo | Eixo | Peso | Porquê (com número) |
|---|---|---|---|
| Cabeçalho flutuante (pílula glass) | centro | 2 | Alvos ≥44px; não rouba a dobra de 640px |
| Hero | centro | 1 = frase + CTA | CTA inteiro na dobra 360×640; h1 42px mobile / 96px desktop, entrelinha 1,02, tracking apertado |
| Features (6 cards) | centro, grade 3 colunas | 2 | Cards centralizados com profundidade em camadas (depth-2); texto ≥16px |
| Tech stack | centro | 3 | Sem opacity que derrube contraste |
| Rodapé | centro | 3 | Links com alvo de 44px |
| Login/registro | centro, card único | 1 = formulário | Inputs 48px/16px (sem zoom iOS), CTA 48px com relevo |

- **Atmosfera:** toda seção com luz radial verde da marca + gradiente longo sobre `background-color` base; body com luz difusa fixa.
- **Profundidade:** `depth-1/2/3` (contato+média+longa, brilho no topo) e `cta-relief` no botão primário.
- **Contraste:** primário claro escurecido para #147a3d (branco 5,4:1; era #25d366 = 1,98:1); no escuro o verde vivo fica com texto #052e16 (7,5:1).
- **Movimento:** animações contínuas (float/pulse/ping) desligadas em `prefers-reduced-motion`.
- **Costuras:** gradiente do hero escorre para features; borda + luz no rodapé. Sem linha seca isolada.
