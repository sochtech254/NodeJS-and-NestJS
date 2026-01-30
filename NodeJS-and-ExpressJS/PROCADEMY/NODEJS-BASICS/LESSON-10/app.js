import fs from 'fs';
import http from 'node:http'

const html = fs.readFileSync('./Template/index.html', 'utf-8');

const server = http.createServer();
server.on('request', (req, res) => {
    console.log("A new request received.");
    res.writeHead(200, {'content-type':'text/html'});
    res.end(html);    
});

// optional callback function
server.listen(8000, '127.0.0.1', () => {
    console.log("The server has started!");
});