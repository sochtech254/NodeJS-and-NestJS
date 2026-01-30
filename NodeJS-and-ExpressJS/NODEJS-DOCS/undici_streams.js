// Streaming Responses with Undici
// Streams is a feature in Node.js that allows you to read and write chunks of data.
import { Writable } from "node:stream";
import { stream } from "undici-types";

async function fetchGitHubRepos() {
    const url = 'https://api.gitHub.com/users/nodejs/repos';

    await stream(
        url, {
            method: 'GET',
            headers: {
                'User-Agent':'undici-stream-example',
                Accept: 'application/json',
            },
        },
        res => {
            let buffer = '';

            return new Writable({
                write(chunk, encoding, callback) {
                    buffer += chunk.toString();
                    callback();
                },
                final(callback) {
                    try {
                        const json = JSON.parse(buffer);
                        console.log('Repository Names:', json.map(repo => repo.name));
                    } catch (error) {
                        console.error('Error parsing JSON:', error);
                    }
                    console.log('Stream processing completed.');
                    console.log(`Response status: ${res.statusCode}`);
                    callback();
                },
            });
        }
    );
}

fetchGitHubRepos().catch(console.error);