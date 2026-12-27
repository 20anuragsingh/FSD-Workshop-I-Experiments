const fs = require("fs/promises");

const fileName = "notes.txt";

async function runFileCRUD() {
  try {
    // CREATE
    await fs.writeFile(fileName, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // READ
    const originalData = await fs.readFile(fileName, "utf8");
    console.log("Original content:");
    console.log(originalData.trim());

    // UPDATE (append)
    await fs.appendFile(fileName, "Learning Node.js file system module.\n", "utf8");

    // READ updated content
    const updatedData = await fs.readFile(fileName, "utf8");
    console.log("\nUpdated content:");
    console.log(updatedData.trim());

    // DELETE
    await fs.unlink(fileName);
    console.log("\nFile deleted.");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

runFileCRUD();
