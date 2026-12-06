// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N6 - Middleware and API Testing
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

// ===================== MIDDLEWARE =====================

// Middleware 1: logger - prints the method, URL, and date/time of every request
function logger(req, res, next) {
  const time = new Date().toLocaleString();
  console.log("[" + time + "] " + req.method + " " + req.url);
  next(); // continue to the next function
}

// Middleware 2: sets the JSON header so handlers don't have to repeat it
function jsonMiddleware(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next(); // continue to the next function
}

// Runs the middleware one by one, then calls the route handler at the end
function runMiddleware(req, res, middlewares, finalHandler) {
  let index = 0;
  function next() {
    if (index < middlewares.length) {
      const middleware = middlewares[index];
      index++;
      middleware(req, res, next);
    } else {
      finalHandler(req, res);
    }
  }
  next();
}

// ===================== HELPERS =====================

// Sends a JSON response (the Content-Type header is already set by jsonMiddleware)
function sendJSON(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data));
}

// Reads the JSON body of a request, then calls done(error, body)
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

// ===================== ROUTE HANDLERS =====================

function getAllStudents(req, res) {
  sendJSON(res, 200, students);
}

function getStudent(req, res, student) {
  sendJSON(res, 200, student);
}

function createStudent(req, res) {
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
}

function updateStudent(req, res, student) {
  readBody(req, (error, body) => {
    if (error) {
      sendJSON(res, 400, { message: "Invalid JSON" });
    } else {
      if (body.name) student.name = body.name;
      if (body.course) student.course = body.course;
      sendJSON(res, 200, student);
    }
  });
}

function deleteStudent(req, res, student) {
  students = students.filter((s) => s.id !== student.id);
  sendJSON(res, 200, { message: "Student deleted", student: student });
}

// Decides which handler to use based on the method and URL
function routeHandler(req, res) {
  const url = req.url.split("?")[0];
  const method = req.method;

  // "/api/students/2" becomes ["", "api", "students", "2"]
  const parts = url.split("/");
  const isStudentsRoute = parts[1] === "api" && parts[2] === "students" && parts.length <= 4;

  if (!isStudentsRoute) {
    sendJSON(res, 404, { message: "Route not found" });
    return;
  }

  const id = parts[3]; // undefined for /api/students

  // Routes without an id: /api/students
  if (id === undefined) {
    if (method === "GET") {
      getAllStudents(req, res);
    } else if (method === "POST") {
      createStudent(req, res);
    } else {
      sendJSON(res, 405, { message: "Method not allowed" });
    }
    return;
  }

  // Routes with an id: /api/students/:id
  const student = students.find((s) => s.id === Number(id));
  if (!student) {
    sendJSON(res, 404, { message: "Student with id " + id + " not found" });
    return;
  }

  if (method === "GET") {
    getStudent(req, res, student);
  } else if (method === "PUT") {
    updateStudent(req, res, student);
  } else if (method === "DELETE") {
    deleteStudent(req, res, student);
  } else {
    sendJSON(res, 405, { message: "Method not allowed" });
  }
}

// ===================== SERVER =====================

const server = http.createServer((req, res) => {
  // every request passes through logger, then jsonMiddleware, then routeHandler
  runMiddleware(req, res, [logger, jsonMiddleware], routeHandler);
});

server.listen(PORT, () => {
  console.log("API is running at http://localhost:" + PORT);
});