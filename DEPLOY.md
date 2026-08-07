# How to Publish GreenCorridor (without AI Studio ZIP)

ZIP upload to Google AI Studio is unreliable. Use one of these options instead.

---

## Option 1 — Netlify Drop (fastest, no GitHub needed)

**Best if you just need a live URL for faculty demo in ~2 minutes.**

1. Build the site locally:
   ```bash
   npm install
   npm run build
   ```
2. Open [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the **`dist`** folder onto the page
4. Netlify gives you a live URL like `https://random-name.netlify.app`
5. Optional: rename site in Netlify dashboard → Site settings → Domain management

No account required for first deploy (you can claim the site after).

---

## Option 2 — Vercel (free, professional URL)

1. Build locally: `npm run build` (optional — Vercel can build for you)
2. Go to [https://vercel.com/new](https://vercel.com/new)
3. **Import** your project folder via GitHub, OR install Vercel CLI:
   ```bash
   npm i -g vercel
   vercel
   ```
4. Follow prompts — Vercel auto-detects Vite
5. You get a URL like `https://greencorridor.vercel.app`

`vercel.json` is already included for React Router routes.

---

## Option 3 — Cloudflare Pages (free)

1. Push project to GitHub (see below), OR use Wrangler CLI
2. [https://dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages
3. Connect GitHub repo OR upload **`dist`** folder
4. Build settings:
   - Build command: `npm run build`
   - Output directory: `dist`

---

## Option 4 — GitHub Pages (free, needs GitHub)

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "GreenCorridor prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/greencorridor.git
   git push -u origin main
   ```
2. Repo → **Settings** → **Pages**
3. Source: **GitHub Actions** or deploy `dist` via Actions workflow
4. Or use Netlify/Vercel connected to the same GitHub repo (easier)

---

## Option 5 — Google AI Studio via GitHub (if you still want AI Studio hosting)

ZIP does not work reliably. **GitHub import does.**

1. Push to GitHub (commands above)
2. [aistudio.google.com](https://aistudio.google.com) → **Build**
3. **+** menu → **Import from GitHub** → select repo
4. Click **Publish** → choose `yourname.ai.studio` URL

Your Gemini API key is auto-configured when publishing from AI Studio.

---

## Option 6 — Manual copy into AI Studio (last resort)

If you cannot use GitHub and ZIP fails:

1. Open AI Studio Build → stop the default agent
2. In the **file explorer**, create folders: `src/`, `public/`, etc.
3. Copy-paste file contents from your local project **one file at a time**
4. Start with: `package.json`, `index.html`, `vite.config.js`, then all `src/` files
5. Ask agent: "Run npm install. Do not regenerate — use these files as-is."

This is slow (~40 files) but works when ZIP import is broken.

---

## Option 7 — Share locally (offline demo)

No hosting needed:

```bash
npm install
npm run dev
```

Open `http://localhost:5173` on your laptop during the faculty presentation.

---

## Which option should you pick?

| Goal | Best option |
|------|-------------|
| Live URL in 2 min, no GitHub | **Netlify Drop** (drag `dist` folder) |
| Professional free hosting | **Vercel** or **Netlify** |
| Must use AI Studio + Gemini publish | **GitHub import** (not ZIP) |
| Faculty demo on your laptop only | **`npm run dev`** |
| No internet at presentation | Build + open `dist/index.html` locally* |

\*Note: opening `dist/index.html` directly may break routes; use `npm run preview` instead.

---

## Build command (all hosted options)

```bash
npm install
npm run build
npm run preview   # test production build locally first
```

Output folder: **`dist/`** — this is what you upload to Netlify Drop or static hosts.
