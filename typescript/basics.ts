// Dan Rojero Developer Lab
// TypeScript Fundamentals

const developerName: string = "Dan Rojero";
const profession: string = "Web Developer";
const hourlyRate: number = 10;
const workingHours: number = 4;
const isAvailable: boolean = true;

// Typed function
function calculateIncome(hours: number, rate: number): number {
  return hours * rate;
}

// Display results
console.log("=== Developer Profile ===");
console.log("Name:", developerName);
console.log("Profession:", profession);
console.log("Hourly Rate: $" + hourlyRate);
console.log("Available:", isAvailable);

console.log("\n=== Income Calculator ===");

console.log("Daily Income: $" + calculateIncome(workingHours, hourlyRate));

console.log("Weekly Income: $" + calculateIncome(workingHours * 5, hourlyRate));

console.log("\nTypeScript exercise completed successfully!");
export {};
