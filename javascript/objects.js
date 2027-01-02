// Create an object
const developer = {
  name: "Dan Rojero",
  profession: "Web Developer",
  hourlyRate: 10,
  isAvailable: true,
  services: ["WordPress", "Shopify", "SEO"],
};

console.log("=== Developer Profile ===");
console.log("Name:", developer.name);
console.log("Profession:", developer.profession);
console.log("Hourly Rate: $" + developer.hourlyRate);
console.log("Available:", developer.isAvailable);
console.log("Services:", developer.services.join(", "));

// Update an object property
developer.hourlyRate = 15;

// Add a new property
developer.website = "https://danrojero.com";

console.log("\n=== Updated Profile ===");
console.log("New Hourly Rate: $" + developer.hourlyRate);
console.log("Website:", developer.website);

// Nested object
const project = {
  name: "Business Website",
  client: {
    name: "Sample Client",
    country: "United Kingdom",
  },
  budget: 500,
  status: "In Progress",
};

console.log("\n=== Project Details ===");
console.log("Project:", project.name);
console.log("Client:", project.client.name);
console.log("Country:", project.client.country);
console.log("Budget: $" + project.budget);
console.log("Status:", project.status);

// Object method
const invoice = {
  hours: 20,
  rate: 10,

  calculateTotal() {
    return this.hours * this.rate;
  },
};

console.log("\n=== Invoice Calculator ===");
console.log("Total Invoice: $" + invoice.calculateTotal());

// Object keys and values
console.log("\n=== Object Properties ===");
console.log(Object.keys(project));

console.log("\n=== Object Values ===");
console.log(Object.values(project));
