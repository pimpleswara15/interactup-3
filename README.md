# InteractUp 3.0 — Career Graph

A personalized national youth career-growth ecosystem reimagining [interactup.in](https://www.interactup.in/) around **DISCOVER → CONNECT → PARTICIPATE → GROW**.

## Signature Features

- **Career Graph & Skill Gap Finder (`/career-graph`)**: Visual interactive network linking your profile (`Interests`, `Skills`, `Career Goal`) to career paths, owned vs. missing skills, matched opportunities, and Challenge Arena tracks.
- **UP! Match (`/matchmaker`)**: 4-step interactive onboarding with transparent deterministic matching and persistent watchlist bookmarking.
- **Challenge Arena (`/arena`)**: Challenge discovery, category filters, solo/team participation, local prototype submission workspace, and automatic sync to Impact Passport.
- **Impact Passport (`/passport`)**: Digital student identity tracking skills, interests, self-logged activities, projects, achievements, dynamic milestones, and a shareable snapshot view.
- **InteractUp Sound Personality**: Original Web Audio API cues (`click`, `nodeOpen`, `save`, `complete`, `achieve`, `error`, `navigate`) across **Funny Mode** (default), **Futuristic Mode**, **Minimal Mode**, and **Silent Mode** — user-controlled, throttled, non-overlapping, and never autoplayed.
- **Dynamic Light & Dark Themes**: Clean off-white + soft lavender + subtle lime Light Mode and midnight navy + electric lime + violet Dark Mode, honoring `prefers-color-scheme` on first visit and persisting across every page, graph, modal, and form.

## Local Development & Build

```bash
npm install
npm run dev      # Dev server (http://localhost:5173/)
npm run lint     # TypeScript check
npm run build    # Production bundle -> dist/
npm run preview  # Preview production build
```
