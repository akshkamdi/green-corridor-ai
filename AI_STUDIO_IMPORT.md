# Import GreenCorridor into Google AI Studio

This guide walks you through importing this project into **Google AI Studio Build mode** and publishing it.

> **Recommended method:** GitHub import (most reliable).  
> **Alternative:** ZIP upload (works, but can be finicky).

---

## Before you start

- Your Google AI Studio account with API key connected
- A GitHub account (recommended)
- This folder ready on your machine

**Do not upload `node_modules/` or `dist/`** — AI Studio will run `npm install` for you.

---

## Method 1 — Import from GitHub (recommended)

### Step 1: Push this project to GitHub

If you haven't already, create a new repository on GitHub (e.g. `greencorridor`), then run:

```bash
git init
git add .
git commit -m "GreenCorridor prototype for AI Studio import"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/greencorridor.git
git push -u origin main
```

Replace `YOUR_USERNAME/greencorridor` with your actual repo URL.

### Step 2: Open Google AI Studio Build

1. Go to [https://aistudio.google.com](https://aistudio.google.com)
2. Click **Build** (or open Build mode from the dashboard)
3. Click the **+** (Add files) menu in the prompt input area
4. Select **Import from GitHub**
5. Authorize GitHub if prompted
6. Choose your `greencorridor` repository
7. Wait for AI Studio to ingest and convert the project

### Step 3: Verify the import

Once loaded, check the file explorer shows:

```
src/
public/
index.html
package.json
vite.config.js
README.md
```

In the preview panel, the app should load. If routes don't work immediately, ask the Build agent:

> "This is a Vite + React SPA with React Router. Ensure all routes work and run npm install && npm run dev."

---

## Method 2 — Upload ZIP (alternative)

Use this if you cannot use GitHub.

### Step 1: Create the export ZIP

From this folder, run:

```bash
npm run export:aistudio
```

This creates `greencorridor-aistudio-export.zip` in the project root (source files only, no `node_modules`).

Or create manually: zip everything **except** `node_modules`, `dist`, and `.git`.

### Step 2: Upload in AI Studio

1. Go to [https://aistudio.google.com](https://aistudio.google.com) → **Build**
2. Start a new Build session (type anything to open the editor)
3. **Stop the agent** if it starts generating a default app
4. Tell the agent:

   > "I want to upload my existing Vite + React project as a ZIP. Please delete the default generated files first, then let me upload my ZIP to the file explorer. After upload, remove any duplicate metadata files and make sure npm install && npm run dev works."

5. Upload `greencorridor-aistudio-export.zip` via the **file explorer** (not the chat attachment)
6. Click **Save**
7. Ask the agent to clean up duplicates and confirm the app preview loads

> **Note:** ZIP upload is less reliable than GitHub import. If the preview shows a blank page or a new template app, switch to Method 1.

---

## Publish on Google AI Studio

After the app loads correctly in Build mode:

1. Click **Publish** (top right)
2. Choose **Starter Tier** (free, up to 2 apps) or connect a Google Cloud project
3. Pick a custom subdomain, e.g. `greencorridor.ai.studio`
4. Click **Publish App**
5. Share the live URL with faculty

Your connected API key is injected **server-side** by AI Studio — you do not need to paste it into client code.

---

## API key notes

| Scenario | What to do |
|----------|------------|
| **Publishing from AI Studio** | API key is configured automatically (server-side). No action needed. |
| **Running locally with real Gemini** | Set `GEMINI_API_KEY` in a `.env` file (never commit this file). |
| **Downloading ZIP and hosting elsewhere** | Set `GEMINI_API_KEY` in your host's environment variables. |

Current prototype uses **mock analysis** (`src/services/analyzeLocation.js`). To connect Gemini later, replace `mockAnalysis()` with a server-side Gemini call — ask the AI Studio Build agent to help wire this up after import.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Preview is blank | Ask agent: "Fix Vite React SPA routing and ensure index.html entry point is correct." |
| `npm install` fails | Check `package.json` is at project root; no corrupted lockfile |
| Routes 404 on refresh | Ask agent to add SPA fallback for React Router |
| Agent regenerated entire app | Re-import from GitHub; tell agent: "Modify existing files only, do not rebuild from scratch." |
| Duplicate files after ZIP upload | Ask agent to delete old `metadata.json` and default template files |

---

## Quick checklist

- [ ] Project pushed to GitHub OR export ZIP created
- [ ] Imported into AI Studio Build mode
- [ ] Preview shows GreenCorridor home page
- [ ] Analyze page: upload + mock analysis works
- [ ] All nav links work (Corridor, Dashboard, Methodology, etc.)
- [ ] Published with custom `*.ai.studio` URL
- [ ] Demo Mode / Prototype labels still visible

---

## Useful links

- [Build apps in Google AI Studio](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)
- [Deploying from Google AI Studio](https://ai.google.dev/gemini-api/docs/aistudio-deploying)
- [Google AI Studio](https://aistudio.google.com)
