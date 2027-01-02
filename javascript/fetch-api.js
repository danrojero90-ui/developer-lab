// Reusable API request function
async function fetchData(endpoint) {
  const baseURL = "https://jsonplaceholder.typicode.com";

  const response = await fetch(baseURL + endpoint);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return await response.json();
}

// Main application
async function runApplication() {
  try {
    // Retrieve a single user
    console.log("=== Fetching User ===");

    const user = await fetchData("/users/1");

    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("Website:", user.website);
    console.log("Company:", user.company.name);

    // Retrieve multiple posts
    console.log("\n=== Fetching Blog Posts ===");

    const posts = await fetchData("/posts");

    console.log("Total Posts:", posts.length);

    // Display the first five posts
    posts.slice(0, 5).forEach((post) => {
      console.log(`${post.id}. ${post.title}`);
    });

    // Retrieve a single post
    console.log("\n=== Single Blog Post ===");

    const post = await fetchData("/posts/1");

    console.log("Title:", post.title);
    console.log("Content:", post.body);

    // Handle an invalid endpoint
    console.log("\n=== Error Handling ===");

    try {
      await fetchData("/invalid-endpoint");
    } catch (error) {
      console.log("Request failed:", error.message);
    }

    console.log("\nAPI integration completed successfully!");
  } catch (error) {
    console.error("Application error:", error.message);
  }
}

runApplication();
