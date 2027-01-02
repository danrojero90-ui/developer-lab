// Basic asynchronous execution
console.log("=== Asynchronous Execution ===");

console.log("Program started");

setTimeout(() => {
  console.log("Background task completed");
}, 1000);

console.log("Program continues");

// Create a Promise
function fetchProject() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: "Business Website",
        client: "Sample Client",
        budget: 500,
        status: "In Progress",
      });
    }, 2000);
  });
}

// Promise with success or failure
function checkPayment(isPaid) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isPaid) {
        resolve("Payment received successfully");
      } else {
        reject(new Error("Payment is still pending"));
      }
    }, 1000);
  });
}

// Async and await
async function runProject() {
  console.log("\n=== Fetching Project ===");

  const project = await fetchProject();

  console.log("Project:", project.name);
  console.log("Client:", project.client);
  console.log("Budget: $" + project.budget);
  console.log("Status:", project.status);

  // Successful payment
  console.log("\n=== Payment Check ===");

  try {
    const payment = await checkPayment(true);
    console.log(payment);
  } catch (error) {
    console.log(error.message);
  }

  // Failed payment
  console.log("\n=== Error Handling ===");

  try {
    const payment = await checkPayment(false);
    console.log(payment);
  } catch (error) {
    console.log(error.message);
  }

  console.log("\nAll asynchronous tasks completed!");
}

runProject();
