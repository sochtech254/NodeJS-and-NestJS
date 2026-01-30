import fs from 'fs';
import http from 'node:http'

const html = fs.readFileSync('./Template/index.html', 'utf-8');

const server = http.createServer((request, response) => {
    console.log("A new request received.");
    // If you uncomment the line below, you will receive errors
    // response.writeHead(200, {'content-type':'text/html'});
    let path = request.url;

    if (path === '/' || path.toLocaleLowerCase() === '/home') {
        response.writeHead(200, 'OK', {
            'content-type':'text/html',
            'my-header':'hello-world'    // custom headers
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in Home page'));
    } else if (path.toLocaleLowerCase() === '/about') {
        response.writeHead(200, 'OK', {
            'content-type':'text/html',
            'my-header':'hello-world'    // custom headers
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in About page'));
    } else if (path.toLocaleLowerCase() === '/contact') {
        response.writeHead(200, 'OK', {
            'content-type':'text/html',
            'my-header':'hello-world'    // custom headers
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in Contact page'));
    } else {
        response.writeHead(404, 'NOT FOUND', {
            'content-type':'text/html',
            'my-header':'hello-world'    // custom headers
        });
        response.end(html.replace('{{%CONTENT%}}', 'Error 404 : Page not found'));
    }
});

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started!');
});