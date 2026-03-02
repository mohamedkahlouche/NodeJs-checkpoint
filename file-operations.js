const fs = require("fs");

// 1. Create welcome.txt with content "Hello Node"
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt has been created");

  // 2. Read from hello.txt (note: the task says "hello.txt", but we created welcome.txt)
  //    If you intended to read from welcome.txt, replace 'hello.txt' with 'welcome.txt'.
  fs.readFile("hello.txt", "utf8", (err, data) => {
    if (err) {
      console.error("Error reading hello.txt:", err.message);
    } else {
      console.log("Data from hello.txt:", data);
    }
  });
});
