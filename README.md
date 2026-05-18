# IB/PE Career Roadmap

A [roadmap.sh](https://roadmap.sh)-style vertical timeline for students targeting **Investment Banking** and **Private Equity** after a Canadian BBA (Laurier / UTSC).

Track milestones, filter by skill area, and progress through six phases from pre-university prep to PE positioning.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2Fib-pe-career-roadmap)

> Replace `YOUR_USERNAME` in the deploy URL with your GitHub username after pushing this repo.

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-themes (dark / light mode)
- lucide-react (resource card icons)

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm start
```

## Features

- Vertical timeline with expandable phase panels
- Milestone checkboxes persisted in `localStorage`
- Overall progress bar (phases complete / 6)
- Track filters: All, Finance, Data / Tech, Networking
- Phase status badges: Not started, In progress, Complete
- Mobile-friendly bottom-sheet panels

## Phases

| # | Phase | Timeline | Focus |
|---|--------|----------|--------|
| 1 | Pre-university orientation | June – August (before BBA) | Market literacy, Excel foundations & professional baseline |
| 2 | Freshman launch & club grinding | Semester 1 (Sep – Dec) | GPA stabilization, elite club recruitment & SQL foundations |
| 3 | Technical blueprint & data automation | Semester 2 + freshman summer | 3-statement modeling + Python for financial data automation |
| 4 | Early recruiting pivot & advanced analytics | Sophomore S1 | Alumni outreach, IB technical prep & corporate data science |
| 5 | Main recruiting window — the critical sprint | Sophomore S2 + co-op | Applications, Superdays & co-op sequencing |
| 6 | PE positioning & portfolio analytics | Junior IB summer → graduation | On-desk execution, LBO mastery & portfolio KPI dashboards |

## Project structure

```
app/
  page.tsx              # Main roadmap page
  layout.tsx            # Root layout + theme toggle
  opengraph-image.tsx   # OG image for social / Vercel previews
components/
  TimelineNode.tsx      # Phase node on the spine
  PhasePanel.tsx        # Expandable detail panel
  ResourceCard.tsx      # External link cards
  MilestoneItem.tsx     # Checkable milestone row
  RoadmapTimeline.tsx   # Timeline state + filters + progress
lib/
  roadmap-data.ts       # All phase content (typed constants)
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Deploy with default Next.js settings (no env vars required).

The OG image at `/opengraph-image` is generated automatically for link previews.

## License

MIT
