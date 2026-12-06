# N6 - Middleware and API Testing (Students API)

**Name:** Marielle Caampued
**Section:** IV-BSIT A

This is my N5 students API extended with two custom middleware functions. It is built with Node's built-in `http` module. The data is stored in an array inside `index.js` (no database), so it resets every time the server restarts.

## How to run

```
node index.js
```

The API runs at `http://localhost:3000`.

## Middleware

Every request passes through these functions, in order, before it reaches a route handler:

| Order | Middleware | What it does |
|-------|------------|--------------|
| 1 | `logger` | Logs the HTTP method, URL, and date/time of every request in the terminal, then calls `next()` |
| 2 | `jsonMiddleware` | Sets the `Content-Type: application/json` header for all responses, then calls `next()` |

## Endpoints

| Method | Endpoint | What it does | Success status |
|--------|----------|--------------|----------------|
| GET | `/api/students` | Returns all students | 200 |
| GET | `/api/students/:id` | Returns one student. Returns a 404 JSON message if the id does not exist | 200 / 404 |
| POST | `/api/students` | Adds a new student from the JSON body (`name` and `course` are required) and returns it | 201 (400 if the body is invalid) |
| PUT | `/api/students/:id` | Updates an existing student with the JSON body and returns it | 200 / 404 |
| DELETE | `/api/students/:id` | Removes a student | 200 / 404 |

Any other URL returns a 404 JSON message. All responses are JSON.

## Student format

```json
{ "id": 1, "name": "Juan Cruz", "course": "BSIT" }
```

## Sample requests (Postman or Thunder Client)

```
GET    http://localhost:3000/api/students
GET    http://localhost:3000/api/students/1
POST   http://localhost:3000/api/students
       Body (JSON): { "name": "Carla Lim", "course": "BSCS" }
PUT    http://localhost:3000/api/students/1
       Body (JSON): { "name": "Juan D. Cruz" }
DELETE http://localhost:3000/api/students/2
```