const fs = require("fs/promises");
const path = require("path");

const dirName = "demo-dir";
const renamedDir = "renamed-dir";
const filePath = path.join(dirName, "sample.txt");

async function runDirectoryCRUD() {
  try {
    // CREATE directory and a file inside it
    await fs.mkdir(dirName, { recursive: true });
    await fs.writeFile(filePath, "Hello from demo directory!", "utf8");
    console.log("Directory created:", dirName);

    // READ directory contents
    const files = await fs.readdir(dirName);
    console.log("Directory contents:", files);

    // UPDATE (rename directory)
    await fs.rename(dirName, renamedDir);
    console.log(`Directory renamed: ${dirName} -> ${renamedDir}`);

    // DELETE directory and its contents
    await fs.rm(renamedDir, { recursive: true, force: true });
    console.log("Directory deleted:", renamedDir);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

runDirectoryCRUD();
