const fs = require("fs");

const users = [
  { name: "Anand", age: 22, gender: "Male", city: "Mumbai" },
  { name: "Bihu", age: 17, gender: "Female", city: "Pune" },
  { name: "Karan", age: 25, gender: "Male", city: "Delhi" },
];

let content = "";
users.forEach((user) => {
  content += `${user.name} | ${user.age} | ${user.gender} | ${user.city}\n`;
});

fs.writeFileSync("./lib/users-info.txt", content);
console.log("✅ users-info.txt created successfully inside lib.");
