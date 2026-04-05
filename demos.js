// =============================================
// Part A: Asynchronous JavaScript Demonstrations
// =============================================

console.log("--- Part A: Async JS Demos ---");

// 1. setTimeout demonstration
console.log("1. Before setTimeout");
setTimeout(() => {
  console.log("1. Inside setTimeout (runs after 1 second)");
}, 1000);
console.log("1. After setTimeout (runs before the timeout)");

// 2. Synchronous vs Asynchronous
console.log("\n2. Synchronous vs Asynchronous:");
console.log("   Sync line 1");
setTimeout(() => console.log("   Async (setTimeout) - runs later"), 0);
console.log("   Sync line 2 (runs before async even with 0ms delay)");

// 3. Basic Promise example
console.log("\n3. Promise example:");
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Promise resolved!");
  } else {
    reject("Promise rejected!");
  }
});

myPromise
  .then(result => console.log("   " + result))
  .catch(error => console.log("   " + error));

// 4. async/await with try/catch
console.log("\n4. async/await example:");
async function runAsyncDemo() {
  const waitFor = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  try {
    console.log("   Waiting 500ms...");
    await waitFor(500);
    console.log("   Done waiting! async/await works.");
  } catch (err) {
    console.log("   Error:", err);
  }
}
runAsyncDemo();

// 5. Execution order
console.log("\n5. Execution order check:");
console.log("   Line A (sync)");
setTimeout(() => console.log("   Line C (async - setTimeout)"), 100);
console.log("   Line B (sync)");


// =============================================
// Part B: Fetch API Introduction
// =============================================

console.log("\n--- Part B: Fetch API Demos ---");

// 1. fetch with .then() and .catch()
console.log("1. fetch() with .then()/.catch():");
fetch("https://dummyjson.com/quotes/1")
  .then(response => {
    console.log("   Response received, converting to JSON...");
    return response.json();
  })
  .then(data => {
    console.log("   Quote (then/catch):", data.quote);
  })
  .catch(error => {
    console.log("   Fetch error:", error);
  });

// 2. fetch with async/await
console.log("2. fetch() with async/await:");
async function fetchWithAwait() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/2");
    const data = await response.json();
    console.log("   Quote (async/await):", data.quote);
    console.log("   Author:", data.author);
  } catch (error) {
    console.log("   Fetch error:", error);
  }
}
fetchWithAwait();