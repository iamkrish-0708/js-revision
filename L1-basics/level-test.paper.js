// ============================================================================
// L1 - LEVEL TEST: Variables, Data Types & Type Conversion (Mixed)
// Run this file with: node "C:\JS 2.0\L1-basics\level-test.paper.js"
// Pass mark: 80% (8/10)
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs (or the error name) under `// YOUR ANSWER:`.
// Do not uncomment the snippets.
// ----------------------------------------------------------------------------

// Q1 (Easy - Scope & TDZ):
// var host = "localhost";
// let port = 3000;
// if (true) {
//   var host = "0.0.0.0";
//   let port = 8080;
// }
// console.log(host, port);
// console.log(secret);
// let secret = "key";
//
// YOUR ANSWER: 0.0.0.03000 . reference error
// FEEDBACK: [PASS] 1/1 - Exact on scope and TDZ! (Note: `console.log(host, port)` prints a space: `0.0.0.0 3000`.)


// Q2 (Medium - typeof quirks):
// console.log(typeof null);
// console.log(typeof [10, 20]);
// console.log(typeof false);
// console.log(typeof ("x" * 3));
//
// YOUR ANSWER: object . object . boolean . number
// FEEDBACK: [PASS] 1/1 - Exact.


// Q3 (Medium - Coercion & ==):
// console.log("5" + 1 - 1);
// console.log(null == undefined);
// console.log(null == false);
// console.log(Boolean("0"));
//
// YOUR ANSWER: 50 . true . false . true
// FEEDBACK: [PASS] 1/1 - Exact (`"5" + 1` -> `"51"`, `"51" - 1` -> `50`).


// Q4 (Hard - Value vs Reference & const):
// const a = { count: 1 };
// const b = a;
// b.count = 99;
// let x = 1;
// let y = x;
// y = 99;
// console.log(a.count, b.count, x, y);
//
// YOUR ANSWER: 99 . 99 . 1 . 99
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: Why does writing `total = 10` without `let`/`const` inside a function
// seem to work in plain Node scripts, and why is it dangerous in React / ES
// modules?
//
// YOUR ANSWER: variable declaration or initialization is allowed in js . But for ideal real world practices developers do not use this way because it creates a global variable in such declaration even inside if else , for loop , etc which could cause a problem in application.
// FEEDBACK: [PASS] 1/1 - Right! Plus in React / ES modules (strict mode), it throws `ReferenceError` immediately instead of creating a global.


// Q6: Why is `if (input == false) return false;` broken for validating `null`
// and `"abc"`?
//
// YOUR ANSWER: comapring null with any thing other than undefined always gives false and same thing goes for underfined . for string case only empty string "" are falsy values .
// FEEDBACK: [PASS] 1/1 - Right on `null`/`undefined`, and for `"abc" == false`, JS converts both to numbers (`NaN == 0` -> `false`), so `"abc"` also slips through.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `isPlainObject(val)` should return `true` ONLY for plain objects
// (not `null`, not arrays, not strings/numbers/booleans). Fix it.
function isPlainObject(val) {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}
// FEEDBACK: [PASS] 1/1 - All 5 cases pass.


// Q8 (Hard): `buildStepLabels()` should return an array of 3 functions where
// `fns[0]()` returns `"step-0"`, `fns[1]()` returns `"step-1"`, `fns[2]()`
// returns `"step-2"`. Fix the loop.
function buildStepLabels() {
  const fns = [];
  // YOUR ANSWER: (fix the buggy loop below)
  for (let i = 0; i < 3; i++) {
    fns.push(function () {
      return "step-" + i;
    });
  }
  return fns;
}
// FEEDBACK: [PASS] 1/1 - Clean `let i` fix, all 3 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Medium):
// Write `normalizeScore(rawScore)`:
// - Accept ONLY a `number` or a non-empty `string` (use `typeof` and `.trim()`).
// - Convert with `Number(rawScore)`.
// - Return the integer if it is a valid integer between `0` and `100`
//   (inclusive).
// - Otherwise return `null` (e.g. for `"85.5"`, `"-5"`, `"abc"`, `""`, `null`,
//   `true`, `undefined`).
function normalizeScore(rawScore) {
   const isValidType =
    typeof rawScore === "number" ||
    (typeof rawScore === "string" && rawScore.trim() !== "");

    if (!isValidType) return null;

    const num = Number(rawScore);

    if (!Number.isInteger(num) || num < 0 || num > 100) {
    return null;
  }

  return num;
}
// FEEDBACK: [PASS] 1/1 - Clean validation, all 9 cases pass!


// Q10 (Hard):
// Write `addTagSafe(user, tag)`:
// - `user` is `{ name: "Krish", tags: ["js"] }`.
// - Do NOT mutate `user` or `user.tags`!
// - Declare `let added = false;`.
// - If `tag` is a non-empty string (`typeof tag === "string" && tag.trim() !== ""`)
//   and is NOT already in `user.tags`, create a new tags array containing all
//   existing tags plus `tag`, and set `added = true`.
// - Otherwise keep a shallow copy of `user.tags` (e.g. `[...user.tags]` or
//   `user.tags.slice()`).
// - Return `{ user: { name: user.name, tags: nextTags }, added }`.
function addTagSafe(user, tag) {
  let added = false;
  let nextTags = [...user.tags];

  const isValidTag = typeof tag === "string" && tag.trim() !== "";

  if (isValidTag && !user.tags.includes(tag)) {
    nextTags = [...user.tags, tag];
    added = true;
  }

  return {
    user: { ...user, tags: nextTags },
    added,
  };
}
// FEEDBACK: [PASS] 1/1 - Clean, immutable, all cases pass!


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: isPlainObject ---");
  try {
    console.log("{ a: 1 } -> true :", isPlainObject({ a: 1 }));
    console.log("null     -> false:", isPlainObject(null));
    console.log("[1, 2]   -> false:", isPlainObject([1, 2]));
    console.log("'text'   -> false:", isPlainObject("text"));
    console.log("42       -> false:", isPlainObject(42));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: buildStepLabels ---");
  try {
    const fns = buildStepLabels();
    console.log('expected ["step-0", "step-1", "step-2"], got:', [
      fns[0](),
      fns[1](),
      fns[2](),
    ]);
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: normalizeScore ---");
  try {
    console.log('"85"   -> 85  :', normalizeScore("85"));
    console.log("0      -> 0   :", normalizeScore(0));
    console.log("100    -> 100 :", normalizeScore(100));
    console.log('"85.5" -> null:', normalizeScore("85.5"));
    console.log('"-5"   -> null:', normalizeScore("-5"));
    console.log('"abc"  -> null:', normalizeScore("abc"));
    console.log('""     -> null:', normalizeScore(""));
    console.log("null   -> null:", normalizeScore(null));
    console.log("true   -> null:", normalizeScore(true));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: addTagSafe ---");
  try {
    const orig = { name: "Krish", tags: ["js"] };
    const r1 = addTagSafe(orig, "node");
    const r2 = addTagSafe(orig, "js");
    const r3 = addTagSafe(orig, "   ");
    console.log("add 'node' (added=true) :", r1);
    console.log("add 'js'   (added=false):", r2);
    console.log("add '   '  (added=false):", r3);
    console.log("original untouched      :", orig);
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
