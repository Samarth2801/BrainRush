# BrainRush — Logic & Brain-Teaser Quiz Game

An interactive full-stack cognitive quiz and puzzle web game built with HTML5, CSS3, JavaScript (ES6+), and Node.js.

**Live Game:** https://brainrush-quiz.vercel.app

## Features

- **46 Curated Puzzles across 4 Categories:** Logic, Riddles, Patterns, and Mental Math, complete with instant explanations.
- **4 Solo Modes:** Sprint (10 puzzles), Classic (20 puzzles), Marathon (30 puzzles), and Survival (endless gauntlet with 3 lives).
- **Dynamic Scoring & Lifelines:** `+100 XP` base per solve, `+40 XP` speed bonus (under 8 seconds), streak bonuses up to `+100 XP`, plus Hint (`-20 XP`) and 50/50 (`-35 XP`) lifelines.
- **4-Player Multiplayer Arena:** Two-step Create or Join room flow with 6-character room codes, category selection, selectable race lengths (`10`, `15`, or `20` puzzles), optional AI rivals (`SparkBot`, `NovaAI`, `LogicFox`), live opponent solve notifications, and a private room-only podium leaderboard.
- **Public Solo Leaderboard:** Persistent Solo rankings isolated from multiplayer room scores.
- **Keyboard Shortcuts & Audio:** Keys `1`–`4` / `A`–`D` to choose, `Enter` / `Space` to lock in, `H` for hint, `5` for 50/50, procedural Web Audio SFX with mute toggle, and celebratory confetti.

## Project Structure

- `BrainRush/` — Frontend application (`index.html`, `style.css`, `app.js`)
- `server.js` — Local Node.js server for static files and REST API routes
- `lib/gameStore.js` — Shared leaderboard validation, multiplayer rooms, AI bots, and live event store
- `api/index.mjs` — Vercel serverless API handler
- `data/leaderboard.json` — Local Solo leaderboard data store
- `vercel.json` — Vercel deployment configuration

## Run Locally

Requires Node.js `>=22.x`.

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser.
