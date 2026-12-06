// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N4 - Basic HTTP Server
// Date: December 6, 2026

const http = require("http");

const PORT = 8000;

// This function runs every time the browser sends a request
const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0]; // ignore anything after a "?"
  console.log(req.method + " " + req.url);

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Welcome!</h1><p>My name is Marielle Caampued.</p><p>Section: IV-BSIT A</p>");
  } else if (url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>About Me</h1><p>I am a BSIT student learning Node.js. In this activity I built a basic web server using the http module.</p>");
  } else if (url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Contact</h1><p>Name: Marielle Caampued</p><p>Email: mariellecaampued@gmail.com</p>");
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>404</h1><p>Page not found</p>");
  }
});

server.listen(PORT, () => {
  console.log("Server is running at http://localhost:" + PORT);
});