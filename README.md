# obelisk.software

The website of Obelisk Software, an AI-native product studio in Mexico City. Next.js 16 (App Router), Tailwind 4, deployed on Vercel.

## Run it

```bash
npm install
```

```bash
npm run dev -- --port 3100
```

## Two languages

The site is in English and Spanish. English lives at the plain addresses (`/work`), Spanish under `/es` (`/es/work`).

- `src/proxy.ts` picks the language: a first visit from a browser set to Spanish goes to `/es`; after that the `lang` cookie (set by the language switch in the menu) decides.
- `src/i18n/en.ts` and `src/i18n/es.ts` hold the interface text. Add a key to `en.ts` and TypeScript will ask for it in `es.ts`.
- Text in `src/data/` is written as `{ en: "...", es: "..." }`. Every piece of text needs both.
- Pages live in `src/app/[lang]/`. Build links with `localePath(lang, "/work")` so they stay in the reader's language.

## Where things live

- `src/data/work.ts`: the projects on `/work` and their case studies. **Every number there has a source** (the project's repo, its tickets or its published write-up). No prices, fees, people's names or vendors still being chosen.
- `src/data/services.ts` and `src/data/method.ts`: the offers and the working habits, each tied to a project that proves it.
- `src/data/contact.ts`: the call link and the site URL.
- `src/app/globals.css`: the Brutal-Glass tokens (dark theme). The full system is in the private repo `nthchild2/design-systems`.
- `public/work/`: project images. YaQuedó screens come from Figma and were chosen to leave out fees, prices and real addresses.

## Deploy

Pushing to `main` deploys to production. Commit as `nthchild2 <nthchild1@gmail.com>`: Vercel blocks deploys whose author it can't match to the account.

## Known gap: email

`hello@obelisk.software` and `contact@obelisk.software` don't work yet: the domain's mail records point to a server that isn't receiving, and the domain isn't verified in Resend. Until that is fixed the contact form reports the failure and offers the call link, and the site shows the call link instead of an email address.

`/debug` (the component showcase) only exists in development.
