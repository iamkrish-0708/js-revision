// ============================================================================
// L2 - Concept 02: Comparisons (=== vs ==, references, string vs number,
//                              chained comparison trap, Object.is)
// Run this file with: node "C:\JS 2.0\L2-operators\02-comparisons.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - Strict vs Reference):
// console.log(5 === "5");
// console.log(5 !== "5");
// console.log([] === []);
// console.log({ a: 1 } === { a: 1 });
//
// YOUR ANSWER: false . true . false . false
// FEEDBACK: [PASS] 1/1 - Exact.


// Q2 (Medium - String vs Number comparisons):
// console.log("10" > "2"); 
// console.log("10" > 2); // convert string to int than compare
// console.log("apple" < "banana");
// console.log("Z" < "a"); // lower case char has higher Unicode values more priority than higher case char
//
// YOUR ANSWER: true . true . true . true (js compare first char Unicode character codes of both string cases)
// FEEDBACK: [PARTIAL] 0.5/1 - `"10" > "2"` is `false` (you explained it right in Q6: `"1" > "2"` is `false`!). The other three are `true`.


// Q3 (Medium - null, undefined, NaN, Object.is):
// console.log(null == 0);
// console.log(null >= 0);
// console.log(NaN === NaN);
// console.log(Object.is(NaN, NaN));
//
// YOUR ANSWER: false . true . false . true
// FEEDBACK: [PASS] 1/1 - Exact.


// Q4 (Hard - Chained comparison trap):
// const age = 5;
// console.log(18 <= age <= 65);
//
// YOUR ANSWER: true
// FEEDBACK: [PASS] 1/1 - Exact (`18 <= 5` -> `false`, then `false <= 65` -> `0 <= 65` -> `true`).


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: Why is `{ a: 1 } === { a: 1 }` `false`, even though both objects have the
// exact same key and value?
//
// YOUR ANSWER: both are newly created objects and has different reference points . comparison in objects is of reference points hecne it gives false.
// FEEDBACK: [PASS] 1/1 - Spot on.


// Q6: Why does `"10" > "2"` evaluate to `false`, while `"10" > 2` evaluates to
// `true`?
//
// YOUR ANSWER: "10" > "2" this compare "1" > "2" which is false and "10" > 2 this compares 10 > 2 which is true
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `isInRange(num, min, max)` should return `true` ONLY when `num`
// is between `min` and `max` (inclusive). Right now `isInRange(5, 18, 65)`
// wrongly returns `true`! Fix it.
function isInRange(num, min, max) {
  // YOUR ANSWER: (fix the condition below)
  return (num >= min) && (num <= max);
}
// FEEDBACK: [PASS] 1/1 - Clean, all 4 pass.


// Q8 (Hard): `hasSameIds(a, b)` takes two arrays of numbers (e.g. `[1, 2]` and
// `[1, 2]`) and should return `true` if they have the same length and the same
// items in the same order. Right now `a === b` returns `false`. Fix it.
function hasSameIds(a, b) {
  // YOUR ANSWER: (fix the comparison below)
  if(a.length !== b.length){
    return false;
  }
  for(let i = 0 ; i < a.length ; i++){
    if(a[i] !== b[i]){
      return false;
    }
  }
  return true;
}
// FEEDBACK: [PASS] 1/1 - Clean length + element-by-element check, all 4 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `comparePrices(a, b)`:
// - Convert both `a` and `b` with `Number(...)`.
// - If either is not a finite number (`!Number.isFinite(...)`), return `"invalid"`.
// - Return `"higher"` if `a > b`, `"lower"` if `a < b`, or `"equal"` if `a === b`.
function comparePrices(a, b) {
  // YOUR ANSWER:
  a = Number(a);
  b = Number(b);
  if(!Number.isFinite(a) || !Number.isFinite(b)){
    return "invalid";
  }
  if( a > b ){
    return "higher";
  }
  if( a < b){
    return "lower";
  }
  if( a === b ){
    return "equal";
  }
}
// FEEDBACK: [PASS] 1/1 - Clean, all 4 pass.


// Q10 (Hard):
// Write `isSameUser(userA, userB)`:
// - Both inputs may be objects like `{ id: 1, name: "Krish" }`, or `null` / `undefined`.
// - Return `true` ONLY if both are non-null objects AND have the exact same
//   `id` (using `===`) AND the exact same `name` (using `===`).
// - Otherwise return `false`.
function isSameUser(userA, userB) {
  // YOUR ANSWER:
  if(null == userA || null == userB){
    return false;
  }
  if(userA.id !== userB.id || userA.name !== userB.name){
    return false;
  }
  return true;
}
// FEEDBACK: [PASS] 1/1 - Clean, all 4 pass. (Tip: adding `typeof userA !== "object" || typeof userB !== "object"` also guards against primitives.)


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: isInRange ---");
  try {
    console.log("25 in [18, 65] -> true :", isInRange(25, 18, 65));
    console.log("18 in [18, 65] -> true :", isInRange(18, 18, 65));
    console.log("5  in [18, 65] -> false:", isInRange(5, 18, 65));
    console.log("70 in [18, 65] -> false:", isInRange(70, 18, 65));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: hasSameIds ---");
  try {
    console.log("[1, 2] vs [1, 2]    -> true :", hasSameIds([1, 2], [1, 2]));
    console.log("[1, 2] vs [1, 3]    -> false:", hasSameIds([1, 2], [1, 3]));
    console.log("[1, 2] vs [1, 2, 3] -> false:", hasSameIds([1, 2], [1, 2, 3]));
    console.log("[]     vs []        -> true :", hasSameIds([], []));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: comparePrices ---");
  try {
    console.log('"100", "20"  -> higher :', comparePrices("100", "20"));
    console.log('"9", "10"    -> lower  :', comparePrices("9", "10"));
    console.log('50, "50"     -> equal  :', comparePrices(50, "50"));
    console.log('"abc", 10    -> invalid:', comparePrices("abc", 10));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: isSameUser ---");
  try {
    console.log("same user   -> true :", isSameUser({ id: 1, name: "Krish" }, { id: 1, name: "Krish" }));
    console.log("diff id     -> false:", isSameUser({ id: 1, name: "Krish" }, { id: 2, name: "Krish" }));
    console.log("null vs obj -> false:", isSameUser(null, { id: 1, name: "Krish" }));
    console.log("both null   -> false:", isSameUser(null, null));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
