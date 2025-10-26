const xlsx = require("xlsx");

function readExcelToJSON(file) {
  const workbook = xlsx.readFile(file);
  const sheetName = workbook.SheetNames[0];
  const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
  console.log(JSON.stringify(sheetData, null, 2));
}

readExcelToJSON("./lib/marks.xlsx");
