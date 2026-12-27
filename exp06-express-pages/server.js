import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;
// this is a comment

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to read and send an HTML file
async function sendPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const html = await readFile(filePath, "utf8");
    res.status(200).type("text/html; charset=utf-8").send(html);
  } catch (err) {
    console.error("Error reading file:", err.message);
    res.status(500).send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendPage("index.html", res));
app.get("/about", (req, res) => sendPage("about.html", res));
app.get("/contact", (req, res) => sendPage("contact.html", res));

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
