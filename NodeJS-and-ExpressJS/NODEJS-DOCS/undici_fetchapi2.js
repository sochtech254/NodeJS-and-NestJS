// Undici allows you to customize the Fetch API by providing options to the fetch function. For example, you can set custom headers, set the 
// request method, and set the request body. Here is an example of how you can customize the Fetch API with Undici:
// The fetch function takes two arguments: the URL to fetch and an options object. The options object is the Request object that you can use 
// to customize the request. The function returns a Promises that resolves to a Response object.
// In the following example, we are sending a POST request to the Ollama API with a JSON payload. Ollama is a cli tool that allows you to run 
// LLM's (Large Language Models) on your local machine. You can download it here

// shell: ollama run mistral
// This will download the mistral model and run it on your local machine.

// With a pool, you can reuse connections to the same server, which can improve performance. Here is an example of how you can use a pool with 
// Undici:
import { Pool } from 'undici-types';

const ollamaPool = new Pool('http://localhost:11434', {
    connections: 10,
});

/**
 * Stream the completion of a prompt using the Ollama API.
 * @param {string} prompt - The prompt to complete.
 * @link https://github.com/ollama/ollama/blob/main/docs/api.md
 **/
async function streamOllamaCompletion(prompt) {
    const { statusCode, body } = await ollamaPool.request({
        path:'api/generate',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, model:'mistral' }),
    });

    // You can read about HTTP status codes here: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
    // 200 means the request was successful.
    if (statusCode !== 200) {
        // consuming the response body is mandatory: https://undici.nodejs.org/#/?id=garbage-collection
        await body.dump();
        throw new Error(`Ollama request failed with status ${statusCode}`);
    }

    let partial = '';

    const decoder = new TextDecoder();
    for await (const chunk of body) {
        partial += decoder.decode(chunk, { stream:true });
        console.log(partial);
    }

    console.log('Streaming complete.');
}

try {
    await streamOllamaCompletion('What is recursion?');
} catch (error) {
    console.error('Error calling Ollama:', error);
} finally {
    console.log('Closing Ollama pool.');
    ollamaPool.close();
}
