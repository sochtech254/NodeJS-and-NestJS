// Sending and Receiving JSON data
const socket = new WebSocket('ws://localhost:8080');

socket.addEventListener('open', () => {
    const data = { type:'message', content:'Hello from Node.js!' };
    socket.send(JSON.stringify(data));
});

socket.addEventListener('message', event => {
    try {
        const receivedData = JSON.parse(event.data);
        console.log('Received JSON:', receivedData);
    } catch (error) {
        console.error('Error parsing JSON:', error);
        console.log('Received data was:', event.data);
    }
});

// The javascript code above demonstrates sending and receiving JSON data, which is common in WebSocket applications. It uses 
// JSON.stringify() to  convert JavaScript objects to JSON strings before sending. And converts the received string back to a JavaScript 
// object with JSON.parse(). Finally, it includes error handling for JSON parsing.
// This offers reduced dependency management and improved compatibility. Developers can avoid installing and maintaining additional 
// WebSocket client libraries. The built-in implementation aligns with modern web standards, ensuring better interoperability. The enhancement 
// focuses on the client-side of WebSocket communication, enabling Node.js to act as a WebSocket client.

