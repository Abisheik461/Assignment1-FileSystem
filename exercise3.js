const fs = require("fs");

function copyFile(sourceFile, newFile) {
  fs.copyFile(sourceFile, newFile, (err) => {
    if (err) console.error("❌ Error copying file:", err);
    else console.log(`✅ File copied from ${sourceFile} to ${newFile}`);
  });
}

// Example usage:
copyFile("./lib/random-words.txt", "./lib/copy-random-words.txt");
