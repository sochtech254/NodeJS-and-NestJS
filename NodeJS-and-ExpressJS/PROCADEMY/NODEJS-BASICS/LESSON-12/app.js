import http from 'node:http'

// simplified routing
const server = http.createServer((req, res) => {
    console.log("A new request received.");
    res.writeHead(200, {'content-type':'text/html'});
    let path = req.url;

    if (path === '/' || path.toLocaleLowerCase() === '/home') {
        res.end('You are in home page');
    } else if (path.toLocaleLowerCase() === '/about') {
        res.end('You are in about page');
    } else if (path.toLocaleLowerCase() === '/contact') {
        res.end('You are in contact page');
    } else {
        res.end('Error 404: Page not found!');
    }
});

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started!');
})