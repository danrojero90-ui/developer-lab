// JavaScript Classes and Object-Oriented Programming

// Parent class
class Developer {
  constructor(name, profession, hourlyRate) {
    this.name = name;
    this.profession = profession;
    this.hourlyRate = hourlyRate;
  }

  introduce() {
    return `My name is ${this.name}. I am a ${this.profession}.`;
  }

  calculateIncome(hours) {
    return hours * this.hourlyRate;
  }
}

// Create a developer object
const developer = new Developer("Dan Rojero", "Web Developer", 10);

console.log("=== Developer Information ===");
console.log(developer.introduce());
console.log("Hourly Rate: $" + developer.hourlyRate);
console.log("Daily Income: $" + developer.calculateIncome(4));

// Inheritance
class FullStackDeveloper extends Developer {
  constructor(name, hourlyRate, technologies) {
    super(name, "Full Stack Developer", hourlyRate);
    this.technologies = technologies;
  }

  displayTechnologies() {
    return this.technologies.join(", ");
  }
}

const fullStack = new FullStackDeveloper("Dan Rojero", 20, [
  "JavaScript",
  "React",
  "Node.js",
  "TypeScript",
]);

console.log("\n=== Full Stack Developer ===");
console.log(fullStack.introduce());
console.log("Technologies:", fullStack.displayTechnologies());
console.log("Daily Income: $" + fullStack.calculateIncome(4));

// Project management class
class Project {
  constructor(name, client, budget) {
    this.name = name;
    this.client = client;
    this.budget = budget;
    this.status = "Pending";
  }

  start() {
    this.status = "In Progress";
  }

  complete() {
    this.status = "Completed";
  }

  displayDetails() {
    console.log("Project:", this.name);
    console.log("Client:", this.client);
    console.log("Budget: $" + this.budget);
    console.log("Status:", this.status);
  }
}

const project = new Project("Business Website", "Sample Client", 500);

console.log("\n=== Project Management ===");

project.displayDetails();

project.start();
console.log("\nUpdated Status:", project.status);

project.complete();
console.log("Final Status:", project.status);

console.log("\nOOP exercise completed successfully!");
