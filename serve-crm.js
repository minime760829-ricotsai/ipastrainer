const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 4175;

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/" || urlPath === "") {
    urlPath = "/index.html";
  }
  if (urlPath.endsWith("/")) {
    urlPath = `${urlPath}index.html`;
  }

  const filePath = path.join(process.cwd(), urlPath);
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "application/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8",
    };

    res.setHeader("Content-Type", contentTypes[ext] || "text/plain; charset=utf-8");
    res.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}/`);
});

setInterval(() => {}, 1 << 30);
