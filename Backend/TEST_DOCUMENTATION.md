# Backend API Test Documentation

This document describes the endpoint tests in `Backend/tests/`. Tests use **Vitest** and **Supertest** with **MongoDB Memory Server** for an isolated test database.

## Running Tests

```bash
cd Backend
npm test          # Run once
npm run test:watch  # Watch mode
```

## Test Structure

| File                    | Endpoints Covered                 |
| ----------------------- | --------------------------------- |
| `api.postEmail.test.js` | `POST /api/postEmail`             |
| `user.test.js`          | User auth, profile, verification  |
| `room.test.js`          | Rooms, participants               |
| `session.test.js`       | Sessions, voting, saved rooms     |
| `auth.test.js`          | Auth edge cases (token validity)  |
| `boundary.test.js`      | Boundary values, empty/invalid    |
| `businessRules.test.js` | Business rules (Google, verified) |

---

## API Endpoint Tests

### POST /api/postEmail (Landing page email capture)

| Test                                 | What it checks                                        |
| ------------------------------------ | ----------------------------------------------------- |
| Returns 201 and saves valid email    | Valid email in body → 201, "Email saved successfully" |
| Returns 400 for missing email        | No email in body → 400, "Invalid email format"        |
| Returns 400 for invalid email format | Malformed email → 400                                 |
| Returns 400 for empty email          | Empty string → 400                                    |

---

### POST /user/signup

| Test                                    | What it checks                                           |
| --------------------------------------- | -------------------------------------------------------- |
| Returns 200 and creates user with token | Valid email, password, fullName → 200, `result`, `token` |
| Returns 500 when user already exists    | Duplicate email → 500, "already exists"                  |

---

### POST /user/signin

| Test                                        | What it checks                               |
| ------------------------------------------- | -------------------------------------------- |
| Returns 200 and token for valid credentials | Correct email + password → 200, `token`      |
| Returns 404 when user does not exist        | Unknown email → 404                          |
| Returns 500 for wrong password              | Valid email, wrong password → 500, "Invalid" |

---

### GET /user/:id/ (Auth check)

| Test                                  | What it checks                            |
| ------------------------------------- | ----------------------------------------- |
| Returns 200 when valid token provided | Bearer token → 200, `message`, `userId`   |
| Returns 401 when no token provided    | No Authorization header → 401, "No token" |

---

## Auth Edge Cases (`auth.test.js`)

| Test                                          | What it checks                       |
| --------------------------------------------- | ------------------------------------ |
| Returns 401 when Authorization header missing | No header → 401                      |
| Returns 401 when header malformed             | Token without "Bearer " prefix → 401 |
| Returns 401 when Bearer token empty           | "Bearer " only → 401                 |
| Returns 401 when token is expired             | JWT with expiresIn: "-1h" → 401      |
| Returns 401 when token tampered               | JWT signed with wrong secret → 401   |
| Returns 401 when token is garbage             | "not.a.valid.jwt" → 401              |

---

## Boundary Value Tests (`boundary.test.js`)

| Test                         | What it checks                 |
| ---------------------------- | ------------------------------ |
| Very long valid email        | 64-char local + @domain → 201  |
| Email with only whitespace   | " \t " → 400                   |
| Email missing @              | "user.example.com" → 400       |
| Email missing domain         | "user@" → 400                  |
| Empty JSON body              | `{}` → 400                     |
| Signup missing fullName      | No fullName → 4xx              |
| Signup empty email/password  | Empty required fields → 4xx    |
| Signin empty email/password  | Empty credentials → 404 or 500 |
| JoinRoom empty roomCode      | roomCode: "" → 400             |
| JoinRoom whitespace roomCode | roomCode: " " → 400 or 404     |

---

## Business Rule Tests (`businessRules.test.js`)

| Test                                  | What it checks                                        |
| ------------------------------------- | ----------------------------------------------------- |
| Google user tries password signin     | google: true user → 500, "Please sign in with google" |
| verify-code when already verified     | isVerified: true → 400, "already verified"            |
| verify-code when expired              | verificationExpires in past → 400, "expired"          |
| send-verification-email when verified | isVerified: true → 400, "already verified"            |

---

### GET /user/:id/getAllSavedRooms

| Test                                                          | What it checks                          |
| ------------------------------------------------------------- | --------------------------------------- |
| Returns 200/201 with empty array when user has no saved rooms | Auth + no saved rooms → array, length 0 |

---

### GET /user/:id/checkVerification

| Test                                                | What it checks                      |
| --------------------------------------------------- | ----------------------------------- |
| Returns 200 with verified:false for unverified user | Unverified user → `verified: false` |
| Returns 200 with verified:true for verified user    | Verified user → `verified: true`    |

---

### POST /user/:id/verify-code

| Test                                          | What it checks                             |
| --------------------------------------------- | ------------------------------------------ |
| Returns 200 when valid token provided in body | Valid verification token → 200, "verified" |
| Returns 400 for invalid token                 | Wrong token → 400, "Invalid"               |

---

### POST /room/:id/openRoom

| Test                                       | What it checks                                         |
| ------------------------------------------ | ------------------------------------------------------ |
| Returns 201 and creates room with roomCode | Auth → 201, 4-char `roomCode`, `owner`, `participants` |
| Returns 401 when no token provided         | No auth → 401                                          |

---

### POST /room/:id/joinRoom

| Test                                   | What it checks                                         |
| -------------------------------------- | ------------------------------------------------------ |
| Returns 200 when joining existing room | Auth + valid roomCode → 200, "joined", `data.roomCode` |
| Returns 400 when roomCode missing      | No roomCode in body → 400, "Room code"                 |
| Returns 404 when room does not exist   | Invalid roomCode → 404, "Room not found"               |
| Returns 401 when no token provided     | No auth → 401                                          |

---

### GET /room/:id/:roomCode/getParticipants

| Test                                               | What it checks                                                          |
| -------------------------------------------------- | ----------------------------------------------------------------------- |
| Returns 200 with participants list for room member | Auth + room participant → 200, array of `{email, fullName, colorIndex}` |
| Returns 404 when room not found                    | Invalid roomCode → 404                                                  |
| Returns 403 when user is not participant           | Non-participant → 403, "Not authorized"                                 |

---

### GET /session/:id/getSession

| Test                                        | What it checks                            |
| ------------------------------------------- | ----------------------------------------- |
| Returns 400 when user has no current room   | User not in room → 400, "not in any room" |
| Returns 400 when session not found for room | Fake room → 400, "Session not found"      |
| Returns 401 when no token provided          | No auth → 401                             |

---

### GET /session/:roomCode/getUserChains (no auth)

| Test                                                 | What it checks                                         |
| ---------------------------------------------------- | ------------------------------------------------------ |
| Returns 400 when session not found                   | Invalid roomCode → 400, "Session not found"            |
| Returns 400 or 404 when room code missing or invalid | Malformed path → 400 or 404                            |
| Returns 200 with userCurrentChains when valid        | ActiveSession with participants + sentIdeaChains → 200 |
| Returns 200 for session with empty sentIdeaChains    | No crash; empty arrays handled safely                  |

---

### GET /session/:id/getVoterIdeas

| Test                                      | What it checks         |
| ----------------------------------------- | ---------------------- |
| Returns 400 when user has no current room | User not in room → 400 |
| Returns 401 when no token provided        | No auth → 401          |

---

### GET /session/:id/getLeaderboard

| Test                                      | What it checks         |
| ----------------------------------------- | ---------------------- |
| Returns 400 when user has no current room | User not in room → 400 |
| Returns 401 when no token provided        | No auth → 401          |

---

### GET /session/:id/:roomId/getSavedRoom

| Test                                                   | What it checks                                    |
| ------------------------------------------------------ | ------------------------------------------------- |
| Returns 400 or 404 when room ID missing                | Empty roomId in path → 400 or 404                 |
| Returns 403 when user does not have room in savedRooms | Room not in user.savedRooms → 403, "Unauthorized" |
| Returns 401 when no token provided                     | No auth → 401                                     |

---

## Endpoints Not Covered (by design)

| Endpoint                                               | Reason                                                |
| ------------------------------------------------------ | ----------------------------------------------------- |
| POST /user/google-auth                                 | Requires Google token; mocked separately if needed    |
| GET /user/:id/send-verification-email                  | Sends real email via SES; mock in future              |
| PATCH /user/:id/updateProfile                          | Uses S3 upload; S3 mocks deferred                     |
| POST /room/:id/startRoom                               | Requires active room + participants; integration test |
| Session socket events (submitIdeas, rotateIdeas, etc.) | Socket.IO; separate socket tests                      |

---

## Test Helpers

- **createTestUser(payload)** – Signs up a user, returns `{ user, token }`
- **createToken(userId)** – Builds JWT for a user ID
- **createExpiredToken(userId)** – JWT with expiresIn: "-1h"
- **createTamperedToken(userId)** – JWT signed with wrong secret
- **authHeader(token)** – Returns `{ Authorization: "Bearer <token>" }`

## Setup

- **MongoDB Memory Server** – In-memory MongoDB per test run; no external DB required
- **fileParallelism: false** – Tests run sequentially to avoid DB races
- **hookTimeout: 90000** – Allows MongoMemoryServer to download binary on first run
