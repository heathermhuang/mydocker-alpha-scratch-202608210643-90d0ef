import { createServer } from "node:http";

createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end("<!doctype html><title>Alpha</title><h1>Fixed in PR</h1>");
}).listen(3000, "0.0.0.0");
