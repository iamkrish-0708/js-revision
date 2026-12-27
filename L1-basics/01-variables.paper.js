// ============================================================================
// L1 - Concept 01: Variables (let, const, var, scope, TDZ, mutability)
// Run this file with: node "C:\JS 2.0\L1-basics\01-variables.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Read each snippet carefully. Write what it logs (or the error name) under
// `// YOUR ANSWER:`. Do not uncomment the snippets.
// ----------------------------------------------------------------------------

// Q1 (Easy):
// let score = 10;
// score = 25;
// const bonus = 5;
// console.log(score + bonus);
//
// YOUR ANSWER: 30 
// FEEDBACK: [PASS] 1/1 - Correct.


// Q2 (Medium):
// const user = { name: "Krish", role: "student" };
// user.role = "developer";
// console.log(user.role);
//
// const tags = ["js"];
// tags.push("node");
// console.log(tags.length);
//
// YOUR ANSWER: developer \n 2
// FEEDBACK: [PASS] 1/1 - Correct. Mutating properties/elements of a `const` object or array is allowed.


// Q3 (Medium):
// var mode = "dev";
// let port = 3000;
//
// if (true) {
//   var mode = "prod";
//   let port = 8080;
//   console.log("inside:", mode, port);
// }
//
// console.log("outside:", mode, port);
//
// YOUR ANSWER: inside:prod8080 \n inside:dev3000
// FEEDBACK: [MISS] 0/1 - `var mode = "prod"` inside `if` overwrites the outer `var mode` (var ignores `{}` blocks!). Output is:
//   inside: prod 8080
//   outside: prod 3000


// Q4 (Hard):
// console.log(a);
// var a = 1;
//
// console.log(b);
// let b = 2;
//
// YOUR ANSWER: undefined \n undefined
// FEEDBACK: [PARTIAL] 0.5/1 - `a` is `undefined` (var hoists + initializes to undefined), but `b` throws `ReferenceError` (let is in the Temporal Dead Zone before its declaration).


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: When should you use `const` vs `let`, and why do we avoid `var` in
// modern React and Node code?
//
// YOUR ANSWER: so const is used declare a variable when we want the data shouldnt be changed in future and let is used when data keeps changing with time for a particular variable . var is old keyword used for declaration of variable but it has block scoped issues which was overcome by let in modern js idk the exact thing behind it.
// FEEDBACK: [PASS] 1/1 - Good! Specifically, `var` is function-scoped (leaks out of `if`/`for` blocks), allows redeclaration, and hoists as `undefined`.


// Q6: What does `const` actually lock down — the variable binding or the value
// inside it? Give a 1-line example to prove it.
//
// YOUR ANSWER: const actually locks the address not data so when we try to change data of primitive data type declared using const it throws error but changes are allowed for non primitive data types
// FEEDBACK: [PARTIAL] 0.5/1 - Right idea (locks the variable binding/reference, not the object/array contents), but missing the 1-line example requested.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test check at the bottom.
// ----------------------------------------------------------------------------

// Q7 (Medium): This function should apply a discount when `isMember` is true
// and return the final price. Right now it throws an error.
function getFinalPrice(price, isMember) {
  // YOUR ANSWER: changed const to let because finalPrice could be changed at end 
  // FEEDBACK: [PASS] 1/1 - Fixed cleanly, all tests pass.
  let finalPrice = price;
  if (isMember) {
    finalPrice = price - 20;
  }
  return finalPrice;
}


// Q8 (Hard): This function creates 3 logger functions in an array, one for each
// index 0, 1, 2. Calling `loggers[0]()` should return 0, `loggers[1]()` -> 1,
// `loggers[2]()` -> 2. Right now all of them return 3. Fix it.
function buildIndexGetters() {
  const getters = [];
  // YOUR ANSWER: i tried but not sure about this one so need explaination for this
  // FEEDBACK: [MISS] 0/1 - `getters.push(i)` pushed numbers instead of functions, causing `TypeError: getters[0] is not a function`. Keep the function inside `getters.push(...)` and change `var i` to `let i` so each loop iteration gets its own block-scoped `i`.
  for (var i = 0; i < 3; i++) {
    getters.push(i);
  }
  return getters;
}


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Inside `createSession`:
// 1. Declare `appName` as `"JS-Revision"` using a keyword that prevents reassignment.
// 2. Declare `attempts` starting at `0` using a keyword that allows reassignment.
// 3. Increment `attempts` by 1.
// 4. Return an object `{ appName, attempts }`.
function createSession() {
  // YOUR ANSWER:
  const appName = "JS-Revision";
  let attempts = 0;
  attempts++;
  
  return { appName, attempts };
}
// FEEDBACK: [PASS] 1/1 - Clean and passes.


// Q10 (Hard):
// Inside `addUniqueItem(cart, item)`:
// - `cart` is an array of strings (e.g. ["react", "node"]).
// - Do NOT reassign `cart`. Mutate it in place if needed.
// - Declare a `status` variable that will hold `"added"` or `"duplicate"`.
// - If `cart` does NOT already include `item`, push `item` into `cart` and
//   set `status` to `"added"`.
// - Otherwise, set `status` to `"duplicate"`.
// - Return `{ cart, status }`.
function addUniqueItem(cart, item) {
  // YOUR ANSWER:
  
}
// FEEDBACK: [MISS] 0/1 - Left blank. Use `let status;`, check `!cart.includes(item)`, mutate with `cart.push(item)`, and return `{ cart, status }`.


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: getFinalPrice ---");
  try {
    console.log("member (100 -> 80):", getFinalPrice(100, true));
    console.log("guest  (100 -> 100):", getFinalPrice(100, false));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: buildIndexGetters ---");
  try {
    const getters = buildIndexGetters();
    console.log("expected [0, 1, 2], got:", [
      getters[0](),
      getters[1](),
      getters[2](),
    ]);
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: createSession ---");
  try {
    console.log("expected { appName: 'JS-Revision', attempts: 1 }, got:", createSession());
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: addUniqueItem ---");
  try {
    const myCart = ["react"];
    console.log("add 'node':", addUniqueItem(myCart, "node"));
    console.log("add 'react' again:", addUniqueItem(myCart, "react"));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
