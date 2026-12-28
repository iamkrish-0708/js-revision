# L1 Basics — Complete Level Notes

> Comprehensive reference for **Variables**, **Data Types**, and **Type Conversion** (React & Node.js).

---

## 01 — Variables (`const`, `let`, `var`)

### Quick Comparison
| Keyword | Scope | Reassign? | Redeclare (same scope)? | Before Declaration (Hoisting) |
| :--- | :--- | :--- | :--- | :--- |
| `const` | Block `{}` | No (`TypeError`) | No (`SyntaxError`) | TDZ -> `ReferenceError` |
| `let` | Block `{}` | Yes | No (`SyntaxError`) | TDZ -> `ReferenceError` |
| `var` | Function | Yes | Yes | `undefined` |

### Core Rules
1. **Default to `const`**: use it for everything unless you know the variable must be reassigned (use `let`). Avoid `var` in modern JS.
2. **Binding vs Value (`const` mutability)**: `const` locks the **variable binding** (you cannot do `cart = [...]`), **not** the contents inside an object or array (`cart.push("node")` and `user.role = "dev"` are allowed).
3. **Block Scope vs Function Scope**:
   - `let` and `const` stay trapped inside `{}` (`if`, `for`, `while`, functions).
   - `var` ignores `if` and `for` blocks — a `var` inside an `if` overwrites an outer `var` of the same name.
4. **Loop Callback Trap**:
   - `for (var i = 0; i < 3; i++)` creates **one shared `i`**; all callbacks pushed inside read `3` after the loop ends.
   - `for (let i = 0; i < 3; i++)` creates a **fresh `i` per iteration**, so each callback remembers `0`, `1`, `2`.
5. **Temporal Dead Zone (TDZ)**: `let` and `const` are hoisted without a value. Accessing them before their declaration line throws `ReferenceError: Cannot access '...' before initialization`.
6. **Never Omit `let`/`const`**: writing `status = "added"` inside `if`, `for`, or a function without `let`/`const` creates an **implicit global variable** in sloppy mode (causing silent cross-file bugs) and throws `ReferenceError` in strict mode / ES modules (React & modern Node).

### Example
```js
const cart = ["react"]; // binding locked, array contents can mutate
let status;             // declared in function scope before conditional assignment

if (!cart.includes("node")) {
  cart.push("node");
  status = "added";
} else {
  status = "duplicate";
}
```

### My Mistakes to Watch
- `var` inside `if` or `for` leaks out and overwrites outer variables / shares one `i` across callbacks.
- Reading `let` before its declaration throws `ReferenceError` (TDZ), not `undefined`.
- Always declare variables (`let status;`) — never rely on sloppy-mode implicit globals.

---

## 02 — Data Types

### The 8 Types in JavaScript
- **7 Primitives** (immutable, copied **by value**):
  1. `string` (`"hello"`)
  2. `number` (`42`, `3.14`, `NaN`, `Infinity`)
  3. `boolean` (`true`, `false`)
  4. `undefined` (declared variable with no value yet, missing arg, missing property)
  5. `null` (intentionally empty / no value)
  6. `symbol` (`Symbol("id")`)
  7. `bigint` (`9007199254740991n`)
- **1 Non-Primitive** (mutable, copied **by reference**):
  8. `object` (plain objects `{}`, arrays `[]`, functions `function(){}`, `Date`, `Map`, `Set`, etc.)

### Value vs Reference
- **Primitives**: `let b = a; b = 20;` leaves `a` untouched.
- **Objects/Arrays**: `const u2 = u1; u2.name = "Dev";` mutates `u1.name` too because both point to the same object in memory. In React/Node, create a new object/array (e.g. `{ ...user, role: newRole }` or `{ name: user.name, role: newRole }`) instead of mutating shared state.

### `typeof` Quirks & Safe Checks
| Value | `typeof val` | Right Way to Check |
| :--- | :--- | :--- |
| `"hi"` | `"string"` | `typeof val === "string"` |
| `42` | `"number"` | `typeof val === "number"` |
| `true` | `"boolean"` *(not `"bool"`)* | `typeof val === "boolean"` |
| `undefined` | `"undefined"` | `val === undefined` |
| `null` | `"object"` *(legacy bug)* | `val === null` |
| `[1, 2]` | `"object"` | `Array.isArray(val)` |
| `NaN` | `"number"` | `Number.isNaN(val)` *(never `val === NaN`!)* |
| `() => {}` | `"function"` | `typeof val === "function"` |
| `{ a: 1 }` | `"object"` | `typeof val === "object" && val !== null && !Array.isArray(val)` |

### `undefined` vs `null` vs Undeclared
- **Undeclared**: variable was never declared -> reading it throws `ReferenceError`.
- **`undefined`**: variable *was* declared (`let x;`), or property/param is missing -> JS's default "not yet set".
- **`null`**: developer explicitly set it to "empty / nothing here".

### My Mistakes to Watch
- `typeof true` returns `"boolean"`, not `"bool"`.
- In `isRealObject(val)`, keep `typeof val === "object"` alongside `val !== null && !Array.isArray(val)` — otherwise primitives like `"hello"` return `true`.
- `Number.isNaN(val)` returns a boolean (`true` for `NaN`).

---

## 03 — Type Conversion & Coercion

### Explicit Conversion (Recommended)
- **To Number**:
  - `Number("42")` -> `42`
  - `Number("42px")` -> `NaN` *(strict — rejects trailing characters)*
  - `Number("")` -> `0`, `Number("   ")` -> `0`
  - `Number(null)` -> `0`, `Number(undefined)` -> `NaN`
  - `Number(true)` -> `1`, `Number(false)` -> `0`
  - `parseInt("42px", 10)` -> `42` *(reads left-to-right until first non-digit; always pass radix `10`)*
- **To String**: `String(123)` -> `"123"`, `String(null)` -> `"null"`
- **To Boolean**: `Boolean(val)` (or `!!val`)

### Implicit Coercion
- **`+` operator**: if *either* side is a string, `+` does **string concatenation**:
  - `"5" + 2` -> `"52"`
  - `1 + 2 + "3"` -> `3 + "3"` -> `"33"` (left-to-right!)
- **`-`, `*`, `/`, `%`, `>`, `<`**: always coerce operands to **numbers**:
  - `"5" - 2` -> `3`
  - `"abc" / 2` -> `NaN`
  - `"" >= 0` -> `0 >= 0` -> `true` (watch out!)

### Truthy & Falsy
- **Only 8 falsy values in JS**:
  `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`
- **Everything else is truthy**, including:
  `"0"`, `"false"`, `" "` (space), `[]` (empty array), `{}` (empty object), `function () {}`.

### `==` (Loose) vs `===` (Strict)
- Always use `===` and `!==`.
- Loose `==` quirks to know:
  - `0 == false` -> `true`
  - `" " == 0` -> `true`
  - `null == undefined` -> `true` (the *only* common intentional `==` pattern: `x == null` checks both `null` and `undefined`)
  - `null == false` -> `false` (`null` only `==` `undefined`, never `0` or `false`!)

### Safe Input Validation Pattern (Node / React Forms)
```js
function parsePort(rawPort, fallback) {
  if (typeof rawPort !== "string" && typeof rawPort !== "number") return fallback;
  if (typeof rawPort === "string" && rawPort.trim() === "") return fallback;
  const port = Number(rawPort);
  return Number.isInteger(port) && port > 0 ? port : fallback;
}
```

### My Mistakes to Watch
- Never use `input == false` for validation — `null`, `"abc"`, and `true` all bypass it (`null == false` is `false`).
- Use `Number.isFinite(n)` / `Number.isInteger(n) && n > 0` so decimals (`"3.5"`), `NaN`, `Infinity`, and negatives are rejected.
