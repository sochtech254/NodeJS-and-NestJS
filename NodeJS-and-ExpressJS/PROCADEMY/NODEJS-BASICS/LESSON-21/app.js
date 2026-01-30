// CORE MODULES
import fs from 'fs';
import http from 'node:http'
import url  from 'url';
import events from 'node:events';

// USER DEFINED MODULES
import replaceHtml from './Modules/replaceHtml.js'
import User from './Modules/user.js';

// THIRD-PARTY MODULES / LIBRARIES

const html = fs.readFileSync('./Template/index.html', 'utf-8');
let products = JSON.parse(fs.readFileSync('./Data/products.json', 'utf-8'));
let productListHtml = fs.readFileSync('./Template/product-list.html', 'utf-8');
let productDetailHtml = fs.readFileSync('./Template/product-details.html', 'utf-8');

// The server object inherits from event-emitter class
const server = http.createServer();

// .on method = event-listener
// 'request' = event to listen to
// callback function{() => {}} = event handler -> executed when the 'request' event happens 
server.on('request', (request, response) => {
    console.log("A new request received.");
    // If you uncomment the line below, you will receive errors
    // response.writeHead(200, {'content-type':'text/html'});
    let { query, pathname:path } = url.parse(request.url, true);
    // console.log(x);
    
    // let path = request.url;

    if (path === '/' || path.toLocaleLowerCase() === '/home') {
        response.writeHead(200, 'OK');
        response.end(html.replace('{{%CONTENT%}}', 'You are in Home page'));
    } else if (path.toLocaleLowerCase() === '/about') {
        response.writeHead(200, 'OK', {
            'content-type':'text/html',
            'my-header':'Hello World'
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in About page'));
    } else if (path.toLocaleLowerCase() === '/contact') {
        response.writeHead(200, 'OK', {
            'content-type':'text/html',
            'my-header':'Hello World'
        });
        response.end(html.replace('{{%CONTENT%}}', 'You are in Contact page'));
    } else if (path.toLocaleLowerCase() === '/products') {
        if (!query.id) {
            let productHtmlArray = products.map((prod) => {
                return replaceHtml(productListHtml, prod);
            })

            let productResponseHtml = html.replace('{{%CONTENT%}}', productHtmlArray.join(','));
            response.writeHead(200, 'OK', {'content-type':'text/html'});
            response.end(productResponseHtml);
        } else {
            let prod = products[query.id];
            let productDetailResponseHtml = replaceHtml(productDetailHtml, prod);
            response.end(html.replace('{{%CONTENT%}}', productDetailResponseHtml));
        }
        
    } else {
        response.writeHead(404, 'NOT FOUND', {
            'content-type':'text/html',
            'my-header':'Hello World'
        });
        response.end(html.replace('{{%CONTENT%}}', 'Error 404 : Page not found'));
    }
});

server.listen(8000, '127.0.0.1', () => {
    console.log('Server has started!');
});

let myEmitter = new User();

myEmitter.on('userCreated', (id, name) => {
    console.log(`A new user ${name} with ID ${id} is created!`);
});

myEmitter.on('userCreated', (id, name) => {
    console.log(`A new user ${name} with ID ${id} is added in database.`);
})

myEmitter.emit('userCreated', 101, 'John');