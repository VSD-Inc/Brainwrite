# Brainwrite Backend

Express + Socket.IO API for Brainwrite. Handles auth, rooms, sessions, and real-time idea rotation and voting.

## Tech Stack

- **Express** – REST API
- **Socket.IO** – Real-time events (join room, submit ideas, rotate, vote)
- **MongoDB / Mongoose** – Rooms, sessions, users, saved boards
- **Auth0** – OAuth / OpenID Connect
- **AWS S3 / SES** – Profile photos, email verification

## API Overview

| Prefix           | Purpose                                                |
| ---------------- | ------------------------------------------------------ |
| `/user`          | Auth, signup, profile, saved rooms                     |
| `/room`          | Create room, join room, participants                   |
| `/session`       | Active session state, idea chains, voting, leaderboard |
| `/api/postEmail` | Landing page email capture                             |

Swagger docs: `GET /api-docs` when the server is running.

## Environment Variables

Create a `.env` file in `Backend/`:

```
# MongoDB (required)
DB_USERNAME=<atlas_username>
DB_PASSWORD=<atlas_password>
DB_CLUSTER=<cluster_host>
DB_NAME=<database_name>

# Auth
TOKEN_KEY=<jwt_secret>
AUTH0_CLIENT_ID=<auth0_client_id>
AUTH0_DOMAIN=https://<tenant>.auth0.com
AUTH0_CLIENT_SECRET=<auth0_secret>

# URLs (local dev)
BASE_URL=http://localhost:4000
CLIENT_URL=http://localhost:3000

# AWS (optional; for profile photos, email)
AWS_ACCESS_KEY_ID=<>
AWS_SECRET_ACCESS_KEY=<>
AWS_REGION=us-east-1
AWS_S3_BUCKET_NAME=<bucket_name>
```

These values are secret; do not commit `.env` to version control.

## Run Locally

```bash
npm install
npm start
```

## Tests

```bash
npm test
```

See [TEST_DOCUMENTATION.md](TEST_DOCUMENTATION.md) for what each test covers.

Uses `nodemon` for auto-restart. Server listens on port 4000. If Let's Encrypt certs for `brainwrite.io` are missing, it falls back to HTTP.

## Project Structure

```
Backend/
├── controllers/    # Request handlers
├── database/       # MongoDB connection
├── middleware/     # Auth, etc.
├── models/         # Mongoose schemas (Room, Session, User, SavedRoom)
├── routes/         # Express routers
├── sockets/        # Socket.IO session logic
├── utils/          # Session utils, vote utils
└── index.js        # App entry, server setup
```

## Docker

```bash
npm run docker:build
npm run docker:run
```

See root [README](../README.md) and `.github/workflows/` for deployment.
