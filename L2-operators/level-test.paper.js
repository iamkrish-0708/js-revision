// ============================================================================
// L2 - LEVEL TEST: Operators, Comparisons & Conditionals (Mixed)
// Run this file with: node "C:\JS 2.0\L2-operators\level-test.paper.js"
// Pass mark: 80% (8/10)
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - ++ and &&/||):
// let n = 3;
// console.log(n++, ++n);
// console.log(0 && "ok");
// console.log("" || "fallback");
//
// YOUR ANSWER: 3 . 5 . 0 . fallback
// FEEDBACK: [PASS] 1/1 - Exact.


// Q2 (Medium - ?? vs || and ?.):
// const cfg = { retries: 0, meta: null };
// console.log(cfg.retries || 5);
// console.log(cfg.retries ?? 5);
// console.log(cfg.meta?.owner ?? "none");
//
// YOUR ANSWER: 5 . 0 . none 
// FEEDBACK: [PASS] 1/1 - Exact.


// Q3 (Medium - Comparisons):
// console.log("10" > "2");
// console.log("10" > 2);
// console.log([1] === [1]);
// console.log(Object.is(NaN, NaN));
//
// YOUR ANSWER: false . true . false . true
// FEEDBACK: [PASS] 1/1 - Exact! (`"10" > "2"` is `false`.)


// Q4 (Hard - Chained comparison + switch):
// const x = 5;
// console.log(10 < x < 20);
//
// const status = "404";
// switch (status) {
//   case 404:
//     console.log("num");
//     break;
//   case "404":
//     console.log("str");
//   default:
//     console.log("done");
// }
//
// YOUR ANSWER: strdone
// FEEDBACK: [PARTIAL] 0.5/1 - Switch fall-through (`str` then `done`) is right, but missed the first line: `10 < 5 < 20` logs `true`.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: Why does `0 ?? 10` return `0` while `0 || 10` returns `10`?
//
// YOUR ANSWER: ?? this return right value only when left value is null or undefined and || this return first truthy value or last value in case of all falsy value
// FEEDBACK: [PASS] 1/1 - Spot on.


// Q6: Why does `10 < 5 < 20` evaluate to `true` in JavaScript?
//
// YOUR ANSWER: chained comparison always start from left so 10 < 5 this evaluates to false than false(0) < 20 this evaluates to true
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `getRetryLimit(opts)` should return `opts.retries` if it is a
// number >= 0 (including `0`), otherwise `3`. Also must not crash if `opts`
// is `null` or `undefined`. Fix it.
function getRetryLimit(opts) {
  // YOUR ANSWER: (fix the bug below)
  return (opts?.retries >= 0) ? opts.retries : 3;
}
// FEEDBACK: [PASS] 1/1 - All 4 pass. (Tip: `typeof opts?.retries === "number" && opts.retries >= 0` also guards against `""` or `null`.)


// Q8 (Hard): `classifyTemp(c)` should return:
// - `"freezing"` if `c <= 0`
// - `"cold"` if `c <= 15`
// - `"warm"` if `c <= 30`
// - `"hot"` otherwise
// Right now `classifyTemp(-5)` returns `"cold"` instead of `"freezing"`, and
// `classifyTemp(5)` returns `"warm"`. Fix it.
function classifyTemp(c) {
  // YOUR ANSWER: (fix the bug below)
  if (c <= 0) {
    return "freezing";
  } else if (c <= 15) {
    return "cold";
  } else if (c <= 30) {
    return "warm";
  }
  return "hot";
}
// FEEDBACK: [PASS] 1/1 - Clean ordering, all 5 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Medium):
// Write `getUserBadge(user)`:
// - `user` may be `null`, `undefined`, or `{ role: "admin"|"mod"|"user", active: boolean }`.
// - Use a guard clause: if `!user || user.active !== true`, return `"inactive"`.
// - Use a `switch` on `user.role`:
//   - `"admin"` -> `"ADMIN"`
//   - `"mod"`   -> `"MOD"`
//   - `"user"`  -> `"MEMBER"`
//   - anything else -> `"GUEST"`
function getUserBadge(user) {
  // YOUR ANSWER:
  if(!user || user.active !== true){
    return "inactive";
  }
  switch(user.role){
    case "admin" :
      return "ADMIN";
      break;
    case "mod" : 
      return "MOD";
      break;
    case "user" :
      return "MEMBER";
      break;
    default :
      return "GUEST";
      break;
  }
}
// FEEDBACK: [PASS] 1/1 - All 5 pass! (Tip: `break;` after `return` is unreachable, so you can omit `break` when returning.)


// Q10 (Hard):
// Write `isValidDiscount(rate)`:
// - Return `true` ONLY if `rate` is a `number` (not a string/boolean/object),
//   is finite (`Number.isFinite(rate)`), and is strictly in `[0, 100]`
//   (`rate >= 0 && rate <= 100`).
// - Return `false` for everything else (e.g. `"20"`, `NaN`, `-1`, `101`, `null`).
function isValidDiscount(rate) {
  // YOUR ANSWER:
  if(typeof rate === "number" && !Number.isNaN(rate) && Number.isFinite(rate) && (rate >= 0 && rate <= 100)){
    return true;
  }
  return false;
}
// FEEDBACK: [PASS] 1/1 - Clean, all 8 pass! (Tip: `Number.isFinite(rate)` already returns `false` for `NaN`.)


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: getRetryLimit ---");
  try {
    console.log("{ retries: 0 } -> 0:", getRetryLimit({ retries: 0 }));
    console.log("{ retries: 5 } -> 5:", getRetryLimit({ retries: 5 }));
    console.log("{}             -> 3:", getRetryLimit({}));
    console.log("null          -> 3:", getRetryLimit(null));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: classifyTemp ---");
  try {
    console.log("-5 -> freezing:", classifyTemp(-5));
    console.log("0  -> freezing:", classifyTemp(0));
    console.log("10 -> cold    :", classifyTemp(10));
    console.log("25 -> warm    :", classifyTemp(25));
    console.log("35 -> hot     :", classifyTemp(35));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: getUserBadge ---");
  try {
    console.log("null            -> inactive:", getUserBadge(null));
    console.log("inactive admin  -> inactive:", getUserBadge({ role: "admin", active: false }));
    console.log("active admin    -> ADMIN   :", getUserBadge({ role: "admin", active: true }));
    console.log("active mod      -> MOD     :", getUserBadge({ role: "mod", active: true }));
    console.log("active other    -> GUEST   :", getUserBadge({ role: "viewer", active: true }));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: isValidDiscount ---");
  try {
    console.log("0     -> true :", isValidDiscount(0));
    console.log("100   -> true :", isValidDiscount(100));
    console.log("25.5  -> true :", isValidDiscount(25.5));
    console.log('"20"  -> false:', isValidDiscount("20"));
    console.log("-1    -> false:", isValidDiscount(-1));
    console.log("101   -> false:", isValidDiscount(101));
    console.log("NaN   -> false:", isValidDiscount(NaN));
    console.log("null  -> false:", isValidDiscount(null));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
