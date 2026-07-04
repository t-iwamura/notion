# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

This project has two separate Node.js applications that must run concurrently:

1. **Frontend** (`/`) — React Router v7 (SSR) app with Vite, running on port 5173 in dev mode.
2. **Backend** (`/server`) — Express + Mongoose API server, running on port 3000.

The frontend fetches from `http://localhost:3000/api/tasks` directly from the browser (no proxy). MongoDB must be running locally at `mongodb://127.0.0.1:27017/notion`.

## Commands

### Frontend

```bash
npm install          # install frontend deps
npm run dev          # dev server with HMR (port 5173)
npm run build        # production build
npm run typecheck    # react-router typegen + tsc
```

### Backend

```bash
cd server
npm install          # install backend deps
npm run dev          # tsx watch mode (port 3000)
npm run start        # production (tsx index.ts)
```

## Key dependencies

- **React Router v7** with file-based routing (`app/routes.ts`)
- **Pragmatic Drag and Drop** (`@atlaskit/pragmatic-drag-and-drop`) for Kanban DnD
- **styled-components** for container-level styling; **Tailwind CSS v4** + **react-bootstrap** for general UI
- **immer** for immutable state updates in business logic
- **Mongoose** (v9) for MongoDB schema/model on the backend
