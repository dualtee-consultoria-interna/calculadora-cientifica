# Calculadora Científica

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/tests-Jest%20%2B%20Vitest-brightgreen)](https://jestjs.io/)

A full-stack scientific calculator with a Node.js/Express backend and a React frontend. The backend handles all arithmetic and scientific computation, exposes a REST API, and maintains a calculation history. The frontend provides a responsive keyboard-driven UI that communicates with the API and falls back to localStorage when the backend is unavailable.

---

## Features

- **Basic operations** — addition, subtraction, multiplication, division
- **Scientific operations** — sin, cos, tan, sqrt, log (base-10), ln (natural log), xʸ (power)
- **Angle units** — degrees, radians, and gradians for trigonometric functions
- **Calculation history** — persistent panel showing past expressions and results
- **localStorage persistence** — history and angle-unit preference survive page refreshes
- **Responsive design** — works on desktop and mobile viewports
- **Keyboard shortcuts** — number keys, operators, Enter (=), Backspace, Escape (clear)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 20 |
| Backend framework | Express 4 |
| Language | TypeScript 5 (strict) |
| Frontend framework | React 19 + Vite |
| HTTP client | Axios |
| Precision arithmetic | decimal.js |
| Input validation | Zod |
| Backend tests | Jest + ts-jest |
| Frontend tests | Vitest + React Testing Library |

---

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd calculadora-cientifica

# 2. Configure environment variables
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# Edit the .env files to fill in any required values (e.g. SENTRY_DSN)

# 3. Install backend dependencies
cd backend
npm install

# 4. Install frontend dependencies
cd ../frontend
npm install
```

---

## Usage

Open two terminal windows from the project root:

**Terminal 1 — backend (port 5000)**
```bash
cd backend
npm run dev
```

**Terminal 2 — frontend (port 3000)**
```bash
cd frontend
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

> The Vite dev server proxies all `/api` requests to `http://localhost:5000`, so no CORS configuration is needed during development.

---

## Folder Structure

```
calculadora-cientifica/
├── backend/                  # Express + TypeScript API server
│   ├── src/
│   │   ├── app.ts            # Express application setup and middleware wiring
│   │   ├── index.ts          # HTTP server entry point
│   │   ├── controllers/      # Route handlers — thin layer, delegates to services
│   │   ├── routes/           # Express router definitions
│   │   ├── services/         # Business logic and all mathematical computation
│   │   ├── schemas/          # Zod validation schemas for every endpoint
│   │   └── middleware/       # Request validation and global error-handling
│   └── __tests__/            # Jest test suites
├── frontend/                 # React + Vite client application
│   ├── src/
│   │   ├── components/       # Display, Keyboard, History UI components
│   │   ├── hooks/            # useCalculator — central state and side-effect hook
│   │   └── services/         # ApiService — Axios-based HTTP client
│   └── src/__tests__/        # Vitest + Testing Library test suites
└── shared/
    └── types/
        └── index.ts          # Shared TypeScript types used by both packages
```

---

## API Overview

Full documentation lives in [`docs/API.md`](docs/API.md).

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/calc/{add,subtract,multiply,divide}` | Basic arithmetic |
| POST | `/api/sci/{sin,cos,tan}` | Trigonometric functions |
| POST | `/api/sci/{sqrt,log}` | Square root and base-10 logarithm |
| POST | `/api/sci/power` | Exponentiation |
| GET | `/api/history` | Retrieve calculation history |
| POST | `/api/history` | Add a history entry |
| DELETE | `/api/history` | Clear all history |

---

## Documentation

| Document | Description |
|----------|-------------|
| [`docs/API.md`](docs/API.md) | Full endpoint reference with cURL examples |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System design, request flow, and key decisions |
| [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) | Setup, scripts, conventions, and contribution guide |
| [`docs/TYPES.md`](docs/TYPES.md) | Shared TypeScript type reference |

---

## License

MIT
