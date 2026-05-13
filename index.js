// index.js - Main application file

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function greet(name) {
  return `Hello, ${name}! Welcome to CI/CD Pipeline Demo.`;
}

// Export functions for testing
module.exports = { add, subtract, multiply, greet };

// Run if executed directly
if (require.main === module) {
  console.log(greet("World"));
  console.log(`2 + 3 = ${add(2, 3)}`);
  console.log(`10 - 4 = ${subtract(10, 4)}`);
  console.log(`5 * 6 = ${multiply(5, 6)}`);
}
