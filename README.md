# The Sports Hub

The Sports Hub is a React + TypeScript frontend dashboard for football fans.  
It connects to [TheSportsDB API](https://www.thesportsdb.com/) to display:

- upcoming/live fixtures on the main dashboard
- match details on a dedicated page
- a timeline-style events section (goals, cards, substitutions when available)

The app uses:

- `React` + `TypeScript`
- `Vite`
- `React Router`
- `Tailwind CSS` (dark theme-first UI)

## Prerequisites

- `Node.js` **20.19+** (or `22.12+`)
- `npm` (comes with Node.js)

> Important: The current project dependencies (Vite 8 / ESLint 10 / React Router 7) require Node 20+.

## Installation

1. Clone the repository:

```bash
git clone https://github.com/mike7772/sports-hub.git
cd sports-hub
```

2. Install dependencies:

```bash
npm install
```

## Running the project

Start the development server:

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

## Available scripts

- `npm run dev` - start development server
- `npm run build` - type-check and create production build
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint

## Project overview

- `src/pages/FixturesPage.tsx` - fixtures dashboard UI
- `src/pages/MatchDetailsPage.tsx` - match details UI
- `src/hooks/useFixtures.ts` - fixtures fetching + polling logic
- `src/hooks/useMatchDetails.ts` - match details fetching logic
- `src/api/config.ts` - centralized API route constants
- `src/api/execute.ts` - centralized request execution helper

## Notes

- Fixtures are polled every 15 seconds to simulate a live scoreboard.
- If TheSportsDB has missing event details, the UI shows graceful fallback content.
