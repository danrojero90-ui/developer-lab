// For loop
console.log("=== Daily Product Upload ===");

for (let product = 1; product <= 5; product++) {
  console.log("Uploading product #" + product);
}

// While loop
console.log("\n=== Pending Tasks ===");

let pendingTasks = 3;

while (pendingTasks > 0) {
  console.log("Remaining tasks: " + pendingTasks);
  pendingTasks--;
}

console.log("All tasks completed!");

// For...of loop
console.log("\n=== Development Services ===");

const services = [
  "WordPress Development",
  "Shopify Development",
  "SEO Optimization",
  "Mobile App Development",
  "AI Integration",
];

for (const service of services) {
  console.log(service);
}
