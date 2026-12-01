# Torrays

Torrays is a torrent search interface that brings results from multiple providers together in one place. Search live sources, filter by provider and category, and access magnet links from a clean, themeable interface.

## Screenshots

### Petal theme

![Torrays in the dark Petal theme, showing movie results](docs/screenshots/petal.png)

### Original theme

![Torrays in the Original theme, showing search results for Ubuntu](docs/screenshots/original.png)

## Features

- Search YTS, 1337x, TorrentGalaxy, and Nyaa from one interface.
- Browse recent releases and filter results by provider and category.
- View seeders, peers, file sizes, and magnet links.
- Switch between Original and Petal themes, with color options for Petal.
- Control the display of adult content with the 18+ toggle.

Live results depend on upstream provider availability. Unfiltered searches can fall back to demo results when live sources return no results.

## Getting started

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

```bash
pnpm dev    # Start the development server
pnpm build  # Create a production build
pnpm start  # Start the production server
pnpm lint   # Run ESLint
```

## Built with

Next.js, React, TypeScript, Tailwind CSS, and Lucide icons.
