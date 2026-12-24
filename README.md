# Precious Michael portfolio

Portfolio website for Precious Michael, executive virtual assistant. Eleven static pages built with [Astro](https://astro.build).

- `npm install`, then `npm run dev` to work on it, or `npm run build` to make `dist/`. Needs Node 22 or newer.
- Projects: `src/data/projects.ts`. Services, steps, tools, contact links and the chat's answers: `src/data/site.ts`.
- Pictures: `src/assets/images/`. Put a new file (png, jpg or webp) under the same name to replace one.
- CV: `src/data/cv.ts` holds the words for `/cv/`. The PDF is `public/Precious-Michael-CV.pdf`, printed from that page on A4.
- Tool logos: `src/assets/tools/`, named after each tool. They belong to their owners.
- Movement: `src/scripts/motion.ts` and `src/styles/global.css`. With reduced motion, or no scripts, every page still shows in full.
- Hosting: any static host. `vercel.json` holds the settings for Vercel.

Fonts: Lora and Instrument Sans, both under the SIL Open Font License.
