import http from 'node:http';

// Create a server
// const server = http.createServer( (req, res) => {
//     res.writeHead(200, {'content-type':'application/json'});
//     res.end(JSON.stringify({
//         data:'Hello World!'
//     }));
// });

// server.listen(8000);


// Another way: dealing with RAW data
// const server = http.createServer();
// server.on('request', (req, res) => {
//     console.log("A new request received.");
    
//     res.writeHead(200, {'content-type':'application/json'});
//     res.end('Hello World!');    
// });


// Another way: dealing with JSON data
const server = http.createServer();
server.on('request', (req, res) => {
    console.log("A new request received.");
    
    res.writeHead(200, {'content-type':'application/json'});
    res.end(JSON.stringify({
        data:'Hello World!'
    }));    
});

// optional callback function
server.listen(8000, '127.0.0.1', () => {
    console.log("The server has started!");
});