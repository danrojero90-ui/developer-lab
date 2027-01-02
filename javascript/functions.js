// Basic function
function welcome() {
  console.log("Welcome to Dan Rojero Developer Lab!");
}

welcome();

// Function with a parameter
function greetClient(clientName) {
  console.log("Hello, " + clientName + "!");
}

greetClient("Client A");
greetClient("Client B");

// Function with a return value
function calculateIncome(hourlyRate, workingHours) {
  return hourlyRate * workingHours;
}

console.log("\n=== Income Calculator ===");

console.log("Daily Income: $" + calculateIncome(10, 4));
console.log("Weekly Income: $" + calculateIncome(10, 20));

// Arrow function
const calculateProjectCost = (hours, rate) => {
  return hours * rate;
};

console.log("\n=== Project Cost Calculator ===");

console.log("Website Development: $" + calculateProjectCost(40, 10));
console.log("SEO Optimization: $" + calculateProjectCost(15, 10));

// Function with a default parameter
function calculateMaintenance(months, monthlyRate = 50) {
  return months * monthlyRate;
}

console.log("\n=== Maintenance Calculator ===");

console.log("3 Months: $" + calculateMaintenance(3));
console.log("12 Months: $" + calculateMaintenance(12));
