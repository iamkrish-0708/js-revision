// ============================================================================
// L2 - Concept 01: Operators (arithmetic, ++/-- , &&/|| short-circuit, ??, ?.)
// Run this file with: node "C:\JS 2.0\L2-operators\01-operators.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - Arithmetic & ++):
// let a = 5;
// console.log(a++);
// console.log(++a);
// console.log(10 % 3, 2 ** 3);
//
// YOUR ANSWER: 5 . 7 . 1 . 8 (a++ return value first than increment / ++a increment first than reture answer)
// FEEDBACK: [PASS] 1/1 - Exact.


// Q2 (Medium - What && and || actually return):
// console.log("React" && "Node");
// console.log(0 && "Loaded");
// console.log("" || "Guest");
// console.log(0 || 3000);
//
// YOUR ANSWER: Node . 0 . Guest . 3000 
/*&& return first falsy value or last value in all truthy case
|| return first truthy value or last value in all falsy case*/
// FEEDBACK: [PASS] 1/1 - Exact output and exact rule.

// Q3 (Medium - Nullish Coalescing ?? vs ||):
// const retries = 0;
// const bio = "";
// console.log(retries || 3);
// console.log(retries ?? 3);
// console.log(bio ?? "No bio");
// console.log(undefined ?? "Default");
//
// YOUR ANSWER: 3 .  0 . "" . Default ('??' return right value only when left value is null or undefined)
// FEEDBACK: [PASS] 1/1 - Exact.


// Q4 (Hard - Optional Chaining ?. + ??):
// const req = { user: { name: "Krish", settings: null } };
// console.log(req.user?.name);
// console.log(req.user?.settings?.theme ?? "light");
// console.log(req.admin?.role ?? "guest");
//
// YOUR ANSWER: Krish . light . guest (?. this does not throw any error instead returns undefined in case of error)
// FEEDBACK: [PASS] 1/1 - Exact! (`?.` short-circuits to `undefined` when the left side is `null` or `undefined`.)


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: In React, `{items.length && <List />}` has a famous bug when `items` is
// empty (`[]`). Why does it happen, and what does `&&` actually return?
//
// YOUR ANSWER: why asking react to me in js even though it is library of js does not mean i am completely exposed to js
// FEEDBACK: [SKIP/NOTE] 0/1 - Fair point, I'll keep questions pure JS! The JS takeaway: when `items.length` is `0`, `0 && anything` returns `0` (not `false`), so UI templates render `0` on screen.


// Q6: When should you use `??` instead of `||` for default values in Node/React?
//
// YOUR ANSWER:  || return first truthy value or last value in all falsy case and '??' return right value only when left value is null or undefined. Hence use case depends on requirement.
// FEEDBACK: [PASS] 1/1 - Spot on. Use `??` when `0`, `""`, or `false` are valid values you want to keep.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `getPageSize(config)` should return `config.pageSize` if it is
// provided (even if `0`), and only fall back to `20` when `pageSize` is
// `null` or `undefined`. Right now `0` falls back to `20`. Fix it.
function getPageSize(config) {
  // YOUR ANSWER: (fix the operator below)
  return config?.pageSize ?? 20;
}
// FEEDBACK: [PASS] 1/1 - Clean (`?.` + `??`), all 3 pass.


// Q8 (Hard): `getCityName(order)` should safely return `order.shipping.address.city`,
// or `"Unknown"` if any part (`order`, `shipping`, `address`, or `city`) is
// `null` or `undefined`. Right now it crashes with `TypeError`. Fix it.
function getCityName(order) {
  // YOUR ANSWER: (fix the property access below)
  return order?.shipping?.address?.city ?? "Unknown";
}
// FEEDBACK: [PASS] 1/1 - Clean, all 3 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `canAccessDashboard(user)`:
// - `user` may be `null`, `undefined`, or `{ isLoggedIn: boolean, isBanned: boolean }`.
// - Return `true` ONLY if `user` exists, `user.isLoggedIn` is `true`, AND
//   `user.isBanned` is `false` (strictly boolean `true`/`false`).
function canAccessDashboard(user) {
  // YOUR ANSWER:
  return user?.isLoggedIn === true && user?.isBanned === false;
}
// FEEDBACK: [PASS] 1/1 - Clean and concise, all 4 pass.


// Q10 (Hard):
// Write `resolveTimeout(userConfig)`:
// - `userConfig` may be `undefined`, `{ timeoutMs: 0 }`, `{ timeoutMs: 5000 }`,
//   or `{}` (missing `timeoutMs`).
// - Return `userConfig?.timeoutMs` if it is a valid number `>= 0` (so `0` is
//   valid and must NOT fall back!).
// - Otherwise return `3000`.
function resolveTimeout(userConfig) {
  // YOUR ANSWER:
  let ans = userConfig?.timeoutMs;
  return (typeof ans === "number" && !Number.isNaN(ans) && ans >= 0) ? ans : 3000;
}
// FEEDBACK: [PASS] 1/1 - Clean! (Tip: `Number.isFinite(ans)` also rejects `Infinity` alongside `NaN`.) All 6 pass.


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: getPageSize ---");
  try {
    console.log("{ pageSize: 50 } -> 50:", getPageSize({ pageSize: 50 }));
    console.log("{ pageSize: 0 }  -> 0 :", getPageSize({ pageSize: 0 }));
    console.log("{}               -> 20:", getPageSize({}));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: getCityName ---");
  try {
    console.log("full order -> Pune   :", getCityName({ shipping: { address: { city: "Pune" } } }));
    console.log("no address -> Unknown:", getCityName({ shipping: {} }));
    console.log("null order -> Unknown:", getCityName(null));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: canAccessDashboard ---");
  try {
    console.log("valid user  -> true :", canAccessDashboard({ isLoggedIn: true, isBanned: false }));
    console.log("banned user -> false:", canAccessDashboard({ isLoggedIn: true, isBanned: true }));
    console.log("logged out  -> false:", canAccessDashboard({ isLoggedIn: false, isBanned: false }));
    console.log("null user   -> false:", canAccessDashboard(null));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: resolveTimeout ---");
  try {
    console.log("{ timeoutMs: 0 }    -> 0   :", resolveTimeout({ timeoutMs: 0 }));
    console.log("{ timeoutMs: 5000 } -> 5000:", resolveTimeout({ timeoutMs: 5000 }));
    console.log("{}                  -> 3000:", resolveTimeout({}));
    console.log("undefined           -> 3000:", resolveTimeout(undefined));
    console.log("{ timeoutMs: -10 }  -> 3000:", resolveTimeout({ timeoutMs: -10 }));
    console.log("{ timeoutMs: 'abc'} -> 3000:", resolveTimeout({ timeoutMs: "abc" }));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
