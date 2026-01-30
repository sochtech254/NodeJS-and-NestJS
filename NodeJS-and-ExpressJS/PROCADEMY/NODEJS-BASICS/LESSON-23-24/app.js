// CORE MODULES
import fs from 'fs';
import http from 'node:http'
import url  from 'url';
import events from 'node:events';

// USER DEFINED MODULES


// THIRD-PARTY MODULES / LIBRARIES

// The server object inherits from event-emitter class
const server = http.createServer();

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started!');
});

// SOLUTION 1: WITHOUT READABLE OR WRITABLE STREAM
// server.on('request', (req, res) => {
//     fs.readFile('./Files/large-file.txt', (err, data) => {
//         if (err) {
//         res.end('Something went wrong!');
//         return;
//     }
//     res.end(data);
//     })
// })

// SOLUTION 2: USING READABLE OR WRITABLE STREAM
// server.on('request', (req, res) => {
//     let rs = fs.createReadStream('./Files/large-file.txt');
    
//     rs.on('data', (chunk) => {
//         res.write(chunk);
//     })

//     rs.on('end', () => {
//         res.end();
//     })

//     rs.on('error', (error) => {
//         res.end(error.message);
//     })
// })

// SOLUTION 3: USING PIPE METHOD -> can only be used in readable stream
server.on('request', (req, res) => {
    let rs = fs.createReadStream('./Files/large-file.txt');
    rs.pipe(res);
})