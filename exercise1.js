const fs = require("fs");
const path = require("path");

function getFileContent(file) {
  const filePath = path.join(__dirname, "lib", file);
  try {
    const content = fs.readFileSync(filePath, "utf8");
    return content;
  } catch (err) {
    return `Error reading ${file}: ${err.message}`;
  }
}

console.log(getFileContent("readme.txt"));
console.log(getFileContent("student.csv"));
console.log(getFileContent("index.html"));
