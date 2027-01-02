// Import calculator functions
import {
  calculateIncome,
  calculateWeeklyIncome,
  calculateProjectCost,
  calculateDiscount,
} from "./calculator.mjs";

// Import developer information
import developer, { services } from "./developer.mjs";

console.log("=== Developer Information ===");

console.log("Name:", developer.name);
console.log("Profession:", developer.profession);
console.log("Website:", developer.website);

console.log("\n=== Available Services ===");

services.forEach((service, index) => {
  console.log(`${index + 1}. ${service}`);
});

console.log("\n=== Income Calculator ===");

console.log("Daily Income: $" + calculateIncome(4, 10));

console.log("Weekly Income: $" + calculateWeeklyIncome(4, 10, 5));

console.log("\n=== Project Calculator ===");

const projectCost = calculateProjectCost(40, 10);

console.log("Original Price: $" + projectCost);

console.log("Discounted Price: $" + calculateDiscount(projectCost, 10));

console.log("\nModule integration completed successfully!");
