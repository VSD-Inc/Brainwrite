# Brainwrite

A research-based brainstorming platform for teams. Brainwrite guides groups through structured idea generation, anonymous rotation, and voting so that everyone contributes without dominance from loud voices.

## What It Does

Brainwrite runs **time-boxed brainstorming sessions** with multiple rounds. In each round, participants write a set number of ideas (e.g., three). When time is up, idea chains rotate to other participants, who build on what they receive. This continues for several rounds so ideas evolve across the team.

Sessions can be **anonymous** or attributed. After the idea phase, participants vote (dot voting or random sampling), and the best ideas appear on a leaderboard. Sessions can be saved as boards for later review.

## How It Works (Intended Flow)

1. **Landing / Auth** – Users land on the marketing page or sign in (Auth0, Google, or email).
2. **Create or Join** – A host creates a session with settings (rounds, ideas per round, time per round, anonymity) and gets a room code. Others join via that code.
3. **Lobby** – Participants wait in a lobby. The host starts the session when everyone is ready.
4. **Idea Rounds** – Each participant writes ideas. A timer counts down. When everyone submits (or time expires), ideas rotate to new participants, who add to the chains.
5. **Voting** – After all rounds, the group votes (dot voting or random sampling) to rank ideas.
6. **Leaderboard & Boards** – Top ideas are shown on a leaderboard. Results can be saved as boards for reuse.

Real-time updates (who joined, when ideas rotate, timer sync) are handled via **Socket.IO**.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Frontend (React + Redux + CRA)                              │
│  Port 3000 | Tailwind, Flowbite, Socket.IO client            │
└─────────────────────────┬───────────────────────────────────┘
                          │ HTTP + WebSocket
┌─────────────────────────▼───────────────────────────────────┐
│  Backend (Express + Socket.IO)                               │
│  Port 4000 | REST API, WebSockets                            │
└─────────────────────────┬───────────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────────┐
│  MongoDB (sessions, rooms, users, saved boards)               │
└─────────────────────────────────────────────────────────────┘
```

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- MongoDB connection string (or Atlas cluster)
- Optional: Auth0 app, AWS S3/SES for emails

### Backend

```bash
cd Backend
# Create .env with DB_*, AUTH0_*, BASE_URL, etc. (see Backend/README.md)
npm install
npm start
```

Backend runs on port 4000. You should see a message like `Server running on https://brainwrite.io:4000` (or HTTP on localhost if TLS certs are missing).

### Frontend

```bash
cd frontend
# Create .env with REACT_APP_NODE_ENV=development and REACT_APP_SERVER_BASE_URL=http://localhost:4000
npm install
npm start
```

Frontend runs on port 3000. Open [http://localhost:3000](http://localhost:3000).

## Project Layout

| Path                                     | Description                             |
| ---------------------------------------- | --------------------------------------- |
| [Backend/](Backend/)                     | Express API, Socket.IO, MongoDB models  |
| [frontend/](frontend/)                   | React SPA, Redux, session/product flows |
| [.github/workflows/](.github/workflows/) | CI/CD (deploy backend/frontend)         |
| [docker-compose.yml](docker-compose.yml) | Docker orchestration                    |
| [Caddyfile](Caddyfile)                   | Caddy reverse proxy config              |

## Documentation

- [Backend README](Backend/README.md) – API, env vars, routes
- [Frontend README](frontend/README.md) – Scripts, structure, local dev
