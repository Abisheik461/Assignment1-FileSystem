const fs = require("fs");

function addTimestampToLogs(fileName) {
  // Check if file exists
  if (!fs.existsSync(fileName)) {
    console.log("❌ Log file not found:", fileName);
    return;
  }

  // Read file contents
  const logData = fs.readFileSync(fileName, "utf8").split("\n");

  // Function to format date/time
  const formatDate = (d) =>
    d.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  // Add timestamp before each line
  const updatedLogs = logData
    .map((line) => `${formatDate(new Date())} ${line}`)
    .join("\n");

  // Write to new file
  fs.writeFileSync("./lib/debug-with-timestamp.log", updatedLogs);
  console.log("✅ Timestamp added and saved to debug-with-timestamp.log");
}

// Example usage
addTimestampToLogs("./lib/debug.log");
