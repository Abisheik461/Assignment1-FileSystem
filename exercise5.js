const fs = require("fs");

function convertToJSON(fileName) {
  const lines = fs.readFileSync(fileName, "utf8").trim().split("\n");
  const jsonArray = lines.map((line) => {
    const [name, age, gender, city] = line.split("|").map((v) => v.trim());
    return { name, age: Number(age), gender, city };
  });
  console.log(JSON.stringify(jsonArray, null, 2));
}

// Example text file content format:
// Name | age | gender | city
// Anand | 22 | Male | Mumbai

convertToJSON("./lib/data.txt");
