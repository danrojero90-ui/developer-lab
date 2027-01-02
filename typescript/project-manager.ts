// Dan Rojero Developer Lab
// Project Management Application V1

type ProjectStatus = "Pending" | "In Progress" | "Completed";

interface Project {
  id: number;
  name: string;
  client: string;
  budget: number;
  status: ProjectStatus;
}

const projects: Project[] = [
  {
    id: 1,
    name: "WordPress Website",
    client: "Sample Client A",
    budget: 500,
    status: "Completed",
  },
  {
    id: 2,
    name: "Shopify Store",
    client: "Sample Client B",
    budget: 750,
    status: "In Progress",
  },
  {
    id: 3,
    name: "SEO Optimization",
    client: "Sample Client C",
    budget: 250,
    status: "Pending",
  },
];

// Add a project
function addProject(project: Project): void {
  if (projects.some((item) => item.id === project.id)) {
    throw new Error("Project ID already exists.");
  }

  if (!project.name.trim()) {
    throw new Error("Project name is required.");
  }

  if (!Number.isFinite(project.budget) || project.budget <= 0) {
    throw new Error("Invalid project budget.");
  }

  projects.push(project);
}

// Update project status
function updateStatus(id: number, status: ProjectStatus): void {
  const project = projects.find((item) => item.id === id);

  if (!project) {
    throw new Error("Project not found.");
  }

  project.status = status;
}

// Generate project summary
function generateReport() {
  const totalBudget = projects.reduce(
    (total, project) => total + project.budget,
    0,
  );

  const completed = projects.filter(
    (project) => project.status === "Completed",
  );

  return {
    totalProjects: projects.length,
    completedProjects: completed.length,
    pendingProjects: projects.filter((project) => project.status === "Pending")
      .length,
    activeProjects: projects.filter(
      (project) => project.status === "In Progress",
    ).length,
    totalBudget,
    completionRate:
      projects.length > 0 ? (completed.length / projects.length) * 100 : 0,
  };
}

// Run application
try {
  console.log("=== Developer Lab Project Manager V1 ===");

  addProject({
    id: 4,
    name: "Mobile Application",
    client: "Sample Client D",
    budget: 1000,
    status: "Pending",
  });

  updateStatus(2, "Completed");

  console.log("\n=== All Projects ===");
  console.table(projects);

  console.log("\n=== Project Report ===");

  const report = generateReport();

  console.log("Total Projects:", report.totalProjects);
  console.log("Completed:", report.completedProjects);
  console.log("In Progress:", report.activeProjects);
  console.log("Pending:", report.pendingProjects);
  console.log("Total Budget: $" + report.totalBudget);
  console.log("Completion Rate:", report.completionRate.toFixed(2) + "%");

  console.log("\n=== JSON Report ===");
  console.log(JSON.stringify(report, null, 2));

  console.log("\nApplication completed successfully!");
} catch (error) {
  console.error("Application error:", error);
}

export {};
