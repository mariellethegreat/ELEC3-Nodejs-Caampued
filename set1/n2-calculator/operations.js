// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero.");
  }
  return a / b;
}

function average(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total / numbers.length;
}

module.exports = { add, subtract, multiply, divide, average };