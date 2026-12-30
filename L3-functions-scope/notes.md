# L3 Control & Scope — Complete Level Notes

> Comprehensive reference for **Loops**, **Functions**, **Scope**, and **Hoisting**.

---

## 01 — Loops

### Loop Types
- **`for (let i = 0; i < arr.length; i++)`**: best when you need the numeric index `i` (watch out for off-by-one `<=` which reads `arr[arr.length] === undefined`).
- **`while (cond)`**: checks `cond` *before* each iteration (runs 0 times if initially false).
- **`do { ... } while (cond)`**: runs the body **at least once**, then checks `cond`.
- **`for (const item of iterable)`**: iterates **values** of arrays, strings, Sets, Maps. Default choice for looping over arrays when you don't need the index.
- **`for (const key in obj)`**: iterates **enumerable property keys** of an object (keys are strings). Avoid on arrays because indices come out as `"0"`, `"1"` (strings) and it can include extra/inherited properties.

### `break` vs `continue`
- **`break`**: exits the loop immediately.
- **`continue`**: skips the rest of the current iteration and jumps to the next one.
  *(Watch out in `while` loops: make sure your counter `i++` runs **before** `continue`, or you'll create an infinite loop!)*

### Example
```js
function findFirstNegative(nums) {
  for (const n of nums) {
    if (n < 0) return n;
  }
  return null;
}
```
