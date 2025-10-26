const fs = require("fs");

function randomWord(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

let data = "";
for (let i = 0; i < 100; i++) {
  data += randomWord(10) + "\n";
}

fs.writeFileSync("./lib/random-words.txt", data);
console.log("✅ random-words.txt created with 100 random words.");
