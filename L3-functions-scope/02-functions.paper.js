// ============================================================================
// L3 - Concept 02: Functions (declarations, expressions, arrows, defaults,
//                              rest params, callbacks)
// Run this file with: node "C:\JS 2.0\L3-functions-scope\02-functions.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - Default parameters):
// function greet(name = "Guest") {
//   return "Hi, " + name;
// }
// console.log(greet("Krish"));
// console.log(greet(undefined));
// console.log(greet(null));
//
// YOUR ANSWER:Hi, Krish . Hi, Guest. Hi, null
// FEEDBACK: [PASS] 1/1 - Exact! Default params trigger ONLY on `undefined`, not `null`.


// Q2 (Medium - Arrow function return trap):
// const makeUserBad = (name) => { name: name };
// const makeUserGood = (name) => ({ name: name });
// console.log(makeUserBad("Krish"));
// console.log(makeUserGood("Krish"));
//
// YOUR ANSWER: undefined . { name: 'Krish' }
// FEEDBACK: [PASS] 1/1 - Exact.


// Q3 (Medium - Rest parameters):
// function sumAll(first, ...rest) {
//   return first + rest.length;
// }
// console.log(sumAll(10));
// console.log(sumAll(10, 20, 30, 40));
//
// YOUR ANSWER: 10 . 13
// FEEDBACK: [PASS] 1/1 - Exact.


// Q4 (Hard - Functions as values / callbacks):
// function transform(value, fn) {
//   return fn(fn(value));
// }
// const double = (n) => n * 2;
// console.log(transform(3, double));
// FEEDBACK: [PARTIAL] 0.5/1 - Your example (`transform(3, double)`) IS a callback, but the definition ("calling itself") describes *recursion*. A **callback** is a function passed as an argument into another function to be called by it.
//
// YOUR ANSWER:12
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: Why does `const makeObj = () => { a: 1 }` return `undefined`, and how do
// you fix it in an arrow function with an implicit return?
//
// YOUR ANSWER: const makeObj = () => { a: 1 } this does not have a return statement hence it returns undefined and if we want the object to be return we should use this const makeObj = () => ({ a: 1 })
// FEEDBACK: [PASS] 1/1 - Right! (`{ ... }` is parsed as a block, not an object literal, unless wrapped in `(...)`.)


// Q6: What is a callback function? Give a 1-line example of passing one.
//
// YOUR ANSWER: callback function is a function calling it self again inside function itself.
// example is below -
// function transform(value, fn) {
//   return fn(fn(value));
// }
// const double = (n) => n * 2;
// console.log(transform(3, double));
// FEEDBACK: [PARTIAL] 0.5/1 - Your example (`transform(3, double)`) IS a callback, but the definition ("calling itself") describes *recursion*. A **callback** is a function passed as an argument into another function to be called by it.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `createTag(label)` should return `{ label: label }` using an
// arrow function. Right now it returns `undefined`. Fix it.
const createTag = (label) => ({ label: label });
// YOUR ANSWER: (fix the arrow function above)
// FEEDBACK: [PASS] 1/1 - Clean fix, passes.


// Q8 (Hard): `formatPrice(amount, currency)` should default `currency` to `"INR"`
// when `currency` is omitted (`undefined`), and return `"INR 100"`.
// Right now `formatPrice(100)` returns `"undefined 100"`, AND `formatPrice(0)`
// is broken if someone uses `amount || 10`. Fix it using a default parameter.
function formatPrice(amount = 0, currency = "INR") {
  // YOUR ANSWER: (fix the signature / body below)
  return currency + " " + amount;
}
// FEEDBACK: [PASS] 1/1 - Clean default params, all 3 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `average(...nums)` using rest parameters:
// - If `nums.length === 0`, return `0`.
// - Otherwise return the average (sum divided by `nums.length`).
function average(...nums) {
  // YOUR ANSWER:
  if(nums.length === 0){
    return 0;
  }
  let sum = 0;
  for(let n of nums){
    sum += n;
  }
  return (sum/nums.length);
}
// FEEDBACK: [PASS] 1/1 - Clean, both pass.


// Q10 (Hard):
// Write `countMatching(items, predicate)`:
// - `items` is an array, `predicate` is a callback function that takes one
//   item and returns `true` or `false`.
// - Loop through `items`, call `predicate(item)` on each, and return how many
//   items returned `true`.
function countMatching(items, predicate) {
  // YOUR ANSWER:
  let trueCount = 0;
  for(let i of items){
    if(predicate(i)){
      trueCount++;
    }
  }
  return trueCount;
}
// FEEDBACK: [PASS] 1/1 - Clean, all 3 pass.


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: createTag ---");
  try {
    console.log('"js" -> { label: "js" }:', createTag("js"));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: formatPrice ---");
  try {
    console.log('100        -> "INR 100":', formatPrice(100));
    console.log('50, "USD"  -> "USD 50" :', formatPrice(50, "USD"));
    console.log('10, ""     -> " 10"    :', JSON.stringify(formatPrice(10, "")));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: average ---");
  try {
    console.log("(10, 20, 30) -> 20:", average(10, 20, 30));
    console.log("()           -> 0 :", average());
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: countMatching ---");
  try {
    console.log("evens in [1,2,3,4,5] -> 2:", countMatching([1, 2, 3, 4, 5], (n) => n % 2 === 0));
    console.log("len>2 in ['a','hi','hey'] -> 1:", countMatching(["a", "hi", "hey"], (s) => s.length > 2));
    console.log("empty [] -> 0:", countMatching([], () => true));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
