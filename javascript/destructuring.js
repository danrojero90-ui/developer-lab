// Object destructuring
const developer = {
  name: "Dan Rojero",
  profession: "Web Developer",
  hourlyRate: 10,
};

const { name, profession, hourlyRate } = developer;

console.log("=== Object Destructuring ===");
console.log("Name:", name);
console.log("Profession:", profession);
console.log("Hourly Rate: $" + hourlyRate);

// Array destructuring
const services = ["WordPress", "Shopify", "SEO"];

const [firstService, secondService, thirdService] = services;

console.log("\n=== Array Destructuring ===");
console.log(firstService);
console.log(secondService);
console.log(thirdService);

// Spread operator with arrays
const newServices = [...services, "Mobile Apps", "AI Integration"];

console.log("\n=== Expanded Services ===");
console.log(newServices);

// Spread operator with objects
const updatedDeveloper = {
  ...developer,
  hourlyRate: 15,
  website: "https://danrojero.com",
};

console.log("\n=== Updated Developer ===");
console.log(updatedDeveloper);

// Original object remains unchanged
console.log("\n=== Original Hourly Rate ===");
console.log("$" + developer.hourlyRate);

// Rest parameters
function calculateTotal(...amounts) {
  return amounts.reduce((total, amount) => total + amount, 0);
}

console.log("\n=== Project Revenue ===");
console.log("Total: $" + calculateTotal(100, 250, 500, 750));

// Template literals
console.log("\n=== Developer Introduction ===");
console.log(`My name is ${name}. I am a ${profession}.`);
