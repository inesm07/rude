# Sela — Plano de negócio

**Sela** *(s.f.: assento de couro que liga o cavaleiro ao cavalo)* —
o marketplace que liga quem tem instalações equestres a quem precisa delas.

> **Missão:** abrir todos os picadeiros do mundo, à hora.
> **Tagline:** *Qualquer picadeiro, à tua hora.*

## Produto

Marketplace de dois lados para reserva à hora de instalações equestres:
picadeiros cobertos, pistas exteriores, campos de obstáculos, campos de
equitação de trabalho e boxes de apoio.

**Para cavaleiros/treinadores:** pesquisa por disciplina, tipo e preço;
ficha com piso, dimensões, comodidades e avaliações; calendário com
disponibilidade real; pagamento na plataforma; confirmação imediata ou
aprovação do anfitrião.

**Para anfitriões:** anúncio em minutos; controlo total de horário, preço,
capacidade e regras; aprovação manual ou reserva imediata; painel com
pedidos e receita; pagamento garantido após a sessão.

## Modelo de receita

| Fonte | Valor | Quando |
| --- | --- | --- |
| Taxa de serviço do cavaleiro | 12% sobre a reserva | no checkout |
| Comissão do anfitrião | 5% sobre a reserva | no payout |
| **Take rate total** | **~17% do GMV** | |
| (Fase 2) Seguro por sessão | €2–€5/reserva | embutido |
| (Fase 2) Subscrição Pro p/ treinadores | €19/mês | reservas recorrentes, multi-aluno |
| (Fase 3) Serviços conexos | % | transporte de cavalos, clínicas, eventos |

Unit economics de referência: reserva média de 1,6 h × €28/h ≈ €45 de GMV,
€7,6 de receita por reserva antes de custos de pagamento (~€0,7).

## Go-to-market

1. **Fase 0 (MVP, este repositório):** produto funcional para validar o
   fluxo reserva→confirmação→avaliação com 20–30 instalações reais.
2. **Fase 1 — densidade antes de amplitude:** lançamento no triângulo
   Lisboa–Cascais–Sintra + Ribatejo (Golegã é a capital do cavalo).
   Angariação de oferta porta-a-porta em coudelarias e quintas; procura via
   escolas de equitação, federação, grupos de proprietários.
3. **Fase 2:** seguro embutido (parceria com seguradora), app móvel,
   pagamentos com retenção e payout automático (Stripe Connect), Espanha
   (Andaluzia, Madrid).
4. **Fase 3:** França/Alemanha/Reino Unido; verticais adjacentes (aluguer
   para filmagens e eventos, estágios, turismo equestre).

## Concorrência e fosso

- **Status quo:** telefone, Facebook, conhecidos — o verdadeiro concorrente.
- **Anolla e SaaS de gestão:** ferramentas B2B sem descoberta nem rede;
  potenciais parceiros de integração de calendário.
- **Classificados imobiliários equestres:** arrendamento longo, não à hora.

Fosso: rede de avaliações entre pares, seguro por sessão exclusivo,
liquidez local (o marketplace com mais oferta ganha a procura, e vice-versa).

## A empresa

- **Nome:** Sela, Lda. (marca: **Sela** — domínio alvo sela.pt / getsela.com)
- **Sede:** Lisboa. Mercado inicial: Portugal.
- **Equipa fundadora alvo:** CEO com rede no meio equestre + CTO full-stack.
- **Necessidade de capital pré-seed:** €350k para 18 meses (equipa de 3,
  seguro, angariação de oferta, marketing local).
- **Métricas norte:** GMV mensal, reservas/instalação/mês (liquidez),
  taxa de repetição de cavaleiros a 90 dias.

## Roadmap de produto pós-MVP

- Pagamentos reais (Stripe Connect: retenção na reserva, captura na
  confirmação, payout D+1 após a sessão) — a interface `paymentRef` no
  modelo `Booking` já prevê esta troca.
- Seguro por sessão no checkout.
- Mensagens anfitrião↔cavaleiro e política de cancelamento configurável.
- Calendário iCal/Google sync para anfitriões.
- Fotografias reais com verificação, mapa e geopesquisa.
- App móvel (React Native) e notificações push.
