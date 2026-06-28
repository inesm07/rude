# Rude — Restaurante Espanhol em Viseu

Website institucional em **Next.js 14 (App Router) + TypeScript + Tailwind CSS**,
desenhado como uma página única, editorial e fotográfica, para o restaurante
espanhol *Rude*, em Viseu.

## Como correr o projeto localmente

Precisa de [Node.js 18+](https://nodejs.org) instalado.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 no navegador.

Para produção:

```bash
npm run build
npm run start
```

## Estrutura do projeto

```
app/                 Rotas (App Router), layout global, SEO (sitemap/robots)
components/          Header, Hero, Sobre, Especialidades, Menu, Galeria,
                     Reservas, Contactos, Footer e o componente Reveal
                     (scroll-reveal discreto, sem dependências externas)
lib/data.ts          Todo o conteúdo do site num único ficheiro: textos,
                     menu, especialidades, galeria e dados de contacto
lib/useInView.ts      Hook leve de IntersectionObserver usado pelo Reveal
```

## Antes de publicar — o que tem de ser substituído

1. **Fotografia.** Todas as imagens usam [Lorem Picsum](https://picsum.photos)
   como placeholder neutro (sem direitos de autor, mas também sem identidade).
   Substitua cada `src` em `lib/data.ts` e nos componentes `Hero.tsx` /
   `About.tsx` por fotografia profissional do espaço, dos pratos e da equipa.
   O site já está preparado para imagens em alta resolução (usa `next/image`
   com `sizes` e `priority` configurados).
2. **Dados de contacto.** Morada, telefone, email, Instagram e horário estão
   centralizados em `lib/data.ts` → `siteConfig`. Estão atualmente com
   valores plausíveis mas fictícios — confirme todos antes de publicar.
3. **Menu e preços.** Em `lib/data.ts` → `menuCategories`. É apresentado como
   uma amostra editorial, não a carta completa — texto que já está refletido
   na secção Menu.
4. **Domínio.** O domínio `https://www.rude-restaurante.pt` está usado em
   `app/layout.tsx`, `app/sitemap.ts` e `app/robots.ts` para metadados Open
   Graph e SEO. Atualize para o domínio real.
5. **Reservas.** Atualmente os CTAs "Reservar Mesa" ligam para `tel:` e
   `mailto:`. Se vier a usar um sistema de reservas online (ex. TheFork,
   Cover, ZenChef), basta substituir o `href` desses botões em
   `Header.tsx`, `Hero.tsx`, `MenuSection.tsx` e `Reservation.tsx`.

## Identidade visual

- **Cor**: bordeaux profundo (`#5C1422`), branco quente (`#F7F2EA`), preto
  quente (`#161311`) e neutros areia/pedra — definidos em `tailwind.config.ts`.
- **Tipografia**: *Antonio* (condensada, alta, para títulos e a marca RUDE),
  *Inter* (corpo de texto) e *Cormorant* em itálico (citações e acentos
  editoriais) — carregadas via `next/font/google` em `app/layout.tsx`.
- **Movimento**: apenas fade + reveal discretos ao scroll (componente
  `Reveal`) e hovers subtis em imagens e links. Sem bibliotecas de animação
  pesadas. Respeita `prefers-reduced-motion`.

## Performance e SEO

- Imagens via `next/image` (lazy-loading automático, `priority` apenas no
  Hero, formatos AVIF/WebP).
- Metadados completos (title, description, Open Graph, Twitter Card) e
  dados estruturados `schema.org/Restaurant` em `app/layout.tsx`.
- `sitemap.xml` e `robots.txt` gerados automaticamente (`app/sitemap.ts`,
  `app/robots.ts`).
- HTML semântico, `lang="pt"`, foco visível em todos os elementos
  interativos, contraste de texto verificado sobre o bordeaux e o preto.

## Deploy

O projeto está pronto para [Vercel](https://vercel.com) (criador do
Next.js): basta importar o repositório. Funciona também em qualquer host
que suporte Node.js (Netlify, Railway, servidor próprio com `npm run build`
+ `npm run start`).
