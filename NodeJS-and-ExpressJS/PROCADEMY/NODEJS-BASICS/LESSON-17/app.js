import fs from 'fs';
import http from 'node:http'
import url  from 'url';

const html = fs.readFileSync('./Template/index.html', 'utf-8');
let products = JSON.parse(fs.readFileSync('./Data/products.json', 'utf-8'));
let productListHtml = fs.readFileSync('./Template/product-list.html', 'utf-8');

let productHtmlArray = products.map((prod) => {
    let output = productListHtml.replace('{{%IMAGE%}}', prod.productImage);
    output = output.replace('{{%NAME%}}', prod.name);
    output = output.replace('{{%MODELNAME%}}', prod.modeName);
    output = output.replace('{{%MODELNO%}}', prod.modelNumber);
    output = output.replace('{{%SIZE%}}', prod.size);
    output = output.replace('{{%CAMERA%}}', prod.camera);
    output = output.replace('{{%PRICE%}}', prod.price);
    output = output.replace('{{%COLOR%}}', prod.color);
    output = output.replace('{{%ID%}}', prod.id);

    return output;
})

const server = http.createServer((request, response) => {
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
            let productResponseHtml = html.replace('{{%CONTENT%}}', productHtmlArray.join(','));
            response.writeHead(200, 'OK', {'content-type':'text/html'});
            response.end(productResponseHtml);
        } else {
            response.end('This is a product with ID = ' + query.id);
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