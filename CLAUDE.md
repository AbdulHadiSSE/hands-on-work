# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Project Camp Backend** — a RESTful API for a project management system built with Express 5 and Node.js. Uses ES Modules (`"type": "module"`). The app is early-stage: routing, database, auth, and most features are not yet implemented (stubs exist per the PRD).

## Commands

```bash
npm run dev       # Start with nodemon (auto-restart on file changes)
npm start         # Start with node directly
npx prettier --write .   # Format all files
npx prettier --check .   # Check formatting without writing
```

Environment variables are loaded from `./.env`. Copy and configure before running.

## Architecture

```
src/
  index.js        # Entry point — loads .env, starts HTTP server on PORT (default 3000)
  app.js          # Express app setup — CORS, body parsing, static files, route mounts
  utils/
    api-response.js   # ApiResponse class: { statusCode, data, message, success }
    api-error.js      # ApiError class extends Error: { statusCode, errors, success: false }
public/
  images/         # File uploads stored here (served as static assets)
```

**Planned structure** (per PRD, not yet implemented): routes, controllers, middleware (auth/RBAC), and models for Users, Projects, Tasks, Subtasks, and Notes.

## API Design Conventions

- Base path: `/api/v1/`
- All responses use `ApiResponse` for success and `ApiError` for errors
- Three user roles: `admin`, `project_admin`, `member`
- Task statuses: `todo`, `in_progress`, `done`
- JWT auth with refresh tokens; email verification required on registration
- CORS origin configurable via `CORS_ORIGIN` env var (comma-separated for multiple origins)

## Code Style

Prettier config (4-space indent, double quotes, semicolons, trailing commas):
- `tabWidth: 4`, `useTabs: false`, `semi: true`
- `singleQuote: false`, `trailingComma: "all"`, `arrowParens: "always"`

Run `npx prettier --write .` before committing. `node_modules` and `env` are excluded from formatting.
