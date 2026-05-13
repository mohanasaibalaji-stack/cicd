// test.js - Simple test file for CI/CD pipeline

const { add, subtract, multiply, greet } = require("./index");

let passed = 0;
let failed = 0;

function assert(testName, actual, expected) {
  if (actual === expected) {
    console.log(`  ✓ PASS: ${testName}`);
    passed++;
  } else {
    console.log(`  ✗ FAIL: ${testName} — expected "${expected}", got "${actual}"`);
    failed++;
  }
}

console.log("\n========================================");
console.log("  Running Tests...");
console.log("========================================\n");

// Test add()
console.log("▸ add() function:");
assert("add(2, 3) should return 5", add(2, 3), 5);
assert("add(-1, 1) should return 0", add(-1, 1), 0);
assert("add(0, 0) should return 0", add(0, 0), 0);

// Test subtract()
console.log("\n▸ subtract() function:");
assert("subtract(10, 4) should return 6", subtract(10, 4), 6);
assert("subtract(0, 5) should return -5", subtract(0, 5), -5);

// Test multiply()
console.log("\n▸ multiply() function:");
assert("multiply(5, 6) should return 30", multiply(5, 6), 30);
assert("multiply(0, 100) should return 0", multiply(0, 100), 0);
assert("multiply(-2, 3) should return -6", multiply(-2, 3), -6);

// Test greet()
console.log("\n▸ greet() function:");
assert(
  'greet("World") should return greeting string',
  greet("World"),
  "Hello, World! Welcome to CI/CD Pipeline Demo."
);

// Summary
console.log("\n========================================");
console.log(`  Results: ${passed} passed, ${failed} failed`);
console.log("========================================\n");

// Exit with error code if any test failed
if (failed > 0) {
  process.exit(1);
}
