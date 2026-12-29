// ============================================================================
// L2 - Concept 03: Conditionals (if/else order, guard clauses, ternary, switch)
// Run this file with: node "C:\JS 2.0\L2-operators\03-conditionals.paper.js"
// ============================================================================

// ----------------------------------------------------------------------------
// PART 1: PREDICT THE OUTPUT (Easy -> Hard)
// Write what each snippet logs under `// YOUR ANSWER:`. Do not uncomment.
// ----------------------------------------------------------------------------

// Q1 (Easy - if / else if order):
// const score = 92;
// if (score >= 50) {
//   console.log("Pass");
// } else if (score >= 90) {
//   console.log("A+");
// } else {
//   console.log("Fail");
// }
//
// YOUR ANSWER: Pass . 
// FEEDBACK: [PASS] 1/1 - Exact (`score >= 50` matches first, so `else if (score >= 90)` is never reached).


// Q2 (Medium - switch fall-through):
// const role = "editor";
// switch (role) {
//   case "admin":
//     console.log("all");
//   case "editor":
//     console.log("write");
//   case "viewer":
//     console.log("read");
//     break;
//   default:
//     console.log("none");
// }
//
// YOUR ANSWER: write . read
// FEEDBACK: [PASS] 1/1 - Exact (`"editor"` falls through into `"viewer"` and stops at `break`).


// Q3 (Medium - switch uses strict ===):
// const code = "200";
// switch (code) {
//   case 200:
//     console.log("OK number");
//     break;
//   case "200":
//     console.log("OK string");
//     break;
//   default:
//     console.log("Other");
// }
//
// YOUR ANSWER: OK string
// FEEDBACK: [PASS] 1/1 - Exact (`switch` uses strict `===`, so `"200"` matches `case "200"`).


// Q4 (Hard - Ternary + truthy/falsy):
// const count = 0;
// const label = count ? `${count} items` : "Empty";
// const exact = count === 0 ? "Zero" : count > 0 ? "Positive" : "Negative";
// console.log(label, "|", exact);
//
// YOUR ANSWER: Empty|Zero
// FEEDBACK: [PASS] 1/1 - Exact (`0` is falsy for `label`, `count === 0` is true for `exact`).


// ----------------------------------------------------------------------------
// PART 2: EXPLAIN IN YOUR OWN WORDS
// Keep each answer to 1-3 short sentences.
// ----------------------------------------------------------------------------

// Q5: What is a "guard clause" (early return), and why is it preferred over
// deeply nested `if / else` blocks?
//
// YOUR ANSWER: guard clause is like a bare minimum requirement to pass through it if it is not matched function exits instantly
// FEEDBACK: [PASS] 1/1 - Spot on. Returning early for invalid/edge cases keeps the happy path flat and readable.


// Q6: Why does `switch` need `break` after a `case`, and when is omitting
// `break` actually useful?
//
// YOUR ANSWER: we use break in each case of switch - case because if we dont use it the moment a matching case appear then right after following cases to that particular case will execute too . Wr use omitting break when we want multiple cases to execute for one matching case.
// FEEDBACK: [PASS] 1/1 - Exact.


// ----------------------------------------------------------------------------
// PART 3: FIX THE BUG (Medium -> Hard)
// Fix the code inside each function so it passes the test runner below.
// ----------------------------------------------------------------------------

// Q7 (Medium): `getShippingFee(total)` should return:
// - `0` if `total >= 100`
// - `5` if `total >= 50`
// - `10` otherwise
// Right now `getShippingFee(120)` returns `5` instead of `0`. Fix it.
function getShippingFee(total) {
  // YOUR ANSWER: (fix the order below)
  if (total >= 100) {
    return 0;
  } else if (total >= 50) {
    return 5;
  } else {
    return 10;
  }
}
// FEEDBACK: [PASS] 1/1 - Clean, all 3 pass.


// Q8 (Hard): `getHttpMessage(status)` should return:
// - `"OK"` for `200` or `201`
// - `"Not Found"` for `404`
// - `"Unknown"` for anything else
// Right now `200` falls through and returns `"Not Found"`! Fix it.
function getHttpMessage(status) {
  let msg = "Unknown";
  // YOUR ANSWER: (fix the switch below)
  switch (status) {
    case 200:
    case 201:
      msg = "OK";
      break;
    case 404:
      msg = "Not Found";
      break;
  }
  return msg;
}
// FEEDBACK: [PASS] 1/1 - Clean, all 4 pass.


// ----------------------------------------------------------------------------
// PART 4: WRITE CODE (Easy -> Hard)
// ----------------------------------------------------------------------------

// Q9 (Easy):
// Write `getDiscountLabel(isMember)` using a ternary operator (`? :`) that
// returns `"20% off"` when `isMember` is truthy, and `"0% off"` otherwise.
function getDiscountLabel(isMember) {
  // YOUR ANSWER:
  return (isMember) ? "20% off" : "0% off";
}
// FEEDBACK: [PASS] 1/1 - Clean, both pass.


// Q10 (Hard):
// Write `canPublishPost(user, post)` using **guard clauses** (early returns):
// - If `!user` or `!user.isLoggedIn`, return `"login_required"`.
// - If `user.isBanned`, return `"banned"`.
// - If `!post` or `typeof post.title !== "string"` or `post.title.trim() === ""`,
//   return `"invalid_title"`.
// - Otherwise return `"published"`.
function canPublishPost(user, post) {
  // YOUR ANSWER:
  if(!user || !user.isLoggedIn){
    return "login_required";
  }
  if(user.isBanned){
    return "banned";
  }
  if(!post || typeof post.title !== "string" || post.title.trim() === ""){
    return "invalid_title";
  }
  return "published";
}
// FEEDBACK: [PASS] 1/1 - Clean guard clauses, all 4 pass.


// ============================================================================
// TEST RUNNER (Do not edit below this line)
// ============================================================================
function runTests() {
  console.log("--- Q7: getShippingFee ---");
  try {
    console.log("120 -> 0 :", getShippingFee(120));
    console.log("60  -> 5 :", getShippingFee(60));
    console.log("20  -> 10:", getShippingFee(20));
  } catch (err) {
    console.log("Q7 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q8: getHttpMessage ---");
  try {
    console.log("200 -> OK       :", getHttpMessage(200));
    console.log("201 -> OK       :", getHttpMessage(201));
    console.log("404 -> Not Found:", getHttpMessage(404));
    console.log("500 -> Unknown  :", getHttpMessage(500));
  } catch (err) {
    console.log("Q8 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q9: getDiscountLabel ---");
  try {
    console.log("true  -> 20% off:", getDiscountLabel(true));
    console.log("false -> 0% off :", getDiscountLabel(false));
  } catch (err) {
    console.log("Q9 Error:", err.name + ":", err.message);
  }

  console.log("\n--- Q10: canPublishPost ---");
  try {
    console.log("null user   -> login_required:", canPublishPost(null, { title: "Hi" }));
    console.log("banned user -> banned        :", canPublishPost({ isLoggedIn: true, isBanned: true }, { title: "Hi" }));
    console.log("empty title -> invalid_title :", canPublishPost({ isLoggedIn: true, isBanned: false }, { title: "  " }));
    console.log("valid       -> published     :", canPublishPost({ isLoggedIn: true, isBanned: false }, { title: "JS" }));
  } catch (err) {
    console.log("Q10 Error:", err.name + ":", err.message);
  }
}

runTests();
