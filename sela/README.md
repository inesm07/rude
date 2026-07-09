# Sela 🐎

**Qualquer picadeiro, à tua hora.**

O marketplace de instalações equestres: cavaleiros, treinadores e
proprietários de cavalos reservam picadeiros, pistas e campos de treino
privados à hora; donos de instalações transformam horas vazias em receita.

- 📈 [Validação de mercado](docs/validacao-de-mercado.md) — porquê este
  mercado, o que a pesquisa mostrou, dimensão e riscos.
- 💼 [Plano de negócio](docs/plano-de-negocio.md) — modelo de receita,
  go-to-market, roadmap.

## Arrancar em 3 comandos

```bash
npm install
npm run setup   # prisma generate + db push + seed
npm run dev     # http://localhost:3001
```

Contas de demonstração (password `password123`):

| Papel | Email |
| --- | --- |
| Anfitrião | `joao@sela.pt`, `teresa@sela.pt`, `miguel@sela.pt` |
| Cavaleiro | `ana@sela.pt`, `rui@sela.pt` |

Testes e build de produção:

```bash
npm test        # 20 testes unitários da lógica de reservas/preços
npm run build && npm start
```

## O que o MVP inclui

- **Autenticação** — registo/login com password (bcrypt) e sessão JWT em
  cookie httpOnly.
- **Pesquisa** — filtros por localidade/região, disciplina, tipo de pista e
  preço máximo.
- **Ficha da instalação** — piso, dimensões, disciplinas, comodidades,
  horário, avaliações e ilustração SVG determinística (sem assets externos).
- **Reservas à hora** — calendário de slots com disponibilidade real,
  duração 1–4 h, deteção de conflitos numa transação (sem dupla reserva),
  reserva imediata ou aprovação do anfitrião, snapshot de preço com taxas
  (12% cavaleiro + 5% anfitrião).
- **Painel do anfitrião** — criação de anúncios, aprovação/recusa de
  pedidos, tabela de reservas e receita confirmada.
- **Reservas do cavaleiro** — histórico, cancelamento, avaliação pós-sessão
  (só reservas confirmadas já realizadas, uma avaliação por reserva).
- **Seed realista** — 8 instalações portuguesas (Golegã, Cascais, Sintra,
  Évora, Alter do Chão, Comporta, Ponte de Lima, Vila Franca de Xira).

## Stack e arquitetura

| Camada | Escolha | Nota |
| --- | --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript strict | páginas server-rendered, mutações via route handlers |
| Base de dados | Prisma + SQLite | trocar o provider para `postgresql` em produção |
| Validação | Zod em todas as rotas de API | |
| Sessões | `jose` (JWT HS256) em cookie httpOnly | `SESSION_SECRET` obrigatório em produção |
| Estilo | Tailwind CSS | paleta própria (terra/oliva) |
| Testes | Vitest | lógica pura em `lib/booking.ts` |

```
sela/
├── app/                  # páginas + rotas de API
│   ├── api/              # auth, bookings, facilities, reviews, slots
│   ├── picadeiros/[slug] # ficha da instalação + widget de reserva
│   ├── procurar/         # pesquisa com filtros
│   ├── reservas/         # reservas do cavaleiro
│   └── anfitriao/        # painel + novo anúncio
├── components/           # UI (widget de reserva, formulários, cartões)
├── lib/
│   ├── booking.ts        # preços, slots, conflitos — funções puras testadas
│   ├── session.ts        # sessões JWT
│   └── validation.ts     # schemas Zod
├── prisma/               # schema + seed
├── tests/                # vitest
└── docs/                 # validação de mercado + plano de negócio
```

## Notas de produção

- **Pagamentos:** o MVP regista `paymentRef` simulado. O desenho previsto é
  Stripe Connect — PaymentIntent com captura diferida na criação da reserva,
  captura na confirmação do anfitrião, payout após a sessão.
- **Base de dados:** mudar `datasource` para Postgres e correr
  `prisma migrate` (o schema é compatível).
- **Emails/notificações, seguro por sessão, mensagens e mapa** estão no
  roadmap (ver plano de negócio).
