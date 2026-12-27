// ============================================================================
// L1 - Concept 01 (RETRY): Variables (block scope, TDZ, const mutation)
// Run this file with: node "C:\JS 2.0\L1-basics\01-variables.retry.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT
// ----------------------------------------------------------------------------

// Q1:
// var env = "staging";
// let retries = 1;
//
// if (true) {
//   var env = "production";
//   let retries = 3;
//   console.log("block:", env, retries);
// }
//
// console.log("outer:", env, retries);
//
// YOUR ANSWER: block:production3 \n outer:production1
// FEEDBACK: [PASS] 1/1 - Scoping is 100% right! (Note: `console.log` separates args with spaces: `block: production 3`.)

// Q2:
// console.log(x);
// var x = 10;
//
// console.log(y);
// let y = 20;
//
// YOUR ANSWER: undefined \n reference error
// FEEDBACK: [PASS] 1/1 - Exact. `var` hoists as `undefined`; `let` is in the TDZ and throws `ReferenceError`.


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS (with 1-line example)
// ----------------------------------------------------------------------------

// Q3: What does `const` lock down, and why can we still change properties of a
// `const` object? Give a 1-line example.
//
// YOUR ANSWER: const lock down variable reference for object and data for primitve . hence object can be changed but primitive data type cannot. ex - const user = "k" \n user = "x" . this throw error ex - const user = {name : "k"} \n user.name = "j" this changes with no error.
// FEEDBACK: [PASS] 1/1 - Clear explanation and solid examples. (Technically `const` locks the binding/reference for both; primitives just can't be mutated internally.)


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG
// ----------------------------------------------------------------------------

// Q4: Each button handler in `handlers` should return its own number (0, 1, 2).
// Right now all of them return 3. Fix the loop without removing the function.
function createHandlers() {
  const handlers = [];
  // YOUR ANSWER: used let to avoid var function scoped nature which led i being 3 in each case
// FEEDBACK: [PASS] 1/1 - Passed `[0, 1, 2]`.
  for (let i = 0; i < 3; i++) {
    handlers.push(function () {
      return i;
    });
  }
  return handlers;
}


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE
// ----------------------------------------------------------------------------

// Q5:
// Inside `addUniqueItem(cart, item)`:
// - `cart` is an array of strings (e.g. ["react", "node"]).
// - Do NOT reassign `cart`. Mutate it in place if needed.
// - Declare a `status` variable that will hold `"added"` or `"duplicate"`.
// - If `cart` does NOT already include `item`, push `item` into `cart` and
//   set `status` to `"added"`.
// - Otherwise, set `status` to `"duplicate"`.
// - Return `{ cart, status }`.
function addUniqueItem(cart, item) {
  if(!cart.includes(item)){
    cart.push(item);
    status = "added";
  }else{
    status = "duplicate";
  }
  return {cart,status};
}
// FEEDBACK: [PARTIAL] 0.5/1 - Output is right, BUT you forgot `let status;` before the `if`. Without `let`, `status = ...` creates an implicit global variable (and crashes with `ReferenceError` in React/ES modules).


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q4: createHandlers ---");
  try {
    const handlers = createHandlers();
    console.log("expected [0, 1, 2], got:", [
      handlers[0](),
      handlers[1](),
      handlers[2](),
    ]);
  } catch (err) {
    console.log("Q4 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q5: addUniqueItem ---");
  try {
    const myCart = ["react"];
    console.log("add 'node'  (expect added):", addUniqueItem(myCart, "node"));
    console.log("add 'react' (expect duplicate):", addUniqueItem(myCart, "react"));
  } catch (err) {
    console.log("Q5 Error:", err.name + ":", err.message);
  }
}

runTests();
