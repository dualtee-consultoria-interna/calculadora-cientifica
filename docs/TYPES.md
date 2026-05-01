# Shared TypeScript Types

All types documented here are exported from `shared/types/index.ts` and imported by both the backend and the frontend via the path alias `@calc/shared`.

These types are the single source of truth for the data contract between the two packages. Any change here must be reflected in the backend Zod schemas and in the frontend ApiService simultaneously.

---

## AngleUnit

```typescript
export type AngleUnit = 'deg' | 'rad' | 'grad';
```

A string literal union representing the three angle measurement systems supported by trigonometric endpoints.

| Value | System | When to use |
|-------|--------|-------------|
| `'deg'` | Degrees | Standard user-facing unit. A full circle is 360°. Used as the default in the UI. |
| `'rad'` | Radians | Mathematical standard. A full circle is 2π radians (~6.283). Use for calculations that are already in radians. |
| `'grad'` | Gradians (Gon) | Metric angle unit. A full circle is 400 grad. Used in surveying and some European engineering contexts. |

`AngleUnit` is passed in the `unit` field of trigonometric API requests and stored in `CalculatorState.angleUnit` to remember the user's current selection.

---

## CalculationRequest

```typescript
export interface CalculationRequest {
  a?: number;
  b?: number;
  value?: number;
  unit?: AngleUnit;
}
```

A generic shape covering all calculation endpoint request bodies. All fields are optional at the type level because different endpoints use different subsets; the backend Zod schemas enforce which fields are required for each specific route.

| Field | Type | Required by | Description |
|-------|------|-------------|-------------|
| `a` | `number \| undefined` | Basic arithmetic endpoints | First operand (`/api/calc/{add,subtract,multiply,divide}`) |
| `b` | `number \| undefined` | Basic arithmetic, power | Second operand or exponent |
| `value` | `number \| undefined` | Unary scientific endpoints | Input to `sin`, `cos`, `tan`, `sqrt`, `log` |
| `unit` | `AngleUnit \| undefined` | Trigonometric endpoints | Angle measurement unit for `sin`, `cos`, `tan` |

**Usage note**: When constructing an API call on the frontend, only populate the fields that are relevant to the specific operation. Unused fields are ignored by the backend.

---

## CalculationResponse

```typescript
export interface CalculationResponse {
  result: number;
}
```

The response body returned by every calculation endpoint (`/api/calc/*` and `/api/sci/*`).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `result` | `number` | yes | The computed numeric result. Computed with `decimal.js` precision on the backend and serialized as a standard JSON number. |

---

## HistoryEntry

```typescript
export interface HistoryEntry {
  id: string;
  operation: string;
  operands: number[];
  result: number;
  timestamp: string;
}
```

Represents a single completed calculation stored in the server-side history and in the browser's `localStorage`.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `string` | yes | A UUID v4 string assigned by the server at creation time. Uniquely identifies the entry across all storage layers. |
| `operation` | `string` | yes | Human-readable name of the operation performed, e.g. `"add"`, `"sin"`, `"power"`. Matches the path segment of the endpoint that produced the result. |
| `operands` | `number[]` | yes | Ordered array of the input values used in the calculation. For binary operations the array has two elements (`[a, b]`); for unary operations it has one (`[value]`). |
| `result` | `number` | yes | The numeric result of the calculation. |
| `timestamp` | `string` | yes | ISO 8601 datetime string in UTC, e.g. `"2024-01-15T10:30:00.000Z"`. Assigned by the server at the moment the entry is created. |

**localStorage key**: The frontend stores history under the key `LS_HISTORY` as a JSON-serialized `HistoryEntry[]`.

---

## CalculatorState

```typescript
export interface CalculatorState {
  currentInput: string;
  previousInput: string;
  operation: string | null;
  result: number | null;
  angleUnit: AngleUnit;
  history: HistoryEntry[];
}
```

The complete UI state managed by the `useCalculator` hook in the frontend. Each field corresponds to a distinct aspect of the calculator's runtime behavior.

| Field | Type | Description |
|-------|------|-------------|
| `currentInput` | `string` | The number string currently shown in the display and being typed by the user. Starts as `"0"`. Reset to `"0"` after an operation. |
| `previousInput` | `string` | The left-hand operand string captured when the user presses an operator key. Displayed in a smaller font above `currentInput`. Empty string when no pending operation. |
| `operation` | `string \| null` | The pending binary operator (`"+"`, `"-"`, `"*"`, `"/"`, `"^"`), or `null` when no operator has been selected. Drives what computation runs when `=` is pressed. |
| `result` | `number \| null` | The numeric result of the most recently completed calculation. `null` before any calculation. Used to seed the next operand when the user presses an operator immediately after `=`. |
| `angleUnit` | `AngleUnit` | The currently selected angle unit (`'deg'`, `'rad'`, or `'grad'`). Persisted to `localStorage` under the key `LS_ANGLE_UNIT` and restored on page load. |
| `history` | `HistoryEntry[]` | The array of past calculations shown in the History panel. Kept in sync with the server via `GET`/`POST`/`DELETE /api/history` and mirrored in `localStorage` for offline resilience. |

**State machine notes**:

- When `operation` is non-null and the user types digits, those digits accumulate in `currentInput` (the right-hand operand).
- Pressing `=` sends `previousInput` (a) and `currentInput` (b) to the API, receives `result`, updates `currentInput` to the result string, and clears `operation` and `previousInput`.
- Pressing a scientific function key (sin, cos, …) uses `currentInput` as the sole operand, sends it to the API, and replaces `currentInput` with the result.
- `waitingForOperand` (internal to the hook, not part of this interface) is `true` immediately after an operator is pressed; the next digit replaces `currentInput` rather than appending to it.
