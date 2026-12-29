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
