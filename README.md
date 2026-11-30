# Memory App ReactJS

A fast, single-page memory matching game built with React and Vite.

## Overview

This project is a picture matching game where players:

- Enter a nickname
- Select a difficulty level
- Match all card pairs as quickly as possible
- Track score and time
- Save completed runs to an online leaderboard API

The app also includes a first-time in-game tutorial powered by Driver.js and a responsive UI optimized for desktop and mobile.

## Features

- Three difficulty levels:
  - Easy (4x4)
  - Medium (4x6)
  - Hard (4x9)
- Live game stats:
  - Score (+100 for match, -10 for mismatch)
  - Timer (MM:SS)
- Win overlay with final score and time
- Restart action during gameplay
- Name validation before game start (3-10 characters)
- Leaderboard view on home screen with level-based filtering
- 404 page for unknown routes
- Single-page routing with clean browser navigation

## Tech Stack

- React 19
- Vite 7
- React Router
- Zustand
- Axios
- Driver.js
- CSS Modules
- ESLint

## Getting Started

### 1) Clone the repository

```bash
git clone <your-repo-url>
cd Memory-App-ReactJS
```

### 2) Install dependencies

```bash
npm install
```

### 3) Start development server

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Create production build in `dist`
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Game Flow

1. Home page shows game intro and leaderboard.
2. Player enters a name.
3. Player selects level.
4. Game board is generated based on level.
5. Matching logic updates score and card states.
6. When all cards are matched, result is posted to leaderboard API.

## Data and API

- Card data source: local `src/data/data.jsx`
- Leaderboard API base URL is read from environment variable:
  - `VITE_MEMORY_API_URL`
- Set it in `.env`:

```env
VITE_MEMORY_API_URL=your_api_endpoint
```
- Both leaderboard read/write requests use this variable with Axios.

## Project Structure

```text
src/
  data/          # Card definitions
  driver/        # First-time tutorial setup
  layout/        # Shared route layout
  pages/
    home/        # Landing + leaderboard
    name/        # Name entry screen
    gameLevel/   # Difficulty selection
    game/        # Main game board
    404/         # Not found page
    zustand/     # Global game store
  router/        # Route configuration
```

## Deployment

The project includes `vercel.json` rewrite rules so direct navigation works correctly on Vercel for SPA routes.

## License

This project is licensed under the MIT License..

