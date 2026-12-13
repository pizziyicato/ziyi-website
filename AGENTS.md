# Ziyi's personal website

Astro site. Design work goes through the Impeccable skill (`/impeccable`).

## How this project is stored

The whole project lives in Box at `01 Ziyi Website/`.

- `site/` is the working tree. Open this folder in Cursor.
- `../history.git/` holds the git history. The `.git` file in `site/` points to it. Never move, rename or delete `history.git`, and never run `git init` here again.
- `node_modules/` is installed with npm and kept in Box on purpose. `.npmrc` sets `bin-links=false` so npm creates no symbolic links, which Box would skip. That is why the package scripts call `node node_modules/astro/bin/astro.mjs` instead of `astro`. On Vercel, set the build command to `npm run build`.
- Box never uploads names that start with a dot. `scripts/backup-dotfiles.sh` packs every dot file into `dotfiles-backup.tar`, which Box does upload. It runs after every commit and every `npm install`. Do not delete it or the script.

## Rules for agents

- Use npm. Do not switch the project to pnpm, yarn or bun.
- Commit a working version before any large change.
- Site copy is written in Ziyi's voice. Plain, specific and humble, never AI polished. No em dashes or other dashes, no colons and no semicolons in prose.
- Never invent claims, employers, numbers or results. Leave a clearly marked placeholder and list it for Ziyi instead.
- His second major is called 2nd Major in Performing Arts (Music). Never call it the Yong Siew Toh Conservatory. That is not the official name.
- Do not publish details from his internships beyond what is on his CV.
