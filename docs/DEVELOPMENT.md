# Development Guide

## Prerequisites

| Tool | Minimum version | Install |
|------|----------------|---------|
| Node.js | 20 | https://nodejs.org or `nvm install 20` |
| npm | 9 (ships with Node 20) | included with Node.js |
| git | any recent version | https://git-scm.com |

Verify your versions:

```bash
node --version   # v20.x.x
npm --version    # 9.x.x or higher
git --version
```

---

## Local Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd calculadora-cientifica

# 2. Install backend dependencies
cd backend
npm install

# 3. Install frontend dependencies
cd ../frontend
npm install

# 4. Start the backend (port 5000, hot-reload via ts-node-dev)
cd ../backend
npm run dev

# 5. In a second terminal, start the frontend (port 3000)
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Vite dev server proxies `/api/*` to `http://localhost:5000`, so the two processes work together without any additional configuration.

---

## Available Scripts

### Backend (`/backend`)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start server with ts-node-dev (TypeScript, hot-reload) |
| `build` | `npm run build` | Compile TypeScript to `dist/` |
| `start` | `npm run start` | Run the compiled build (`node dist/backend/src/index.js`) |
| `test` | `npm run test` | Run all Jest test suites |

### Frontend (`/frontend`)

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start Vite dev server on port 3000 |
| `build` | `npm run build` | TypeScript type-check + Vite production build |
| `preview` | `npm run preview` | Serve the production build locally |
| `lint` | `npm run lint` | Run ESLint on all source files |
| `test` | `npm run test` | Run all Vitest test suites |

### Running all tests

```bash
# Backend tests
cd backend && npm run test

# Frontend tests
cd frontend && npm run test
```

---

## Code Conventions

### Commit messages — Conventional Commits

All commits must follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>
```

Common types:

| Type | Use for |
|------|---------|
| `feat` | New feature |
| `fix` | Bug fix |
| `test` | Adding or updating tests |
| `docs` | Documentation only |
| `refactor` | Code change that is neither a fix nor a feature |
| `chore` | Build scripts, dependency updates |

Examples:

```
feat(DUA-10): add ln (natural log) endpoint
fix(DUA-15): handle division by zero with 400 response
test(DUA-22): add edge-case tests for grad angle conversion
docs(DUA-34): add root README.md
```

### TypeScript — strict mode

Both packages compile with `"strict": true` in `tsconfig.json`.

- **No `any`** — if you cannot type something, use `unknown` and narrow it.
- **No implicit returns** — every code path in a function must return a value or be typed `void`.
- **Prefer `interface` over `type`** for object shapes that are part of the public API.
- **Prefer `const`** over `let`; avoid `var`.

---

## Git Workflow

1. **Create a feature branch** from `main`:
   ```bash
   git checkout main
   git pull
   git checkout -b feat/DUA-XX-short-description
   ```

2. **Make atomic commits** — one logical change per commit, referencing the ticket.

3. **Open a pull request** to `main`. PRs require at least one approval before merging.

4. **Squash merge** — keep `main` history linear. The squash commit message should summarize the entire PR.

5. **Delete the feature branch** after merge.

---

## How to Add a New API Endpoint

Follow these steps exactly so that every layer of the stack is consistent.

### 1. Define the Zod schema

Add a schema to the appropriate file in `backend/src/schemas/`.

```typescript
// backend/src/schemas/scientific.ts
export const myNewOperationSchema = z.object({
  value: z.number(),
  // add other required fields
});
```

### 2. Add the service method

Add a pure function to the relevant service in `backend/src/services/`.

```typescript
// backend/src/services/calculator.ts
myNewOperation(value: number): number {
  return new Decimal(value).someOperation().toNumber();
}
```

- Use `decimal.js` for any floating-point arithmetic.
- Throw a plain `Error` (not an HTTP error) for domain-level failures (e.g., negative sqrt). The error handler middleware will convert it to a 400.

### 3. Add the controller handler

Add a handler to `backend/src/controllers/calculator.ts` (or `history.ts`):

```typescript
export const myNewOperation = (req: Request, res: Response): void => {
  const { value } = req.body as z.infer<typeof myNewOperationSchema>;
  const result = calculatorService.myNewOperation(value);
  res.json({ result });
};
```

### 4. Register the route

Wire the schema, middleware, and handler into the appropriate router:

```typescript
// backend/src/routes/scientific.ts
import { validate } from '../middleware/validate';
import { myNewOperationSchema } from '../schemas/scientific';
import { myNewOperation } from '../controllers/calculator';

router.post('/my-new-op', validate(myNewOperationSchema), myNewOperation);
```

### 5. Add the frontend API method

Add a method to `frontend/src/services/api.ts`:

```typescript
async myNewOperation(value: number): Promise<number> {
  const response = await this.client.post<CalculationResponse>(
    '/api/sci/my-new-op',
    { value }
  );
  return response.data.result;
}
```

### 6. Write tests

- **Backend validation test** — confirm that missing/invalid fields return 400.
- **Backend business logic test** — confirm correct output for known inputs.
- **Frontend integration test** — mock the API call and confirm that `useCalculator` updates state correctly.

Place backend tests in `backend/__tests__/` and frontend tests in `frontend/src/__tests__/`.

### 7. Update the API documentation

Add the new endpoint to `docs/API.md` following the existing pattern: method, path, description, request/response tables, cURL example, and error table.
