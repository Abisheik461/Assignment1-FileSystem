const xlsx = require("xlsx");

const data = [
  { name: "Anand", age: 22, gender: "Male", city: "Mumbai" },
  { name: "Bihu", age: 17, gender: "Female", city: "Pune" },
];

function writeJSONToExcel(jsonData, fileName) {
  const ws = xlsx.utils.json_to_sheet(jsonData);
  const wb = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(wb, ws, "Sheet1");
  xlsx.writeFile(wb, fileName);
  console.log(`✅ Data written successfully to ${fileName}`);
}


writeJSONToExcel(data, "./lib/output.xlsx");
