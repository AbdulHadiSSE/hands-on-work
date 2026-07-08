# Project Camp Backend

A RESTful API service for collaborative project management — built with **Express 5** and **Node.js**. Supports project organization, hierarchical task/subtask tracking, project notes, and role-based authentication.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Roles & Permissions](#roles--permissions)
- [Data Models](#data-models)
- [Security](#security)
- [Scripts](#scripts)

---

## Development Status

> This reflects current implementation progress against the full PRD scope. Updated as features ship.

**✅ Done**
- Express app setup (CORS, body parsing, static file serving)
- `ApiResponse` / `ApiError` utility classes for standardized responses
- Project folder structure (`controllers/`, `routes/`, `models/`, `middlewares/`, `validators/`, `db/`)

**🔲 Planned**
- User registration, login, email verification
- JWT auth + refresh token flow
- Password change / forgot / reset
- Role-based access control (Admin, Project Admin, Member)
- Project CRUD + member management
- Task & subtask CRUD, status tracking, file attachments
- Project notes CRUD
- Health check endpoint

## Overview

Project Camp Backend enables teams to:

- Organize work into **projects**
- Break work down into **tasks** and **subtasks**
- Maintain **notes** for project context and documentation
- Manage access with a **three-tier role system** (Admin, Project Admin, Member)

## Features

- 🔐 JWT authentication with refresh tokens
- ✉️ Email verification on registration
- 🔑 Forgot/reset password flow
- 📁 Project creation, listing, updates, and deletion
- 👥 Team member invitations and role management
- ✅ Task management with status tracking (`todo`, `in_progress`, `done`)
- 📎 File attachments on tasks (via Multer)
- 🧩 Subtask creation and completion tracking
- 📝 Project notes (Admin-managed)
- ❤️ Health check endpoint for monitoring

## Tech Stack

| Layer          | Technology                  |
| -------------- | ---------------------------- |
| Runtime        | Node.js                      |
| Framework      | Express 5                    |
| Module System  | ES Modules (`"type": "module"`) |
| Auth           | JWT (access + refresh tokens) |
| File Uploads   | Multer                       |
| Formatting     | Prettier                     |

## Project Structure

```
src/
  index.js              # Entry point — loads .env, starts HTTP server (default PORT 3000)
  app.js                # Express app setup — CORS, body parsing, static files, route mounts
  controllers/          # Route handler logic
  routes/                # API route definitions
  models/                # Data models (User, Project, Task, Subtask, Note)
  middlewares/           # Auth, RBAC, error handling, file upload
  db/                    # Database connection
  utils/
    api-response.js      # ApiResponse class: { statusCode, data, message, success }
    api-error.js         # ApiError class extends Error: { statusCode, errors, success: false }
    constants.js         # Shared enums (roles, task statuses)
  validators/            # Request validation schemas
public/
  images/                # Uploaded file storage (served as static assets)
```

## Getting Started

### Prerequisites

- Node.js installed
- A `.env` file configured (see below)

### Installation

```bash
git clone https://github.com/AbdulHadiSSE/hands-on-work.git
cd hands-on-work
npm install
```

### Running the server

```bash
npm run dev       # Start with nodemon (auto-restart on file changes)
npm start         # Start with node directly
```

Server runs on `http://localhost:3000` by default (configurable via `PORT`).

## Environment Variables

Copy `.env.example` (if available) to `.env` and configure:

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173

# Database
MONGODB_URI=

# JWT
ACCESS_TOKEN_SECRET=
ACCESS_TOKEN_EXPIRY=
REFRESH_TOKEN_SECRET=
REFRESH_TOKEN_EXPIRY=

# Email
MAILTRAP_SMTP_HOST=
MAILTRAP_SMTP_PORT=
MAILTRAP_SMTP_USER=
MAILTRAP_SMTP_PASS=
```

> `CORS_ORIGIN` accepts a comma-separated list for multiple allowed origins.

## API Reference

All routes are prefixed with `/api/v1/`.

### Auth Routes — `/auth`

| Method | Endpoint                            | Description                  | Access   |
| ------ | ------------------------------------ | ----------------------------- | -------- |
| POST   | `/register`                          | Register a new user            | Public   |
| POST   | `/login`                             | Authenticate user               | Public   |
| POST   | `/logout`                            | Log out current user            | Secured  |
| GET    | `/current-user`                      | Get logged-in user info         | Secured  |
| POST   | `/change-password`                   | Change password                 | Secured  |
| POST   | `/refresh-token`                     | Refresh access token             | Public   |
| GET    | `/verify-email/:verificationToken`   | Verify email address             | Public   |
| POST   | `/forgot-password`                   | Request password reset           | Public   |
| POST   | `/reset-password/:resetToken`        | Reset forgotten password         | Public   |
| POST   | `/resend-email-verification`         | Resend verification email        | Secured  |

### Project Routes — `/projects`

| Method | Endpoint                          | Description             | Access                |
| ------ | ----------------------------------- | ------------------------ | --------------------- |
| GET    | `/`                                  | List user's projects       | Secured                |
| POST   | `/`                                  | Create a project           | Secured                |
| GET    | `/:projectId`                       | Get project details         | Secured, role-based    |
| PUT    | `/:projectId`                       | Update project               | Admin only             |
| DELETE | `/:projectId`                       | Delete project               | Admin only             |
| GET    | `/:projectId/members`               | List project members         | Secured                |
| POST   | `/:projectId/members`               | Add a project member         | Admin only             |
| PUT    | `/:projectId/members/:userId`       | Update member role           | Admin only             |
| DELETE | `/:projectId/members/:userId`       | Remove a member               | Admin only             |

### Task Routes — `/tasks`

| Method | Endpoint                                    | Description         | Access                    |
| ------ | --------------------------------------------- | --------------------- | -------------------------- |
| GET    | `/:projectId`                                | List project tasks       | Secured, role-based          |
| POST   | `/:projectId`                                | Create task               | Admin / Project Admin        |
| GET    | `/:projectId/t/:taskId`                     | Get task details           | Secured, role-based          |
| PUT    | `/:projectId/t/:taskId`                     | Update task                 | Admin / Project Admin        |
| DELETE | `/:projectId/t/:taskId`                     | Delete task                 | Admin / Project Admin        |
| POST   | `/:projectId/t/:taskId/subtasks`            | Create subtask              | Admin / Project Admin        |
| PUT    | `/:projectId/st/:subTaskId`                 | Update subtask               | Secured, role-based          |
| DELETE | `/:projectId/st/:subTaskId`                 | Delete subtask               | Admin / Project Admin        |

### Note Routes — `/notes`

| Method | Endpoint                       | Description         | Access             |
| ------ | -------------------------------- | --------------------- | -------------------- |
| GET    | `/:projectId`                   | List project notes       | Secured, role-based    |
| POST   | `/:projectId`                   | Create note               | Admin only             |
| GET    | `/:projectId/n/:noteId`         | Get note details           | Secured, role-based    |
| PUT    | `/:projectId/n/:noteId`         | Update note                 | Admin only             |
| DELETE | `/:projectId/n/:noteId`         | Delete note                 | Admin only             |

### Health Check — `/healthcheck`

| Method | Endpoint | Description        |
| ------ | -------- | -------------------- |
| GET    | `/`      | System health status   |

## Roles & Permissions

| Feature                     | Admin | Project Admin | Member |
| ---------------------------- | :---: | :------------: | :----: |
| Create Project                | ✓     | ✗               | ✗      |
| Update / Delete Project       | ✓     | ✗               | ✗      |
| Manage Project Members        | ✓     | ✗               | ✗      |
| Create / Update / Delete Tasks | ✓     | ✓               | ✗      |
| View Tasks                     | ✓     | ✓               | ✓      |
| Update Subtask Status          | ✓     | ✓               | ✓      |
| Create / Delete Subtasks       | ✓     | ✓               | ✗      |
| Create / Update / Delete Notes | ✓     | ✗               | ✗      |
| View Notes                     | ✓     | ✓               | ✓      |

## Data Models

**User Roles:** `admin` · `project_admin` · `member`

**Task Status:** `todo` · `in_progress` · `done`

## Security

- JWT-based authentication with refresh tokens
- Role-based authorization middleware
- Input validation on all endpoints
- Email verification for account security
- Secure password reset flow
- File upload handling via Multer
- Configurable CORS policy

## Scripts

```bash
npm run dev              # Start dev server with nodemon
npm start                # Start production server
npx prettier --write .   # Format all files
npx prettier --check .   # Check formatting without writing
```

---

**Author:** Abdul Hadi
