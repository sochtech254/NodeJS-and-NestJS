import fs from 'fs';

console.log('Program has started');

// // STORED IN - 1ST PHASE
// setTimeout(() => {
//     console.log('Timer callback executed');
// }, 0);

fs.readFile('./Files/input.txt', () => {
    console.log('File read complete.');

    // STORED IN - 1ST PHASE
    setTimeout(() => {
        console.log('Timer callback executed');
    }, 0);

    setImmediate(() => {
        console.log('setImmediate callback executed.');
    });

    process.nextTick(() => {
        console.log('Process.nextTick callback executed');
    })
})

// setImmediate(() => {
//     console.log('setImmediate callback executed.');
// });

console.log('Program has completed!');
