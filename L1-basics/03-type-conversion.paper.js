// ============================================================================
// L1 - Concept 03: Type Conversion & Coercion (explicit, implicit, truthy/falsy)
// Run this file with: node "C:\JS 2.0\L1-basics\03-type-conversion.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy):
// console.log("5" + 2);
// console.log("5" - 2);
// console.log(1 + 2 + "3");
//
// YOUR ANSWER: 52 . 3 . 33 (+ in js does concatenation in such scenario while other operators like -,*,/,etc perform mathematical operation)
// FEEDBACK: [PASS] 1/1 - Exact.


// Q2 (Medium):
// console.log(Number("42"));
// console.log(Number("42px"));
// console.log(parseInt("42px", 10));
// console.log(Number(""));
//
// YOUR ANSWER: 42 . NaN . 42 . 0 (Number() extracts a number from string only when string does not have any other character than numbers and parseInt() reads string from left to right and extract number stops when hit the character other than number)
// FEEDBACK: [PASS] 1/1 - Exact and great explanation.


// Q3 (Medium):
// console.log(Boolean(""));
// console.log(Boolean("0"));
// console.log(Boolean([]));
// console.log(Boolean(0));
// console.log(Boolean(null));
//
// YOUR ANSWER: false . true . true . false . false
// FEEDBACK: [PASS] 1/1 - Exact.


// Q4 (Hard):
// console.log(0 == false);
// console.log(0 === false);
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(" " == 0);
//
// YOUR ANSWER: true . false . true . false . true
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: Why does `"5" + 2` give `"52"` while `"5" - 2` gives `3`?
//
// YOUR ANSWER: (+ in js does concatenation in such scenario while other operators like -,*,/,etc perform mathematical operation)
// FEEDBACK: [PASS] 1/1 - Correct.


// Q6: Name at least 5 falsy values in JavaScript, and explain why `Boolean([])`
// and `Boolean("0")` are `true`.
//
// YOUR ANSWER: Boolean([]) this gives true because all objects are truthy in js even when empty and for string only empty string are falsy value. ex - null , undefined , "" , 0 , NaN.
// FEEDBACK: [PASS] 1/1 - Spot on. (The other falsy values are `false`, `-0`, and `0n`.)


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): In a Node API, query params arrive as strings (e.g. "25", "10").
// `calculateTotal(price, tax)` should add them as numbers and return `35`,
// not `"2510"`. Fix it.
function calculateTotal(price, tax) {
  // YOUR ANSWER: (fix the bug below)
  return Number(price) + Number(tax);
}
// FEEDBACK: [PASS] 1/1 - Clean and passes both tests.


// Q8 (Hard): `isValidAge(input)` should return `true` ONLY when `input` is a
// non-empty string or number that converts to a finite number > 0
// (e.g. `"21"` -> true, `25` -> true, `"abc"` -> false, `""` -> false,
// `"0"` -> false, `null` -> false, `true` -> false).
// Right now `""`, `null`, `"0"`, and `true` all slip through as `true`! Fix it.
function isValidAge(input) {
  // YOUR ANSWER: (fix the check below)
  if (input == false) {
    return false;
  }
  return true;
}
// FEEDBACK: [MISS] 0/1 - `"abc"`, `null`, and `true` all returned `true`! `== false` doesn't catch `null` (`null == false` is `false`), `"abc"` (`NaN == 0` is `false`), or `true`. Check type + non-empty string first, then `Number(input)`: `(typeof input === "number" || (typeof input === "string" && input.trim() !== "")) && Number.isFinite(Number(input)) && Number(input) > 0`.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `toBooleanFlag(value)` that converts any `value` into a strict
// boolean (`true` or `false`) and returns it.
function toBooleanFlag(value) {
  // YOUR ANSWER:
  return Boolean(value);
}
// FEEDBACK: [PASS] 1/1 - Clean and all 4 cases pass.


// Q10 (Hard):
// Write `parsePort(rawPort, fallback)`:
// - `rawPort` comes from an environment variable (could be `"3000"`, `"8080px"`,
//   `""`, `undefined`, or `"abc"`).
// - Convert `rawPort` strictly using `Number(rawPort)` (NOT `parseInt`, because
//   `"8080px"` should be rejected!).
// - Return the valid positive integer port if `rawPort` is a non-empty value
//   that converts to a finite number > 0 (and is an integer).
// - Otherwise return `fallback` (e.g. `3000`).
function parsePort(rawPort, fallback) {
  rawPort = Number(rawPort);
  if(Number.isNaN(rawPort) || rawPort == 0){
    return fallback;
  }
  return rawPort;
}
// FEEDBACK: [PARTIAL] 0.5/1 - 5/6 passed! Missed `"3.5"` (needs `Number.isInteger(port)` and `port > 0` to reject decimals and negatives).


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: calculateTotal ---");
  try {
    console.log('"25", "10" -> 35:', calculateTotal("25", "10"));
    console.log('10, "5"   -> 15:', calculateTotal(10, "5"));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: isValidAge ---");
  try {
    console.log('"21"  -> true :', isValidAge("21"));
    console.log("25    -> true :", isValidAge(25));
    console.log('"abc" -> false:', isValidAge("abc"));
    console.log('""    -> false:', isValidAge(""));
    console.log('"0"   -> false:', isValidAge("0"));
    console.log("null  -> false:", isValidAge(null));
    console.log("true  -> false:", isValidAge(true));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: toBooleanFlag ---");
  try {
    console.log('"hello" -> true :', toBooleanFlag("hello"));
    console.log('""      -> false:', toBooleanFlag(""));
    console.log("0       -> false:", toBooleanFlag(0));
    console.log("[]      -> true :", toBooleanFlag([]));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: parsePort ---");
  try {
    console.log('"8080", 3000   -> 8080:', parsePort("8080", 3000));
    console.log('"8080px", 3000 -> 3000:', parsePort("8080px", 3000));
    console.log('"", 3000       -> 3000:', parsePort("", 3000));
    console.log("undefined,3000 -> 3000:", parsePort(undefined, 3000));
    console.log('"0", 3000      -> 3000:', parsePort("0", 3000));
    console.log('"3.5", 3000    -> 3000:', parsePort("3.5", 3000));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
