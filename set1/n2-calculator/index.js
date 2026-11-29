// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

const os = require("os"); // built-in module
const operations = require("./operations");
const { formatResult } = require("./formatter");

console.log("Modular Calculator (running on " + os.platform() + ")");

// process.argv: [0] = node, [1] = index.js, [2] = operation, [3...] = numbers
const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);

if (!operation) {
  console.log("Usage: node index.js <add|subtract|multiply|divide|average> <numbers>");
  console.log("Example: node index.js add 12 8");
  process.exit(1);
}

const validOperations = ["add", "subtract", "multiply", "divide", "average"];
if (!validOperations.includes(operation)) {
  console.log("Error: Unknown operation '" + operation + "'. Use add, subtract, multiply, divide, or average.");
  process.exit(1);
}

if (numbers.length === 0 || numbers.some(isNaN)) {
  console.log("Error: Please provide valid numbers.");
  process.exit(1);
}

if (operation !== "average" && numbers.length !== 2) {
  console.log("Error: '" + operation + "' needs exactly two numbers.");
  process.exit(1);
}

try {
  let result;
  if (operation === "average") {
    result = operations.average(numbers);
  } else {
    result = operations[operation](numbers[0], numbers[1]);
  }
  console.log(formatResult(operation, numbers, result));
} catch (error) {
  console.log("Error: " + error.message);
}