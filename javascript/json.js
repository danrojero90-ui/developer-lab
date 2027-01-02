// JavaScript object
const project = {
  id: 101,
  name: "Business Website",
  client: "Sample Client",
  budget: 500,
  completed: false,
  services: ["WordPress", "SEO", "Maintenance"],
};

console.log("=== JavaScript Object ===");
console.log(project);

// Convert object to JSON
const jsonData = JSON.stringify(project, null, 2);

console.log("\n=== JSON Data ===");
console.log(jsonData);

// Convert JSON back to JavaScript object
const parsedData = JSON.parse(jsonData);

console.log("\n=== Parsed JSON ===");
console.log("Project:", parsedData.name);
console.log("Client:", parsedData.client);
console.log("Budget: $" + parsedData.budget);

// Update project data
parsedData.completed = true;

console.log("\n=== Updated Project ===");
console.log(JSON.stringify(parsedData, null, 2));

// Simulated API response
const apiResponse = `{
    "success": true,
    "message": "Project retrieved successfully",
    "data": {
        "website": "https://danrojero.com",
        "status": "active"
    }
}`;

const response = JSON.parse(apiResponse);

console.log("\n=== API Response ===");
console.log("Success:", response.success);
console.log("Message:", response.message);
console.log("Website:", response.data.website);
console.log("Status:", response.data.status);

// Handle invalid JSON
console.log("\n=== Error Handling ===");

try {
  JSON.parse("Invalid JSON");
} catch (error) {
  console.log("Unable to parse JSON data.");
}

console.log("\nProgram completed successfully!");
