# Rick and Morty Explorer

Browse the characters and planets of Rick and Morty, with search, filters and detail pages, built on Next.js 16.

**Live demo:** [rickandmorty-ashy-nine.vercel.app](https://rickandmorty-ashy-nine.vercel.app)

[![CI](https://github.com/moraesvictor/rickandmorty/actions/workflows/ci.yml/badge.svg)](https://github.com/moraesvictor/rickandmorty/actions/workflows/ci.yml)

![Characters page on desktop](docs/screenshots/home-desktop.webp)

## Screenshots

| Characters filtered by status                                                         | Planets search                                                              |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| ![Characters list filtered to dead characters](docs/screenshots/characters-dead.webp) | ![Planets search results for "earth"](docs/screenshots/planets-search.webp) |

| Planet detail with residents                                                         |
| ------------------------------------------------------------------------------------ |
| ![Earth (C-137) planet page with its residents](docs/screenshots/planet-detail.webp) |

| Home on mobile                                                                                         | Character page on mobile                                                                                                |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/home-mobile.webp" alt="Characters page on a 390px wide screen" width="300"> | <img src="docs/screenshots/character-mobile.webp" alt="Rick Sanchez character page on a 390px wide screen" width="300"> |

## Features

- **Characters list** with search by name and status and gender filter chips. Search, filters and page live in the URL, so any view can be shared or restored with the back button.
- **Character page** with species, type, gender, origin and current location.
- **Planets** search by name in a card grid, with the number of results.
- **Planet detail** with type, dimension and a residents grid that loads 20 at a time with "Show more residents", moving focus to the first new card.
- **Loading skeletons** shaped like the real content, plus a spinning Morty in the corner. Both animations stop when the system asks for reduced motion.
- **Empty and error states**: a clear message when nothing matches, and an error message with a "Try again" button when the API fails.
- **Compact header** with the Rick and Morty Explorer banner, sized for desktop and mobile.
- **Open Graph images** for link previews: a site share image, and character pages use the character portrait.

## Accessibility

- Cards are real links, navigation uses real anchors, and pagination uses buttons with `aria-label` and `aria-current`.
- Search inputs have visible labels; filter chips are native radio groups inside a `fieldset` with a `legend`.
- Landmarks (`header`, `nav`, `main`) and a single `h1` per page with ordered headings. Decorative icons use empty `alt`.
- Status is shown with an icon and text, never color alone.
- Visible focus rings on links, chips, inputs and buttons.
- Touch targets of at least 44px on chips, pagination and buttons.
- Loading and empty results are announced through `role="status"`, errors through `role="alert"`.
- Playwright runs [axe](https://github.com/dequelabs/axe-core) on the home and planets pages and fails on serious or critical violations.
- Lighthouse accessibility score of 100 on mobile for the characters, planets and character pages (checked on the live site in December 2026).

## Tech stack and architecture

- **Next.js 16** (App Router) with **React 19** and **TypeScript**.
- **Server components** for the character and planet detail pages. Requests use `fetch` with `revalidate` (one day) and React `cache`, so metadata and page share a single request. Unknown planet ids return a real 404.
- **Rate limit handling**: the API answers 429 under load, so requests retry with backoff and honor the `Retry-After` header, within a small time budget.
- **TanStack Query v5** on the client lists (characters, planets, other locations), with caching and retries only for 429 and 5xx errors.
- **Tailwind CSS** for styling, `next/image` for responsive images.

```
src/
  app/
    page.tsx               characters list (home)
    character/[id]/        character page (server component)
    locations/
      planets/(list)/      planets search and grid
      planets/[id]/        planet detail with residents (server component)
      others/              non-planet locations
    components/            cards, filter chips, pagination, header, loading and error states
    lib/                   API client (fetch, retry, cache) and site metadata
    providers/             TanStack Query client
  assets/                  icons and images
e2e/                       Playwright specs, including axe checks
```

## Quality

- **Unit tests** with Vitest and Testing Library for components and the API client.
- **End to end tests** with Playwright against a production build, covering character search, filters, pagination, error and retry, the character page, planets search and empty state, and axe checks.
- **GitHub Actions CI** on every pull request: lint, type check, unit tests and build in one job, E2E in another.
- **Protected main branch**: changes land through pull requests, and the lint, types and build check must pass.
- **Vercel** deploys every push, with preview deployments for pull requests.

## Getting started

Requires Node.js 24 (see `engines` in `package.json`).

```bash
git clone https://github.com/moraesvictor/rickandmorty.git
cd rickandmorty
npm ci
npm run dev
```

Open http://localhost:3000.

| Command            | What it does                                                                          |
| ------------------ | ------------------------------------------------------------------------------------- |
| `npm run dev`      | Start the dev server                                                                  |
| `npm run lint`     | Run ESLint                                                                            |
| `npm test`         | Run the unit tests                                                                    |
| `npm run test:e2e` | Build and run the Playwright tests (run `npx playwright install chromium` once first) |
| `npm run build`    | Create a production build                                                             |

## Authors

- Victor Moraes, development ([github.com/moraesvictor](https://github.com/moraesvictor))
- Andrezza, product design

## Data source

Data comes from [The Rick and Morty API](https://rickandmortyapi.com). Rick and Morty and its characters belong to their owners. This is a fan project made for learning and is not affiliated with them.
