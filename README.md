# Pokédex Explorer

A fan-made Pokédex web app built with React and powered by the open-source [PokéAPI](https://pokeapi.co). Browse all 1,025 Pokémon, compare stats, explore types and abilities, and save your favourites.

> Not affiliated with Nintendo, Game Freak, or The Pokémon Company.

---

## Features

- **Pokédex** — Browse all 1,025 Pokémon with filtering by type, sorting, and grid/list view
- **Pokémon detail** — Stats, moves, evolution chain, type effectiveness, and shiny toggle
- **Types** — Offensive and defensive damage relations for all 18 types
- **Abilities** — Full ability descriptions with Pokémon that carry them
- **Regions** — All 9 regions with their Pokédexes and locations
- **Compare** — Side-by-side stat comparison for any two Pokémon
- **Favourites** — Save Pokémon locally; persists across sessions
- **Random** — Roll a random Pokémon
- **Dark mode** — Toggle between light and dark themes

## Tech Stack

| | |
|---|---|
| Framework | React 18 |
| Routing | React Router v6 |
| Bundler | Vite 5 |
| Styling | CSS Modules |
| Data | [PokéAPI](https://pokeapi.co) (REST, no key needed) |
| Fonts | Righteous + Nunito (Google Fonts) |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/your-username/pokedex-explorer.git
cd pokedex-explorer

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Production build → /dist
npm run preview   # Preview the production build locally
```

## Project Structure

```
src/
├── assets/          # Logo and static images
├── components/      # Reusable UI components
├── context/         # React context (theme, favourites, compare, recently viewed)
├── hooks/           # Custom hooks
├── pages/           # Route-level page components
├── services/        # PokéAPI fetch layer with in-memory cache
├── styles/          # Global styles and CSS variables
└── utils/           # Helper functions and constants
```

## Data & Caching

All data is fetched from PokéAPI at runtime with a lightweight in-memory cache — repeated visits to the same Pokémon won't trigger extra network requests. No API key or backend is required.

## License

MIT
