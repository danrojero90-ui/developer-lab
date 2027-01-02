// Sample client project
const projectBudget = 500;
const minimumBudget = 200;
const isAvailable = true;

// Budget evaluation
console.log("=== Project Evaluation ===");

if (projectBudget >= 500) {
  console.log("High-value project");
} else if (projectBudget >= minimumBudget) {
  console.log("Acceptable project");
} else {
  console.log("Budget is too low");
}

// Availability check
console.log("\n=== Availability Check ===");

if (isAvailable) {
  console.log("Available for new projects");
} else {
  console.log("Currently unavailable");
}

// Final decision
console.log("\n=== Final Decision ===");

if (projectBudget >= minimumBudget && isAvailable) {
  console.log("Project accepted");
} else {
  console.log("Project declined");
}
