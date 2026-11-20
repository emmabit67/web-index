# Hackathon Winners Index

A searchable index of **277 verified winning projects** from 69 major hackathons, 2015–2026. Each entry gives the problem the project tackled, a one-line solution, the tech used, its placement, and a link to the page that confirms the win.

Use it to find ideas for your next hackathon. You can filter by problem area, year, hackathon group or software/hardware, search everything, and star projects to compare them.

## Features

- **Search** across project names, problems, solutions, tech and events, with matches highlighted
- **Filters:** year, hackathon group, 16 problem areas, and a **Software only** toggle that hides the 48 hardware builds
- **Stars:** press ☆ Star on any project, then "Starred only" to compare your picks. Stars are saved in your browser.
- **Sorting:** newest, oldest, or by hackathon
- **Data downloads:** `winners.csv` (opens in Excel or Google Sheets) and `winners.json`
- Works on phones, and supports light and dark mode
- No build step and no dependencies: plain HTML, CSS and JavaScript

## What's covered

| Group | Projects | Hackathons |
|---|---|---|
| US & Canada student | 70 | HackMIT, TreeHacks, PennApps, Cal Hacks, Hack the North, MHacks, HackGT, LA Hacks, HackPrinceton, HackHarvard, hackNY, YHack, Hack@Brown |
| India & company-run | 68 | Smart India Hackathon, Google Solution Challenge, Microsoft Imagine Cup, HackWithInfy, InOut, Hack36, ETHIndia, CoinDCX Unfold |
| Global open | 69 | NASA Space Apps, IBM Call for Code, Junction, TechCrunch Disrupt, HackZurich, Facebook Global Hackathon, MIT Grand Hack, ETHGlobal, HackUPC, Hack Cambridge, IC Hack, AngelHack |
| AI era (2024–2026) | 70 | Gemini API Developer Competition, Google AI challenges, Anthropic Claude hackathons, OpenAI Build Week, Meta Llama Impact, Microsoft, AWS, Hugging Face, NVIDIA, lablab.ai, Bolt, Perplexity |

This is a curated sample of major events, not every winner ever. No complete archive of hackathon winners exists.

## Run it locally

The page loads `winners.json` with `fetch`, so it needs a local web server. Opening `index.html` by double-clicking won't load the data.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub, for example `hackathon-winners-index`. Leave "Add a README" unticked.
2. In this folder, push the code:

   ```bash
   git init
   git add .
   git commit -m "Add Hackathon Winners Index"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hackathon-winners-index.git
   git push -u origin main
   ```

3. On GitHub, open the repository's **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose branch **main** and folder **/ (root)**, then click **Save**.
5. After a minute or two the site is live at `https://<your-username>.github.io/hackathon-winners-index/`.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are, without processing them through Jekyll.

## Data format

Each record in `winners.json` (and each row in `winners.csv`) has these fields:

| Field | Example |
|---|---|
| `year` | `2024` |
| `hackathon` | `Google Solution Challenge` |
| `project` | `Saheli` |
| `placement` | `People's Choice` |
| `build` | `Software` or `Hardware` |
| `category` | One of 16 areas: Health, Education, Safety & Security, Accessibility, Climate & Environment, Agriculture & Food, Productivity, Developer Tools, Entertainment, Social Impact, Mobility & Transport, Finance, Civic & Government, Web3, Space, Other |
| `problem` | One sentence: the problem it tackled |
| `solution` | One sentence: what was built and how it solves the problem |
| `tech` | Key technologies |
| `group` | `US & Canada student`, `India & company-run`, `Global open` or `AI era` |
| `source_url` | The page that confirms the win |

To add a winner, add a record to `winners.json` with the same fields. The page picks it up automatically. If you also want it in the CSV download, add it to `winners.csv` too.

## Notes on the data

- **Sources:** every entry links to a source confirming the win, usually a Devpost "Winner" badge or the organiser's announcement.
- **Placements:** some are marked "placement unclear" or "Finalist" where the source gave no rank.
- **Problem and solution lines:** condensed from each project's own write-up. A few rest on thin descriptions, so check the source before relying on the details.
- **Software or hardware:** "Hardware" means the project needed a custom physical build, such as boards, robots, drones, sensors or wearables. Apps for off-the-shelf phones, smartwatches and VR/AR headsets count as software. These labels were assigned by hand, and a few borderline projects could be argued either way.
- **Date:** the data was compiled in November 2026.
