# L1 Basics — Notes

## 01 — Variables (`const`, `let`, `var`)

- **Default to `const`**: locks the variable binding (reassignment throws `TypeError`). Objects/arrays declared with `const` can still have their contents mutated (`user.name = "j"`, `cart.push("node")`).
- **Use `let` when reassigning**: block-scoped (`{}`), cannot be redeclared in the same scope, and lives in the **Temporal Dead Zone (TDZ)** before its declaration line (reading it early throws `ReferenceError`).
- **Avoid `var`**: function-scoped (ignores `if` and `for` blocks), allows redeclaration, and hoists initialized as `undefined`.
- **Always declare variables**: omitting `let`/`const` (e.g., `status = "added"` inside `if`, `for`, or a function) creates an **implicit global variable** in sloppy mode (causing silent bugs across a large codebase) and throws `ReferenceError` in strict mode / ES modules (React & modern Node).

### My Mistakes to Watch
1. `var` inside `if` or `for` overwrites outer `var` and shares one `i` across all loop callbacks (`let i` fixes it).
2. Reading `let` before its declaration throws `ReferenceError` (TDZ), not `undefined`.
3. Never omit `let`/`const` (e.g., write `let status;` before assigning inside `if/else`).

### Example
```js
const cart = ["react"]; // binding is locked, contents can change
let status;             // declared in function scope, assigned conditionally

if (!cart.includes("node")) {
  cart.push("node");
  status = "added";
} else {
  status = "duplicate";
}
```

## 02 — Data Types

- **7 Primitives**: `string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint` (copied by value).
- **Objects** (`{}`, `[]`, functions): copied by reference — mutating a copy mutates the original unless you create a new object/array.
- **`typeof` quirks**:
  - `typeof true` is `"boolean"` (not `"bool"`).
  - `typeof null` is `"object"` (legacy bug) — check with `val === null`.
  - `typeof []` is `"object"` — check with `Array.isArray(val)`.
  - `typeof NaN` is `"number"`, and `NaN === NaN` is `false` — check with `Number.isNaN(val)`.
- **`undefined` vs `null`**: `undefined` = declared without a value (or missing prop/arg); `null` = intentionally empty. (Undeclared variables throw `ReferenceError`.)

### My Mistakes to Watch
1. In `isRealObject(val)`, don't drop `typeof val === "object"` when adding `val !== null && !Array.isArray(val)` — otherwise primitives like `"hello"` return `true`.
2. `Number.isNaN(val)` returns `true` for `NaN` (`val === NaN` is always `false`).

### Example
```js
function isRealObject(val) {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}
```

## 03 — Type Conversion & Coercion

- **Explicit conversion**: `Number("42px")` -> `NaN` (strict), `Number("")` -> `0`, `parseInt("42px", 10)` -> `42`, `String(x)`, `Boolean(x)`.
- **Implicit coercion**: `+` with a string concatenates (`"5" + 2 === "52"`); `-`, `*`, `/` coerce to numbers (`"5" - 2 === 3`).
- **Falsy values** (only 8): `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else (`"0"`, `[]`, `{}`) is truthy.
- **`==` vs `===`**: avoid `==` (except `x == null` if intentional); `null == false` is `false`, and `" " == 0` is `true`.

### My Mistakes to Watch
1. Never use `input == false` to validate numbers — `null`, `"abc"`, and `true` all bypass it. Validate type (`number` or non-empty `string`) + `Number.isFinite(n) && n > 0`.
2. For integer checks like ports, use `Number.isInteger(n) && n > 0` so `"3.5"` and negatives are rejected.

### Example
```js
function parsePort(rawPort, fallback) {
  if (typeof rawPort !== "string" && typeof rawPort !== "number") return fallback;
  if (typeof rawPort === "string" && rawPort.trim() === "") return fallback;
  const port = Number(rawPort);
  return Number.isInteger(port) && port > 0 ? port : fallback;
}
```
