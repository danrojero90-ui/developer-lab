// Sample business information
const hourlyRate = 10;
const workingHours = 4;
const dailyExpenses = 5;
const workingDays = 5;

// Arithmetic operators
const dailyIncome = hourlyRate * workingHours;
const weeklyIncome = dailyIncome * workingDays;
const dailyProfit = dailyIncome - dailyExpenses;

console.log("=== Arithmetic Operators ===");
console.log("Daily Income: $" + dailyIncome);
console.log("Weekly Income: $" + weeklyIncome);
console.log("Daily Profit: $" + dailyProfit);

// Comparison operators
console.log("\n=== Comparison Operators ===");
console.log("Rate above $5:", hourlyRate > 5);
console.log("Rate below $20:", hourlyRate < 20);
console.log("Exactly 4 hours:", workingHours === 4);
console.log("Not 8 hours:", workingHours !== 8);

// Logical operators
const isAvailable = true;
const hasInternet = true;

console.log("\n=== Logical Operators ===");
console.log("Ready to work:", isAvailable && hasInternet);
console.log("At least one condition:", isAvailable || hasInternet);
console.log("Unavailable:", !isAvailable);
