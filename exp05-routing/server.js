const http = require("http");

const PORT = 3000;

// In-memory student records (reset when server stops)
let students = [{ id: 1, name: "Aarav", age: 20 }];

// Helper to send JSON response
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Helper to read and parse JSON request body
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // GET /students
  if (method === "GET" && url === "/students") {
    return sendJSON(res, 200, students);
  }

  // POST /students
  if (method === "POST" && url === "/students") {
    try {
      const data = await readBody(req);
      if (!data.name || typeof data.age !== "number") {
        return sendJSON(res, 400, { error: "Valid name and numeric age are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name,
        age: data.age
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // Match /students/:id
  const idMatch = url.match(/^\/students\/(\d+)$/);

  // PUT /students/:id
  if (method === "PUT" && idMatch) {
    try {
      const id = Number(idMatch[1]);
      const student = students.find((s) => s.id === id);
      if (!student) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      const data = await readBody(req);
      if (data.name !== undefined) student.name = data.name;
      if (data.age !== undefined) {
        if (typeof data.age !== "number") {
          return sendJSON(res, 400, { error: "Age must be a number" });
        }
        student.age = data.age;
      }
      return sendJSON(res, 200, student);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // DELETE /students/:id
  if (method === "DELETE" && idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "Student not found" });
    }
    students.splice(index, 1);
    return sendJSON(res, 200, { message: "Student deleted" });
  }

  // Unknown route
  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
