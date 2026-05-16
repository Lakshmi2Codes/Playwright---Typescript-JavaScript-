const browserVersion = "Chrome";

// Example 1: Using var - demonstrates function scope
function getBrowserVersion() {
  if (browserVersion === "Chrome") {
    var browserVersion = "Chrome version 120";  // ← var inside block
    console.log("Inside if block (var):", browserVersion);
  }
    console.log("Outside if block (var):", browserVersion);
   // ⚠️ Shows local var value
}

console.log("=== Example 1: Using var ===");
getBrowserVersion();

// Example 2: Using let - demonstrates block scope
function getBrowserVersionLet() {
  if (browserVersion === "Chrome") {
    let browserVersion = "Chrome version 120";  // ← let inside block
    console.log("Inside if block (let):", browserVersion);
  }
  console.log("Outside if block (let):", browserVersion); // ✅ Shows global const value
}

console.log("\n=== Example 2: Using let ===");
getBrowserVersionLet();
