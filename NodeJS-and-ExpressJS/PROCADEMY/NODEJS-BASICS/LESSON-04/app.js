// To read input from the user we use the readline module in nodejs
// We assign it to the variable
import { createInterface } from 'readline'; 
// We create an interface for the readline module and store it in a variable
const rl = createInterface({
    input:process.stdin,
    output:process.stdout
});

rl.question("Please enter your name: ", (name) => {
    console.log(`You entered: ${name}.`);
    rl.close();
});

rl.on('close', () => {
    console.log("Interface closed");
    process.exit(0);
});

// console.log("Hello from NODE JS");

