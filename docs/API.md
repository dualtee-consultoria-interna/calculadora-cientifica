# API Reference

Base URL (development): `http://localhost:5000`

All request and response bodies use JSON (`Content-Type: application/json`).  
All numeric fields are JSON numbers (never strings).

---

## Table of Contents

- [Basic Arithmetic](#basic-arithmetic)
  - [POST /api/calc/add](#post-apicalcadd)
  - [POST /api/calc/subtract](#post-apicalcsubtract)
  - [POST /api/calc/multiply](#post-apicalcmultiply)
  - [POST /api/calc/divide](#post-apicalcdivide)
- [Scientific Functions](#scientific-functions)
  - [POST /api/sci/sin](#post-apiscicsin)
  - [POST /api/sci/cos](#post-apiscicos)
  - [POST /api/sci/tan](#post-apiscitan)
  - [POST /api/sci/sqrt](#post-apiscisqrt)
  - [POST /api/sci/log](#post-apiscílog)
  - [POST /api/sci/power](#post-apíscipower)
- [History](#history)
  - [GET /api/history](#get-apihistory)
  - [POST /api/history](#post-apihistory)
  - [DELETE /api/history](#delete-apihistory)
- [Error Responses](#error-responses)

---

## Basic Arithmetic

### POST /api/calc/add

Adds two numbers.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `a` | number | yes | First operand |
| `b` | number | yes | Second operand |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | `a + b` |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/calc/add \
  -H "Content-Type: application/json" \
  -d '{"a": 12.5, "b": 7.3}'
# {"result":19.8}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `a` or `b` |

---

### POST /api/calc/subtract

Subtracts `b` from `a`.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `a` | number | yes | Minuend |
| `b` | number | yes | Subtrahend |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | `a - b` |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/calc/subtract \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 3.5}'
# {"result":6.5}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `a` or `b` |

---

### POST /api/calc/multiply

Multiplies two numbers.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `a` | number | yes | First factor |
| `b` | number | yes | Second factor |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | `a × b` |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/calc/multiply \
  -H "Content-Type: application/json" \
  -d '{"a": 6, "b": 7}'
# {"result":42}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `a` or `b` |

---

### POST /api/calc/divide

Divides `a` by `b`.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `a` | number | yes | Dividend |
| `b` | number | yes | Divisor (must not be zero) |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | `a ÷ b` |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/calc/divide \
  -H "Content-Type: application/json" \
  -d '{"a": 22, "b": 7}'
# {"result":3.142857142857143}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `a` or `b` |
| 400 | `b` is `0` (division by zero) |

---

## Scientific Functions

Trigonometric endpoints accept an `unit` field that controls how the input angle is interpreted.

| `unit` value | Meaning |
|---|---|
| `"deg"` | Degrees |
| `"rad"` | Radians |
| `"grad"` | Gradians |

---

### POST /api/sci/sin

Computes the sine of an angle.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | number | yes | Angle |
| `unit` | string | yes | `"deg"`, `"rad"`, or `"grad"` |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | sin(value) |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/sin \
  -H "Content-Type: application/json" \
  -d '{"value": 90, "unit": "deg"}'
# {"result":1}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `value` |
| 400 | `unit` is not one of `deg`, `rad`, `grad` |

---

### POST /api/sci/cos

Computes the cosine of an angle.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | number | yes | Angle |
| `unit` | string | yes | `"deg"`, `"rad"`, or `"grad"` |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | cos(value) |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/cos \
  -H "Content-Type: application/json" \
  -d '{"value": 0, "unit": "rad"}'
# {"result":1}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `value` |
| 400 | `unit` is not one of `deg`, `rad`, `grad` |

---

### POST /api/sci/tan

Computes the tangent of an angle.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | number | yes | Angle |
| `unit` | string | yes | `"deg"`, `"rad"`, or `"grad"` |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | tan(value) |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/tan \
  -H "Content-Type: application/json" \
  -d '{"value": 45, "unit": "deg"}'
# {"result":1}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `value` |
| 400 | `unit` is not one of `deg`, `rad`, `grad` |
| 400 | `value` is an undefined tangent angle (e.g., 90°) |

---

### POST /api/sci/sqrt

Computes the square root of a non-negative number.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | number | yes | Radicand (must be ≥ 0) |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | √value |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/sqrt \
  -H "Content-Type: application/json" \
  -d '{"value": 144}'
# {"result":12}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `value` |
| 400 | `value` is negative (square root of negative number) |

---

### POST /api/sci/log

Computes the base-10 logarithm of a positive number.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `value` | number | yes | Argument (must be > 0) |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | log₁₀(value) |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/log \
  -H "Content-Type: application/json" \
  -d '{"value": 1000}'
# {"result":3}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `value` |
| 400 | `value` is zero or negative |

---

### POST /api/sci/power

Raises a base to an exponent.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `base` | number | yes | The base |
| `exp` | number | yes | The exponent |

**Response body**

| Field | Type | Description |
|-------|------|-------------|
| `result` | number | base^exp |

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/sci/power \
  -H "Content-Type: application/json" \
  -d '{"base": 2, "exp": 10}'
# {"result":1024}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | Missing or non-numeric `base` or `exp` |

---

## History

The history is stored in server memory and is shared across all clients. It holds a maximum of 100 entries; when the limit is reached, the oldest entry is evicted.

---

### GET /api/history

Returns all stored history entries in reverse-chronological order (most recent first).

**Request body** — none

**Response body**

```json
{
  "history": [
    {
      "id": "uuid-v4",
      "operation": "add",
      "operands": [12.5, 7.3],
      "result": 19.8,
      "timestamp": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

| Field | Type | Description |
|-------|------|-------------|
| `history` | HistoryEntry[] | Array of entries (may be empty) |

**cURL example**

```bash
curl -s http://localhost:5000/api/history
# {"history":[...]}
```

**Errors**

This endpoint always returns 200, even when history is empty (`"history": []`).

---

### POST /api/history

Adds a new entry to the history log.

**Request body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `operation` | string | yes | Human-readable operation name (e.g., `"add"`, `"sin"`) |
| `operands` | number[] | yes | Array of input values used in the calculation |
| `result` | number | yes | The computed result |

**Response body**

```json
{
  "id": "uuid-v4",
  "operation": "add",
  "operands": [12.5, 7.3],
  "result": 19.8,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

The response is the newly created `HistoryEntry` with its server-assigned `id` and `timestamp`.

**cURL example**

```bash
curl -s -X POST http://localhost:5000/api/history \
  -H "Content-Type: application/json" \
  -d '{"operation": "add", "operands": [12.5, 7.3], "result": 19.8}'
# {"id":"...","operation":"add","operands":[12.5,7.3],"result":19.8,"timestamp":"..."}
```

**Errors**

| HTTP | Condition |
|------|-----------|
| 400 | `operation` is missing or not a string |
| 400 | `operands` is missing or not an array of numbers |
| 400 | `result` is missing or not a number |

---

### DELETE /api/history

Clears all history entries from server memory.

**Request body** — none

**Response body**

```json
{ "message": "History cleared" }
```

**cURL example**

```bash
curl -s -X DELETE http://localhost:5000/api/history
# {"message":"History cleared"}
```

**Errors**

This endpoint always returns 200, even if history was already empty.

---

## Error Responses

All error responses follow a consistent shape:

```json
{
  "error": "Human-readable description of the problem"
}
```

Validation errors (400) are produced by the Zod middleware before the controller is reached and include details about which field failed. Stack traces are never included in error responses.

| HTTP Status | Meaning |
|-------------|---------|
| 400 | Bad Request — invalid or missing input |
| 404 | Not Found — unknown route |
| 500 | Internal Server Error — unexpected failure |
