// ============================================================================
// L1 - Concept 02: Data Types (primitives, typeof quirks, null vs undefined,
//                              Array.isArray, NaN, value vs reference)
// Run this file with: node "C:\JS 2.0\L1-basics\02-data-types.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy):
// console.log(typeof "hello");
// console.log(typeof 42);
// console.log(typeof true);
// console.log(typeof undefined);
//
// YOUR ANSWER: string . number . bool . undefined
// FEEDBACK: [PASS] 1/1 - Note: `typeof true` returns `"boolean"` (full word, not `"bool"`).


// Q2 (Medium):
// console.log(typeof null);
// console.log(typeof [1, 2, 3]);
// console.log(typeof function () {});
// console.log(typeof NaN);
//
// YOUR ANSWER: object(legacy bug) . object . function . number
// FEEDBACK: [PASS] 1/1 - Exact.


// Q3 (Medium):
// let a = 10;
// let b = a;
// b = 20;
//
// const user1 = { name: "Krish" };
// const user2 = user1;
// user2.name = "Dev";
//
// console.log(a, b);
// console.log(user1.name, user2.name);
//
// YOUR ANSWER:  10 . 20 . Dev . Dev
// FEEDBACK: [PASS] 1/1 - Exact. Primitives copy by value; objects copy by reference.


// Q4 (Hard):
// const badMath = "abc" / 2;
// console.log(badMath);
// console.log(badMath === NaN);
// console.log(Number.isNaN(badMath));
//
// YOUR ANSWER: NaN . false . idk
// FEEDBACK: [PARTIAL] 0.5/1 - `Number.isNaN(badMath)` returns `true` (and you used it right in Q8!).


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: What is the difference between `undefined` and `null` in JavaScript?
//
// YOUR ANSWER: NaN is for failed math operation , undefined is for un declared variable use and null is used to rep empty instead of undefined  
// FEEDBACK: [PARTIAL] 0.5/1 - `null` is intentional empty, yes. `undefined` is for a *declared* variable with no value yet (or missing property/arg); an *undeclared* variable throws `ReferenceError`.


// Q6: Why does `typeof []` return `"object"`, and what is the right way to
// check if a variable `x` is an array?
//
// YOUR ANSWER: Array.isArray() is best way to check for array . `typeof []` return `"object"` because array is object under the hood in js there is no separate array data type in js.
// FEEDBACK: [PASS] 1/1 - Spot on.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `isRealObject(val)` should return `true` ONLY for plain objects
// (not `null`, not arrays, not primitives). Right now it returns `true` for
// `null` and `[]` too. Fix it.
function isRealObject(val) {
  // YOUR ANSWER: (fix the condition below)
  if(val !== null && !Array.isArray(val)){
    return true;
  }
  return false;
}
// FEEDBACK: [MISS] 0/1 - You dropped `typeof val === "object"`, so `'hello'` returned `true`! Needs: `typeof val === "object" && val !== null && !Array.isArray(val)`.


// Q8 (Hard): `safeDivide(a, b)` should return `a / b`, OR return `0` if the
// result is `NaN` (e.g. `0 / 0` or `"abc" / 2`). Right now `result === NaN`
// never works. Fix it.
function safeDivide(a, b) {
  const result = a / b;
  // YOUR ANSWER: (fix the NaN check below)
  if (Number.isNaN(result)) {
    return 0;
  }
  return result;
}
// FEEDBACK: [PASS] 1/1 - Clean fix, all 3 cases pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `describeValue(val)` that returns:
// - `"null"` if `val` is `null`
// - `"array"` if `val` is an array
// - otherwise `typeof val` (e.g. `"string"`, `"number"`, `"object"`, etc.)
function describeValue(val) {
  // YOUR ANSWER:
  if(Array.isArray(val)){
    return "array";
  }
  else if(val === null){
    return "null";
  }
  return (typeof val);
}
// FEEDBACK: [PASS] 1/1 - Clean and all 4 cases pass.


// Q10 (Hard):
// In React/Node, mutating a shared object breaks state updates.
// Write `cloneAndUpdateRole(user, newRole)`:
// - `user` is `{ name: "Krish", role: "student" }`.
// - Return a NEW object with the same `name` and updated `role: newRole`,
//   WITHOUT changing the original `user` object.
//   (Hint-free reminder: you can build `{ name: user.name, role: newRole }`.)
function cloneAndUpdateRole(user, newRole) {
  // YOUR ANSWER:
  return {name : user.name , role : newRole};
}
// FEEDBACK: [PASS] 1/1 - Returns a new object without mutating `original`.


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: isRealObject ---");
  try {
    console.log("{ a: 1 } -> true :", isRealObject({ a: 1 }));
    console.log("null     -> false:", isRealObject(null));
    console.log("[1, 2]   -> false:", isRealObject([1, 2]));
    console.log("'hello'  -> false:", isRealObject("hello"));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: safeDivide ---");
  try {
    console.log("10 / 2    -> 5:", safeDivide(10, 2));
    console.log("0 / 0     -> 0:", safeDivide(0, 0));
    console.log("'abc' / 2 -> 0:", safeDivide("abc", 2));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: describeValue ---");
  try {
    console.log("null    -> 'null'  :", describeValue(null));
    console.log("[1]     -> 'array' :", describeValue([1]));
    console.log("42      -> 'number':", describeValue(42));
    console.log("{ a:1 } -> 'object':", describeValue({ a: 1 }));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: cloneAndUpdateRole ---");
  try {
    const original = { name: "Krish", role: "student" };
    const updated = cloneAndUpdateRole(original, "developer");
    console.log("updated  (expect developer):", updated);
    console.log("original (expect student)  :", original);
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
