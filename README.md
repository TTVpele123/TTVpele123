# TTVpele123

A minimal full-stack **Task Manager** used to demonstrate a working Cloud Agent
development environment. It pairs a small Express REST API with a static,
dependency-free frontend and a Jest test suite.

## Stack

- **Runtime:** Node.js (>= 20)
- **Server:** Express 4
- **Frontend:** vanilla HTML/CSS/JS (served statically by Express)
- **Tests:** Jest + Supertest
- **Lint:** ESLint

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm start     # start the server on http://localhost:3000
npm run dev   # start with auto-reload (node --watch)
```

Then open http://localhost:3000 and add, complete, and delete tasks.

## Scripts

| Command        | Description                              |
| -------------- | ---------------------------------------- |
| `npm start`    | Run the production server                 |
| `npm run dev`  | Run the server with file watching        |
| `npm test`     | Run the Jest unit + API test suite       |
| `npm run lint` | Lint the codebase with ESLint            |

## API

| Method | Path              | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | `/api/health`     | Health check           |
| GET    | `/api/tasks`      | List all tasks         |
| POST   | `/api/tasks`      | Create a task          |
| PATCH  | `/api/tasks/:id`  | Update title / done    |
| DELETE | `/api/tasks/:id`  | Delete a task          |

Tasks are stored in memory, so they reset when the server restarts.

## Project layout

```
src/          Express app + in-memory store
public/       Static frontend (HTML/CSS/JS)
test/         Jest unit and API tests
.cursor/      Cloud Agent environment configuration
```
