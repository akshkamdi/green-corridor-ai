# GreenCorridor

AI-assisted urban green infrastructure planning — **faculty demonstration prototype**.

GreenCorridor helps municipal authorities explore plantation prioritization, intervention recommendations and green corridor opportunities. This repository contains a front-end prototype with **simulated analysis** (no backend, no live AI APIs, no real government datasets).

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Other scripts

```bash
npm run build    # production build
npm run preview  # preview production build
```

## What you can demo

1. **Overview** — problem, approach and faculty briefing points  
2. **Analyze a Location** — upload a JPG/PNG/WEBP image → simulated assessment → priority score, indicators, interventions and species shortlist  
3. **Green Corridor** — stylized map with an illustrative School → Bus Stop → Hospital → Park route  
4. **Dashboard** — demonstration metrics and planning panels  
5. **Methodology** — workflow, proposed data inputs, AI modules and priority weighting  
6. **Impact** — potential environmental, social and government outcomes  
7. **About** — project stage and SEI context  

## Important

- All scores and maps are **demonstration outputs** for concept validation.  
- Labelled as **Demo Mode / Prototype Analysis** in the UI.  
- Analysis service: `src/services/analyzeLocation.js` → currently calls `mockAnalysis()`.  
- Later this can be replaced with computer vision, GIS, environmental models and a recommendation engine without rewriting the UI.

## Stack

- React + Vite  
- React Router  
- Local JavaScript mock data (no database, auth or API keys)

## Project context

Developed under the **PCCoE Societal Engineering Internship (SEI)** framework as a digital prototype for concept validation. Field data, GIS layers and trained models are planned for a later phase.

## Import into Google AI Studio

To publish on Google AI Studio (`*.ai.studio` URL):

1. **Recommended:** Push to GitHub → AI Studio Build → **+** menu → **Import from GitHub**
2. **Alternative:** Run `npm run export:aistudio` → upload the ZIP in Build mode

Full step-by-step instructions: **[AI_STUDIO_IMPORT.md](./AI_STUDIO_IMPORT.md)**

Your connected API key is injected server-side when you click **Publish** — no need to hard-code it in the app.
