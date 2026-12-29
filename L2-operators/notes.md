# L2 Operators — Complete Level Notes

> Comprehensive reference for **Operators**, **Comparisons**, and **Conditionals**.

---

## 01 — Operators

### Arithmetic & Increment/Decrement
- `%` (remainder): `10 % 3 === 1`
- `**` (exponent): `2 ** 3 === 8`
- **Postfix `a++`**: returns the **old** value, then increments `a`.
- **Prefix `++a`**: increments `a` first, then returns the **new** value.

### Logical Operators (`&&`, `||`, `!`) — Return Values & Short-Circuiting
`&&` and `||` do **not** always return `true` or `false` — they return one of their **operands**:
- **`a && b`**: evaluates `a`; if `a` is falsy, **stops and returns `a`**. Otherwise returns `b`.
  - `"React" && "Node"` -> `"Node"`
  - `0 && "Loaded"` -> `0` *(watch out: in UI templates, `0 && <List />` evaluates to `0`!)*
- **`a || b`**: evaluates `a`; if `a` is truthy, **stops and returns `a`**. Otherwise returns `b`.
  - `"" || "Guest"` -> `"Guest"`
  - `0 || 3000` -> `3000` *(pitfall when `0` is a valid setting!)*
- **`!a`**: always returns a strict boolean (`!0 === true`, `!!val` converts to boolean).

### Nullish Coalescing (`??`)
- **`a ?? b`**: returns `b` **ONLY** when `a` is `null` or `undefined`.
- Keeps `0`, `""`, and `false` intact:
  - `0 ?? 3` -> `0`
  - `"" ?? "No bio"` -> `""`
  - `undefined ?? "Default"` -> `"Default"`
- Use `??` instead of `||` for default values whenever `0`, `""`, or `false` are valid inputs (e.g., `pageSize`, `retries`, `timeoutMs`).

### Optional Chaining (`?.`)
- **`obj?.prop`**, **`arr?.[0]`**, **`fn?.()`**: if the left side is `null` or `undefined`, it **short-circuits to `undefined`** instead of throwing `TypeError`.
- Pairs naturally with `??`:
  ```js
  const city = order?.shipping?.address?.city ?? "Unknown";
  ```

### Safe Config / Validation Example
```js
function resolveTimeout(userConfig) {
  const ms = userConfig?.timeoutMs;
  return typeof ms === "number" && Number.isFinite(ms) && ms >= 0 ? ms : 3000;
}
```

---

## 02 — Comparisons

### Strict (`===`) vs Loose (`==`) & `Object.is`
- Always prefer `===` and `!==` (checks type AND value, no implicit coercion).
- **Object/Array comparison**: `{ a: 1 } === { a: 1 }` and `[] === []` are `false` because JS compares **memory references**, not contents. To compare contents, compare lengths + elements (arrays) or properties (objects).
- **`Object.is(a, b)`**: like `===`, except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`.

### Relational Comparisons (`<`, `>`, `<=`, `>=`)
- **String vs String**: compares **character-by-character using Unicode code points** (dictionary order):
  - `"10" > "2"` -> `false` (`"1"` < `"2"`)
  - `"Z" < "a"` -> `true` (uppercase ASCII `65–90` comes before lowercase `97–122`)
- **String vs Number**: coerces the string to a number: `"10" > 2` -> `true`.
- **`null` & `undefined` quirks**:
  - `null == 0` -> `false` (`null` only `==` `undefined`)
  - `null >= 0` -> `true` (`>=` converts `null` to `0`)
  - `undefined >= 0` -> `false` (`undefined` converts to `NaN`)

### Chained Comparison Trap
- `18 <= age <= 65` does **NOT** check a range! It evaluates left-to-right:
  - For `age = 5`: `(18 <= 5) <= 65` -> `false <= 65` -> `0 <= 65` -> **`true`**!
- Always write: `age >= 18 && age <= 65`.

### Example
```js
function hasSameIds(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
```

---

## 03 — Conditionals

### `if / else if / else` Ordering
- Conditions are checked **top-to-bottom** and stop at the **first** truthy branch.
- Put **more specific / stricter** checks first (`score >= 90` before `score >= 50`), otherwise the broader check swallows them.

### Guard Clauses (Early Returns)
- Handle invalid or edge cases at the top of a function and `return` immediately.
- Keeps the main ("happy path") code flat instead of deeply nested inside `if { if { if { ... } } }`.

### Ternary Operator (`condition ? whenTrue : whenFalse`)
- It is an **expression** (evaluates to a value), great for concise assignments/returns.
- Avoid chaining multiple ternaries if it hurts readability — use `if / else` or guard clauses instead.

### `switch` Statement
- Uses **strict `===`** comparison (`"200"` does NOT match `case 200:`).
- **Fall-through**: without `break` (or `return`), execution continues into the next `case` regardless of whether its label matches.
  - Omit `break` intentionally when grouping cases (`case 200: case 201:`).
  - Always include `break` (or `return`) at the end of a case body.
- **Block scope inside `case`**: if you declare `let`/`const` inside a `case`, wrap the case body in `{ ... }` so it doesn't clash with other cases in the same `switch`.

### Example (Guard Clauses)
```js
function canPublishPost(user, post) {
  if (!user || !user.isLoggedIn) return "login_required";
  if (user.isBanned) return "banned";
  if (!post || typeof post.title !== "string" || post.title.trim() === "") {
    return "invalid_title";
  }
  return "published";
}
```
