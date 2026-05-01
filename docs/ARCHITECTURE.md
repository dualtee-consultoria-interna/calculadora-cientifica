# Architecture

## System Overview

Calculadora Científica is a monorepo containing three packages:

| Package | Role |
|---------|------|
| `/backend` | REST API server — all computation, validation, and history storage |
| `/frontend` | React single-page application — UI, state management, API calls |
| `/shared` | Shared TypeScript type definitions consumed by both packages |

The backend and frontend are independently deployable Node.js projects. During development they run on separate ports (`5000` and `3000`) and the Vite dev server proxies `/api/*` requests to the backend so the browser never makes cross-origin requests.

---

## Request Flow

```
Browser
  │
  │  User clicks "=" or a scientific key
  ▼
┌─────────────────────────────┐
│  React Component            │
│  (Keyboard / Display)       │
└────────────┬────────────────┘
             │ calls hook handler
             ▼
┌─────────────────────────────┐
│  useCalculator (hook)       │
│  - manages UI state         │
│  - decides which API call   │
└────────────┬────────────────┘
             │ HTTP POST via Axios
             ▼
┌─────────────────────────────┐
│  ApiService                 │
│  (frontend/src/services/    │
│   api.ts)                   │
└────────────┬────────────────┘
             │ /api/calc/* or /api/sci/*
             │ (proxied by Vite → :5000)
             ▼
┌─────────────────────────────┐
│  Express Router             │
│  (backend/src/routes/)      │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  validate middleware        │
│  (Zod schema check)         │
│  → 400 if invalid           │
└────────────┬────────────────┘
             │ validated body
             ▼
┌─────────────────────────────┐
│  Controller                 │
│  (backend/src/controllers/) │
│  - extracts fields          │
│  - calls service            │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│  Service                    │
│  (backend/src/services/)    │
│  - pure computation         │
│  - uses decimal.js          │
└────────────┬────────────────┘
             │ { result }
             ▼
┌─────────────────────────────┐
│  Controller                 │
│  res.json({ result })       │
└────────────┬────────────────┘
             │ HTTP 200 JSON
             ▼
┌─────────────────────────────┐
│  useCalculator (hook)       │
│  - updates display state    │
│  - saves entry to history   │
└─────────────────────────────┘
```

If the API call fails (network error or non-2xx), `useCalculator` catches the error and displays a user-friendly message on the Display component. History continues to be maintained in localStorage as a fallback.

---

## Folder Structure

```
calculadora-cientifica/
│
├── shared/
│   └── types/
│       └── index.ts          # Single source of truth for all shared types.
│                               Imported by backend (via path alias @calc/shared)
│                               and frontend (via same alias).
│
├── backend/
│   ├── src/
│   │   ├── index.ts          # Creates the HTTP server, sets the port (5000).
│   │   ├── app.ts            # Wires up Express: JSON body parser, pino-http
│   │   │                       logger, route mounts, error handler.
│   │   │
│   │   ├── routes/
│   │   │   ├── calculator.ts # Mounts /api/calc/{add,subtract,multiply,divide}
│   │   │   ├── scientific.ts # Mounts /api/sci/{sin,cos,tan,sqrt,log,power}
│   │   │   └── history.ts    # Mounts GET/POST/DELETE /api/history
│   │   │
│   │   ├── schemas/
│   │   │   ├── calculator.ts # Zod: basicOperationSchema {a,b: number}
│   │   │   ├── scientific.ts # Zod: scientificSchema, unarySchema, powerSchema
│   │   │   └── history.ts    # Zod: addHistorySchema
│   │   │
│   │   ├── middleware/
│   │   │   ├── validate.ts   # Higher-order function: validate(schema) →
│   │   │   │                   Express middleware. Calls next() on success,
│   │   │   │                   returns 400 on ZodError.
│   │   │   └── errorHandler.ts # Global Express error handler; formats all
│   │   │                        thrown errors as { error: string }, strips
│   │   │                        stack traces from responses.
│   │   │
│   │   ├── controllers/
│   │   │   ├── calculator.ts # Handlers: add, subtract, multiply, divide,
│   │   │   │                   sin, cos, tan, sqrt, log, power.
│   │   │   └── history.ts    # Handlers: getHistory, addHistory, clearHistory.
│   │   │
│   │   └── services/
│   │       ├── calculator.ts # CalculatorService — all math using decimal.js.
│   │       └── history.ts    # HistoryService — in-memory array, max 100 entries.
│   │
│   └── __tests__/            # Jest suites: input validation, error handling,
│                               history operations, angle unit conversions,
│                               frontend integration flows.
│
└── frontend/
    └── src/
        ├── main.tsx          # React 19 root render.
        ├── App.tsx           # Top-level layout; keyboard event listener.
        │
        ├── components/
        │   ├── Display.tsx   # Shows currentInput, previousInput, operator,
        │   │                   and error messages. ARIA live region.
        │   ├── Keyboard.tsx  # All buttons: scientific panel, angle toggle,
        │   │                   digit grid, operators. Accessible labels.
        │   └── History.tsx   # Scrollable history list; "Use" and "Clear"
        │                       actions.
        │
        ├── hooks/
        │   └── useCalculator.ts  # Central state machine: input handling,
        │                           operator chaining, API dispatch, history
        │                           sync, localStorage persistence.
        │
        └── services/
            └── api.ts        # ApiService — thin Axios wrapper. One method
                                per endpoint. Extracts error.message from
                                backend error responses.
```

---

## Key Technical Decisions

### Express over alternatives (Fastify, Hapi)

Express was chosen for its minimal surface area and universal familiarity. The application logic is straightforward (stateless per-request computation) and does not require the extra throughput of Fastify. TypeScript strict mode compensates for Express's loose typings.

### decimal.js for arithmetic precision

JavaScript's IEEE 754 floating-point arithmetic produces well-known surprises (`0.1 + 0.2 !== 0.3`). A scientific calculator must give exact decimal results. `decimal.js` provides arbitrary-precision arithmetic for all four basic operations and for `sqrt` and `log`, ensuring that results like `12.5 + 7.3` return `19.8` rather than `19.799999999999997`.

### In-memory history store

History is kept in a plain array inside `HistoryService`. This avoids a database dependency and keeps the development setup to `npm install` + `npm run dev`. The trade-off is that history is lost on server restart. The frontend compensates by persisting history to `localStorage` independently.

### Vite proxy for development

During development the frontend runs on port 3000 and the backend on port 5000. Rather than configuring CORS, Vite's built-in `server.proxy` rewrites `/api` requests to `http://localhost:5000/api`. The production deployment would use a reverse proxy (e.g., nginx) to achieve the same effect on a single domain.

### Shared types package

Both the backend Zod schemas and the frontend ApiService reference the same `AngleUnit`, `HistoryEntry`, and other types from `shared/types/index.ts`. TypeScript path aliases (`@calc/shared`) make the import transparent. This single source of truth prevents the backend and frontend from drifting out of sync on type shapes.

---

## Design Patterns

### Controller / Service separation

Controllers (`backend/src/controllers/`) are kept thin: they extract validated fields from `req.body`, call a service method, and call `res.json()`. All domain logic lives in services (`backend/src/services/`). This makes services testable without an HTTP layer.

### Middleware pipeline

```
Request → JSON body parser → pino-http logger → validate(schema) → controller → errorHandler
```

`validate(schema)` is a higher-order function that takes a Zod schema and returns a standard Express middleware. Any route that needs validation wraps its handler with `validate(mySchema)` and the middleware either passes the validated body to the next handler or sends a 400 before the controller is ever reached.

### Shared types as a contract

`shared/types/index.ts` acts as the API contract between the two packages. The backend Zod schemas are written to match these types, and the frontend ApiService is typed against them. Changing a field in the shared types surfaces a TypeScript error in both packages immediately.

### Hook-based state machine (frontend)

All calculator state (`currentInput`, `operation`, `angleUnit`, `history`, …) lives in a single `useCalculator` hook. Components receive state slices and callback props; they contain no business logic. This makes each component straightforward to test in isolation.
