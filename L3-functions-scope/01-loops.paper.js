// ============================================================================
// L3 - Concept 01: Loops (for, while, do..while, for..of, for..in, break/continue)
// Run this file with: node "C:\JS 2.0\L3-functions-scope\01-loops.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - break & continue):
// for (let i = 1; i <= 5; i++) {
//   if (i === 2) continue;
//   if (i === 4) break;
//   console.log(i);
// }
//
// YOUR ANSWER:1 . 3 
// FEEDBACK: [PASS] 1/1 - Exact.


// Q2 (Medium - do..while vs while):
// let x = 5;
// while (x < 5) {
//   console.log("while:", x);
// }
// do {
//   console.log("do:", x);
// } while (x < 5);
//
// YOUR ANSWER:do:5 
// FEEDBACK: [PASS] 1/1 - Exact. `do...while` always runs at least once.


// Q3 (Medium - for..of vs for..in on an array):
// const colors = ["red", "green"];
// for (const item of colors) {
//   console.log("of:", item);
// }
// for (const key in colors) {
//   console.log("in:", key, typeof key);
// }
//
// YOUR ANSWER: of:red . of:green . in:0 string . in:1 string
// FEEDBACK: [PASS] 1/1 - Exact.


// Q4 (Hard - for..in on an object + continue):
// const scores = { a: 10, b: 0, c: 20 };
// let sum = 0;
// for (const k in scores) {
//   if (scores[k] === 0) continue;
//   sum += scores[k];
// }
// console.log(sum);
//
// YOUR ANSWER: 30
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: What is the difference between `for...of` and `for...in`, and why should
// you avoid `for...in` when looping over an array?
//
// YOUR ANSWER: for...of is used to loop over arrays , strings ,etc and for...in is used to loop over objects. we avoid using for...in to loop over array because it gets complicated because the loop uses index of element as key and if wants to access element we have to use array[key].
// FEEDBACK: [PASS] 1/1 - Spot on! (Also `for...in` gives string keys `"0"`, `"1"` and can pick up extra non-index properties.)


// Q6: What is the difference between `break` and `continue` inside a loop?
//
// YOUR ANSWER: break is used when we have exit the loop instantly at the current iteration and continue is used when we have to skip the current iteration
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `sumPrices(prices)` should return the sum of all numbers in
// `prices`. Right now it returns `NaN` because of an off-by-one loop bug. Fix it.
function sumPrices(prices) {
  let total = 0;
  // YOUR ANSWER: (fix the loop condition below)
  for (let i = 0; i < prices.length; i++) {
    total += prices[i];
  }
  return total;
}
// FEEDBACK: [PASS] 1/1 - Fixed `i < prices.length`, all pass.


// Q8 (Hard): `doubleItems(nums)` should return a new array with each number
// doubled (e.g. `[1, 2, 3]` -> `[2, 4, 6]`). Right now it uses `for...in` and
// pushes `"00"`, `"11"`, `"22"` (doubled string indices!). Fix it.
function doubleItems(nums) {
  const result = [];
  // YOUR ANSWER: (fix the loop below)
  for (const n of nums) {
    result.push(n + n);
  }
  return result;
}
// FEEDBACK: [PASS] 1/1 - Clean `for...of`, all pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `findFirstNegative(nums)` using a loop + `break` (or early `return`):
// - Loop through `nums` (an array of numbers).
// - Return the first number `< 0`.
// - If no negative number exists, return `null`.
function findFirstNegative(nums) {
  // YOUR ANSWER:
  let ans = NaN;
  for(let n of nums){
    if(n < 0){
      ans = n;
      break;
    }
  }
  return ans;
}
// FEEDBACK: [PARTIAL] 0.5/1 - Logic is right, but initialized `ans = NaN` instead of `null`, so missing cases returned `NaN` instead of `null`.


// Q10 (Hard):
// Write `sumPositiveUntilZero(nums)`:
// - Loop through `nums` (an array of numbers).
// - If you hit `0`, **stop the loop immediately** (`break`) and do not add
//   anything after `0`.
// - If you hit a negative number, **skip it** (`continue`) without stopping.
// - Return the sum of the positive numbers seen before `0`.
function sumPositiveUntilZero(nums) {
  // YOUR ANSWER:
  let sum = 0;
  for(let n of nums){
    if(n == 0){
      break;
    }
    if(n < 0){
      continue;
    }
    sum += n;
  }
  return sum;
}
// FEEDBACK: [PASS] 1/1 - Clean, all 3 pass! (Minor tip: prefer `n === 0` over `n == 0`.)


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: sumPrices ---");
  try {
    console.log("[10, 20, 30] -> 60:", sumPrices([10, 20, 30]));
    console.log("[]           -> 0 :", sumPrices([]));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: doubleItems ---");
  try {
    console.log("[1, 2, 3] -> [2, 4, 6]:", doubleItems([1, 2, 3]));
    console.log("[]        -> []       :", doubleItems([]));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: findFirstNegative ---");
  try {
    console.log("[3, 0, -4, -9] -> -4  :", findFirstNegative([3, 0, -4, -9]));
    console.log("[1, 2, 3]      -> null:", findFirstNegative([1, 2, 3]));
    console.log("[]             -> null:", findFirstNegative([]));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: sumPositiveUntilZero ---");
  try {
    console.log("[5, -2, 10, 0, 100] -> 15:", sumPositiveUntilZero([5, -2, 10, 0, 100]));
    console.log("[-1, -5, 4]         -> 4 :", sumPositiveUntilZero([-1, -5, 4]));
    console.log("[0, 10, 20]         -> 0 :", sumPositiveUntilZero([0, 10, 20]));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
