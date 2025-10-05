import { Hono } from 'hono';
import { createSpins, getSpins } from '@main/controllers/test.controller.v2';

const test = new Hono();

test.get('/', (c) => {
    return c.html(
        `
        <h1>Spin Test</h1>
        <form id="spin-form">
            <label for="num-spins">Number of Spins:</label>
            <input type="number" id="num-spins" name="numSpins" min="1" value="10">
            <button type="submit">Create Spins</button>
        </form>
        <div id="results"></div>
        <script>
            document.getElementById('spin-form').addEventListener('submit', async (e) => {
                e.preventDefault();
                const numSpins = document.getElementById('num-spins').value;
                try {
                    const response = await fetch('/api/test/create-spins', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ numSpins: parseInt(numSpins) })
                    });
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    const results = await response.json();
                    let resultsHtml = '<h2>Results:</h2><ul>';
                    if (Array.isArray(results)) {
                        results.forEach(result => {
                            resultsHtml += \`<li>\${JSON.stringify(result)}</li>\`;
                        });
                    } else {
                        resultsHtml += \`<li>\${JSON.stringify(results)}</li>\`;
                    }
                    resultsHtml += '</ul>';
                    document.getElementById('results').innerHTML = resultsHtml;
                } catch (error) {
                    console.error('There has been a problem with your fetch operation:', error);
                    document.getElementById('results').innerHTML = '<p>Error creating spins. Check the console for details.</p>';
                }
            });
        </script>
        `
    );
});

test.post('/create-spins', createSpins);
test.get('/get-spins', getSpins);

export default test;
