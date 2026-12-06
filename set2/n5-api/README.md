# N5 - REST-style API (Students)

**Name:** Marielle Caampued
**Section:** IV-BSIT A

A simple REST-style API for one resource, **students**, built with Node's built-in `http` module. The data is stored in an array inside `index.js` (no database), so it resets every time the server restarts.

## How to run

```
node index.js
```

The API runs at `http://localhost:3000`.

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

## Sample requests

```
GET    http://localhost:3000/api/students
GET    http://localhost:3000/api/students/1
POST   http://localhost:3000/api/students
       Body: { "name": "Carla Lim", "course": "BSCS" }
PUT    http://localhost:3000/api/students/1
       Body: { "name": "Juan D. Cruz" }
DELETE http://localhost:3000/api/students/2
```

Set the header `Content-Type: application/json` for POST and PUT. You can test with Postman, Thunder Client (VS Code), or curl.