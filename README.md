# Tarun S — Portfolio starter

A standalone React/TypeScript/Vite adaptation of the original black-and-gold portfolio design, including a portrait-led animated hero, scroll transitions, 3D skills galaxy, certificate marquee, projects, academic cards, experience timeline and contact area. No backend or Lovable account is required.

## Run locally

Install Node.js 20 or newer, extract the ZIP, open a terminal in this folder and run:

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite. To create a production build, run `npm run build`; use `npm run preview` to preview it. For Vercel choose the Vite framework preset and `dist` output directory.

## Replace sample data

All editable profile content is in `src/data.ts`. Tarun's name, college and course are supplied; academic grades, skills, projects, awards, certificates and events are examples or empty placeholders. They are not verified accomplishments. Keep the demo notice until every example has been replaced. No personal information or assets from the original portfolio are included.

- Portrait: place a real photo in `public/images/` and set `student.portrait` to its URL, e.g. `/images/portrait.webp`. Currently empty intentionally.
- Résumé: place a PDF in `public/` and set `student.resume`.
- Update actual academic values, projects, skills, awards, experience and contact details in `src/data.ts`.
- Set project `github` values and certificate `image`/`link` values to real URLs. Empty links show a pending message instead of navigating to a fake account.
- Set `student.email` to a real address to activate the email draft form. The form does not send emails itself.
- Update browser metadata in `index.html` if needed.
- When all demo content is replaced, set `student.demo` to `false` and remove any remaining example wording in the section descriptions.

## Implementation notes

Adapted from the source repository's current portrait hero, section/card styling, certificate gallery, scroll behavior and skills galaxy. This is a clean standalone frontend, not a byte-for-byte repository mirror: the local environment could not reach GitHub, so source components were retrieved through the connector and adapted manually. Unused UI primitives, generated builds, hosting-specific configuration and original personal media were excluded. Dependencies require network access to install; no production build was executed in the offline environment.
