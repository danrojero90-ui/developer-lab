// Create an array
const services = ["WordPress", "Shopify", "SEO"];

console.log("=== Development Services ===");
console.log(services);

// Access array elements
console.log("\n=== Access Elements ===");
console.log("First Service:", services[0]);
console.log("Total Services:", services.length);

// Add new elements
services.push("Mobile Apps");
services.push("AI Integration");

console.log("\n=== Updated Services ===");
console.log(services);

// Remove the last element
services.pop();

console.log("\n=== After Removing Last Service ===");
console.log(services);

// Sample project prices
const prices = [100, 250, 500, 750, 1000];

// Filter projects
const premiumProjects = prices.filter((price) => price >= 500);

console.log("\n=== Premium Projects ===");
console.log(premiumProjects);

// Transform prices
const updatedPrices = prices.map((price) => price * 1.1);

console.log("\n=== Prices With 10% Increase ===");
console.log(updatedPrices);

// Calculate total
const totalRevenue = prices.reduce((total, price) => total + price, 0);

console.log("\n=== Total Revenue ===");
console.log("Total: $" + totalRevenue);

// Check if a service exists
console.log("\n=== Service Availability ===");
console.log("WordPress:", services.includes("WordPress"));
console.log("AI Integration:", services.includes("AI Integration"));
