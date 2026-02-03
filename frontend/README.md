# Brainwrite Frontend

React SPA for Brainwrite. Manages the session flow: create/join, lobby, idea rounds, voting, and leaderboard.

## Tech Stack

- **Create React App** – Build tooling
- **React 18** – UI
- **Redux Toolkit** – Global state (auth, rooms, sessions)
- **React Router** – Routes
- **Socket.IO client** – Real-time sync with backend
- **Tailwind CSS** – Styling
- **Flowbite** – UI components

## Scripts

| Command         | Description                                                  |
| --------------- | ------------------------------------------------------------ |
| `npm start`     | Dev server at [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Production build                                             |
| `npm test`      | Test runner                                                  |

## Environment Variables

Create a `.env` file in `frontend/` (or `.env.local`):

```
REACT_APP_NODE_ENV=development
REACT_APP_LOCAL_BASE_URL=http://localhost:4000
REACT_APP_SERVER_BASE_URL=http://localhost:4000
```

For production, set `REACT_APP_SERVER_BASE_URL` to your backend URL (e.g. `https://api.brainwrite.io`).

## Project Structure

```
frontend/
├── public/           # Static assets, index.html
├── src/
│   ├── actions/      # Redux async actions (auth, rooms, sessions, etc.)
│   ├── api/          # Axios / API helpers
│   ├── components/   # TopBar, BottomBar, ParticipantsBox
│   ├── constants/    # routeNames, actionTypes
│   ├── hooks/        # useScrollTo, etc.
│   ├── pages/        # Route components
│   │   ├── emailList/     # Landing, signup flow
│   │   ├── login-signup/  # Login, Signup, VerifyEmail
│   │   └── productFlow/   # MainFlow, DotVoting, Leaderboard, SavedBoard
│   ├── reducers/     # Redux reducers
│   ├── App.js        # Router, routes
│   ├── socket.js     # Socket.IO client instance
│   └── index.js      # Entry point
└── package.json
```

## Routes (from `routeNames.js`)

| Path                   | Page                                  |
| ---------------------- | ------------------------------------- |
| `/`                    | Landing                               |
| `/signin`              | Login                                 |
| `/signup`              | Signup                                |
| `/dashboard`           | BeginHere (saved boards, create/join) |
| `/create`              | Create session                        |
| `/join`                | Join by room code                     |
| `/waitingToStart`      | Lobby                                 |
| `/session`             | MainFlow (idea rounds)                |
| `/session/vote`        | DotVoting                             |
| `/session/leaderboard` | Leaderboard                           |
| `/board/:id`           | SavedBoard                            |
| `/profile`             | Profile                               |

## Docker

```bash
npm run docker:build
npm run docker:run
```

Runs nginx serving the built app on port 80/443.
