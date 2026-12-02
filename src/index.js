const http = require('http');

const hostname = 'localhost';
const port = 3333;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World\n');
    }).listen(port, hostname, () => {
    console.log(`SERVIDOR RODANDO em http://${hostname}:${port}/`);
});