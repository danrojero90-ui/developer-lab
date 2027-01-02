// Dan Rojero Developer Lab
// TypeScript Interfaces and Advanced Types

// Developer interface
interface Developer {
  name: string;
  profession: string;
  hourlyRate: number;
  skills: string[];
  isAvailable: boolean;
}

// Create a developer object
const developer: Developer = {
  name: "Dan Rojero",
  profession: "Web Developer",
  hourlyRate: 10,
  skills: ["WordPress", "Shopify", "SEO", "TypeScript"],
  isAvailable: true,
};

console.log("=== Developer Profile ===");
console.log(developer);

// Union type
type ProjectStatus = "Pending" | "In Progress" | "Completed";

// Project interface
interface Project {
  id: number;
  name: string;
  client: string;
  budget: number;
  status: ProjectStatus;
  deadline?: string;
}

// Create project objects
const projects: Project[] = [
  {
    id: 1,
    name: "WordPress Website",
    client: "Client A",
    budget: 500,
    status: "Completed",
  },
  {
    id: 2,
    name: "Shopify Store",
    client: "Client B",
    budget: 750,
    status: "In Progress",
  },
  {
    id: 3,
    name: "SEO Optimization",
    client: "Client C",
    budget: 250,
    status: "Pending",
  },
];

console.log("\n=== Project Management ===");
console.table(projects);

// Typed function
function calculateTotalBudget(items: Project[]): number {
  return items.reduce((total, project) => total + project.budget, 0);
}

console.log("\n=== Financial Summary ===");
console.log("Total Budget: $" + calculateTotalBudget(projects));

// Filter completed projects
const completedProjects = projects.filter(
  (project) => project.status === "Completed",
);

console.log("\n=== Completed Projects ===");
console.table(completedProjects);

// Generic function
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

console.log("\n=== Generic Functions ===");
console.log("First Skill:", getFirstItem(developer.skills));
console.log("First Number:", getFirstItem([100, 200, 300]));

console.log("\nTypeScript interfaces exercise completed successfully!");
export {};
