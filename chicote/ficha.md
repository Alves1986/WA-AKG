# Ficha — WA-AKG (chicote-100pts, 12/12/2026)

- **O que é:** gateway WhatsApp self-hosted (Baileys) com painel Next.js: sessões, auto-respostas, agendador, API REST/webhooks. Fase 1 do redesign OpenWA (tokens/fontes) está na branch `design/openwa-tokens` (PR #1, aguardando merge); este polish é PR empilhada sobre ela.
- **Para quem:** hoje painel interno do Anderson; clientes futuros se abrir para clientes (quota 2–3 sessões/cliente planejada, não implementada) — dono de negócio local no celular, com pressa. Público da medição: `geral` (leitura 16px, mínimo 13px, alvo 44px, contraste 4,5:1), tipo `sistema` (foto dispensada).
- **O que a pessoa ganha:** conectar o número e automatizar atendimento sem depender de serviço de terceiros.
- **Ação que conta:** entrar no painel (`Enter Dashboard` / login) — CTA principal marcado com `data-cta="principal"`.
- **Prova que existe:** nenhuma prova social no repo (sem depoimento/número inventado — proibição da skill). Versão real exibida no hero.
- **Referências:** gramática de `18-nivel-de-referencia.md` (Linear/Stripe/Apple) aplicada a sistema: fonte de título carregada, pílulas, profundidade em camadas, atmosfera com luz da marca.
- **Stack:** Next.js 16 + Tailwind 4 + shadcn/Radix. Correção nos tokens da fase 1, sem tocar backend/Baileys/Prisma/API/multi-session.
- **Frase do hero (existente, mantida):** "Next-Gen WhatsApp Gateway Engine." — apoio enxutado para caber no orçamento de palavras.
- **Metáfora:** o balão de conversa aceso no escuro — luz verde difusa vindo de cima (a tela do WhatsApp à noite), CTA verde com relevo como o botão de enviar; og.svg desenha o balão em código.
