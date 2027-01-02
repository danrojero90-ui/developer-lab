// JavaScript Error Handling and Debugging

// Basic try, catch and finally
console.log("=== Basic Error Handling ===");

try {
  const data = JSON.parse("Invalid JSON");
  console.log(data);
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Operation finished.");
}

// Custom error handling
function calculateInvoice(hours, rate) {
  if (!Number.isFinite(hours) || !Number.isFinite(rate)) {
    throw new Error("Hours and rate must be valid numbers.");
  }

  if (hours <= 0) {
    throw new Error("Working hours must be greater than zero.");
  }

  if (rate <= 0) {
    throw new Error("Hourly rate must be greater than zero.");
  }

  return hours * rate;
}

// Successful invoice
console.log("\n=== Successful Invoice ===");

try {
  const total = calculateInvoice(20, 10);
  console.log("Invoice Total: $" + total);
} catch (error) {
  console.log("Invoice Error:", error.message);
}

// Invalid invoice
console.log("\n=== Invalid Invoice ===");

try {
  const total = calculateInvoice(-5, 10);
  console.log("Invoice Total: $" + total);
} catch (error) {
  console.log("Invoice Error:", error.message);
}

// Custom error class
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateProject(project) {
  if (!project.name) {
    throw new ValidationError("Project name is required.");
  }

  if (!Number.isFinite(project.budget) || project.budget <= 0) {
    throw new ValidationError("Project budget must be positive.");
  }

  return "Project validated successfully.";
}

console.log("\n=== Project Validation ===");

try {
  const project = {
    name: "Business Website",
    budget: 500,
  };

  console.log(validateProject(project));
} catch (error) {
  console.log(error.name + ":", error.message);
}

// Invalid project
console.log("\n=== Invalid Project ===");

try {
  const project = {
    name: "",
    budget: 0,
  };

  console.log(validateProject(project));
} catch (error) {
  console.log(error.name + ":", error.message);
}

// Debugging tools
console.log("\n=== Debugging Tools ===");

const projects = [
  { name: "WordPress Website", budget: 500 },
  { name: "Shopify Store", budget: 750 },
  { name: "SEO Optimization", budget: 250 },
];

console.table(projects);

console.time("Calculation");

const totalBudget = projects.reduce(
  (total, project) => total + project.budget,
  0,
);

console.timeEnd("Calculation");

console.log("Total Budget: $" + totalBudget);

console.log("\nError handling exercise completed successfully!");
