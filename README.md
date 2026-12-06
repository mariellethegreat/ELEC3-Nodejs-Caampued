# ELEC 3 – Node.js

- **Name:** Marielle Caampued
- **Section:** IV-BSIT A
- **Course:** ELEC 3 – Node.js

## Activities

### Set 1

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup with npm, package.json, and a start script | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular calculator using require and module.exports | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File manager using the fs and path modules | [set1/n3-file-manager](set1/n3-file-manager) |

### Set 2

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP server with home, about, contact, and 404 pages | [set2/n4-server](set2/n4-server) |
| N5 | REST-style API for students (GET, POST, PUT, DELETE) | [set2/n5-api](set2/n5-api) |
| N6 | The N5 API extended with logger and JSON middleware | [set2/n6-middleware](set2/n6-middleware) |

## How to run

| Activity | Commands |
|---|---|
| N1 | `cd set1/n1-setup`, then `npm install`, then `npm start` |
| N2 | `cd set1/n2-calculator`, then `node index.js add 12 8` (operations: add, subtract, multiply, divide, average) |
| N3 | `cd set1/n3-file-manager`, then `node index.js create notes.txt "Hello"` (commands: create, read, update, delete, list) |
| N4 | `cd set2/n4-server`, then `node index.js`, then open http://localhost:8000 |
| N5 | `cd set2/n5-api`, then `node index.js` (API at http://localhost:3000/api/students) |
| N6 | `cd set2/n6-middleware`, then `node index.js` (API at http://localhost:3000/api/students) |

## Screenshots

### N1
![N1 version check](set1/n1-setup/screenshots/n1-version-check.png)

![N1 package.json](set1/n1-setup/screenshots/n1-finished-package-json.png)

![N1 npm start](set1/n1-setup/screenshots/n1-npm-start.png)

### N2
![N2 output](set1/n2-calculator/screenshots/n2-output.png)

### N3
![N3 output](set1/n3-file-manager/screenshots/n3-output.png)

### N4
![N4 home](set2/n4-server/screenshots/n4-output-home.png)

![N4 about](set2/n4-server/screenshots/n4-about.png)

![N4 contact](set2/n4-server/screenshots/n4-contact.png)

![N4 404](set2/n4-server/screenshots/n4-404error.png)

![N4 terminal](set2/n4-server/screenshots/n4-terminal.png)

### N5
![N5 get](set2/n5-api/screenshots/n5-get.png)

![N5 post](set2/n5-api/screenshots/n5-post.png)

![N5 put](set2/n5-api/screenshots/n5-put.png)

![N5 delete](set2/n5-api/screenshots/n5-delete.png)

### N6
![N6 get all](set2/n6-middleware/screenshots/n6-get.png)

![N6 get one](set2/n6-middleware/screenshots/n6-get1.png)

![N6 post](set2/n6-middleware/screenshots/n6-post.png)

![N6 put](set2/n6-middleware/screenshots/n6-put.png)

![N6 delete](set2/n6-middleware/screenshots/n6-delete.png)

![N6 logger](set2/n6-middleware/screenshots/n6-logger.png)