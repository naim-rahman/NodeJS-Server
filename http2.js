const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("Hello Programmers...");
    res.write("What are you doing.");
    res.end();
  } else if (req.url === "/about") {
    res.write("This is about section");
  } else {
    res.write("Not Found");
    res.end();
  }
});

server.listen(3000)
console.log('Listing on the port http://localhost:3000/')