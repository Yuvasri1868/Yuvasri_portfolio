# Yuvasri S — Portfolio

React + Vite portfolio. Plain CSS design tokens, Lucide icons, no runtime dependencies beyond React.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview
```
Requires Node.js 18+.

## Add your links
Open `src/data/portfolio.js`:
- `profile.github`, `profile.linkedin`
- each project's `github`
Empty values render as a disabled "link coming soon" button, so nothing points to a wrong URL.

## Replace the resume
Overwrite `public/Yuvasri_S_Resume.pdf` (keep the filename).

## Deploy
**Vercel:** push to GitHub → vercel.com/new → import repo → Framework "Vite" (auto-detected) → Deploy.
Or CLI: `npm i -g vercel && vercel --prod`.

**Netlify:** push to GitHub → app.netlify.com → Add new site → Import → build `npm run build`, publish `dist` (already set in `netlify.toml`).
Or drag the `dist` folder after `npm run build` onto app.netlify.com/drop.
