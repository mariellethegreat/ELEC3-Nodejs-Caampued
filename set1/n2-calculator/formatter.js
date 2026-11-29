// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: November 29, 2026

const symbols = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

function formatResult(operation, numbers, result) {
  if (operation === "average") {
    return "average of " + numbers.join(", ") + " = " + result;
  }
  return numbers[0] + " " + symbols[operation] + " " + numbers[1] + " = " + result;
}

module.exports = { formatResult };