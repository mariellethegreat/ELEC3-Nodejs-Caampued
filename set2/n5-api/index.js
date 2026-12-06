// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N5 - REST-style API
// Date: December 6, 2026

const http = require("http");

const PORT = 3000;

// The data is kept in an array (no database)
let students = [
  { id: 1, name: "Juan Cruz", course: "BSIT" },
  { id: 2, name: "Ana Reyes", course: "BSCS" },
  { id: 3, name: "Bob Santos", course: "BSIT" },
];
let nextId = 4;

// Send a JSON response with a status code
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// Read the JSON body of a request, then call done(error, body)
function readBody(req, done) {
  let text = "";
  req.on("data", (chunk) => {
    text += chunk;
  });
  req.on("end", () => {
    try {
      const body = JSON.parse(text);
      if (body === null || typeof body !== "object") {
        throw new Error("Body must be a JSON object");
      }
      done(null, body);
    } catch (error) {
      done(error, null);
    }
  });
}

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  const method = req.method;
  console.log(method + " " + req.url);

  // "/api/students/2" becomes ["", "api", "students", "2"]
  const parts = url.split("/");
  const isStudentsRoute = parts[1] === "api" && parts[2] === "students" && parts.length <= 4;

  if (!isStudentsRoute) {
    sendJSON(res, 404, { message: "Route not found" });
    return;
  }

  const id = parts[3]; // undefined for /api/students

  // ----- Routes WITHOUT an id: /api/students -----
  if (id === undefined) {
    if (method === "GET") {
      // GET /api/students -> all items
      sendJSON(res, 200, students);
    } else if (method === "POST") {
      // POST /api/students -> add a new item
      readBody(req, (error, body) => {
        if (error) {
          sendJSON(res, 400, { message: "Invalid JSON" });
        } else if (!body.name || !body.course) {
          sendJSON(res, 400, { message: "name and course are required" });
        } else {
          const newStudent = { id: nextId, name: body.name, course: body.course };
          nextId++;
          students.push(newStudent);
          sendJSON(res, 201, newStudent);
        }
      });
    } else {
      sendJSON(res, 405, { message: "Method not allowed" });
    }
    return;
  }

  // ----- Routes WITH an id: /api/students/:id -----
  const student = students.find((s) => s.id === Number(id));
  if (!student) {
    sendJSON(res, 404, { message: "Student with id " + id + " not found" });
    return;
  }

  if (method === "GET") {
    // GET /api/students/:id -> one item
    sendJSON(res, 200, student);
  } else if (method === "PUT") {
    // PUT /api/students/:id -> update an item
    readBody(req, (error, body) => {
      if (error) {
        sendJSON(res, 400, { message: "Invalid JSON" });
      } else {
        if (body.name) student.name = body.name;
        if (body.course) student.course = body.course;
        sendJSON(res, 200, student);
      }
    });
  } else if (method === "DELETE") {
    // DELETE /api/students/:id -> remove an item
    students = students.filter((s) => s.id !== student.id);
    sendJSON(res, 200, { message: "Student deleted", student: student });
  } else {
    sendJSON(res, 405, { message: "Method not allowed" });
  }
});

server.listen(PORT, () => {
  console.log("API is running at http://localhost:" + PORT);
});