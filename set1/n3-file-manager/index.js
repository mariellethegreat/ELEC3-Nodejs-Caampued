// Name: Marielle Caampued
// Section: IV-BSIT A
// Activity: N3: File Manager with fs and path 
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

// all files live in the "files" subfolder next to this program
const filesFolder = path.join(__dirname, "files");
if (!fs.existsSync(filesFolder)) {
  fs.mkdirSync(filesFolder);
}

// process.argv: [2] = command, [3] = file name, [4] = text
const command = process.argv[2];
const fileName = process.argv[3];
const text = process.argv[4];

function createFile(name, content) {
  const filePath = path.join(filesFolder, name);
  if (fs.existsSync(filePath)) {
    console.log("Error: " + name + " already exists. Use the update command to add text.");
    return;
  }
  fs.writeFileSync(filePath, content);
  console.log("Created " + name);
}

function readFile(name) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  console.log("Contents of " + name + ":");
  console.log(fs.readFileSync(filePath, "utf8"));
}

function updateFile(name, content) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  fs.appendFileSync(filePath, "\n" + content);
  console.log("Added text to " + name);
}

function deleteFile(name) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log("Error: " + name + " does not exist.");
    return;
  }
  fs.unlinkSync(filePath);
  console.log("Deleted " + name);
}

function listFiles() {
  const names = fs.readdirSync(filesFolder);
  if (names.length === 0) {
    console.log("The files folder is empty.");
    return;
  }
  for (const name of names) {
    const filePath = path.join(filesFolder, name);
    console.log("-----------------------------");
    console.log("Full path: " + filePath);
    console.log("File name: " + path.basename(filePath));
    console.log("Extension: " + path.extname(filePath));
    console.log("Contents : " + fs.readFileSync(filePath, "utf8"));
  }
  console.log("-----------------------------");
  console.log("Total files: " + names.length);
}

function showUsage() {
  console.log("Usage:");
  console.log('  node index.js create <file> "<text>"');
  console.log("  node index.js read <file>");
  console.log('  node index.js update <file> "<text>"');
  console.log("  node index.js delete <file>");
  console.log("  node index.js list");
}

if (command === "create" && fileName && text !== undefined) {
  createFile(fileName, text);
} else if (command === "read" && fileName) {
  readFile(fileName);
} else if (command === "update" && fileName && text !== undefined) {
  updateFile(fileName, text);
} else if (command === "delete" && fileName) {
  deleteFile(fileName);
} else if (command === "list") {
  listFiles();
} else {
  showUsage();
}