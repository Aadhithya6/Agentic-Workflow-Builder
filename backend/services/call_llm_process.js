const axios = require('axios');

// Read args
const model = process.argv[2];
const prompt = process.argv[3];
const apiKey = process.env.UNBOUND_API_KEY;

if (!apiKey) {
    console.error(JSON.stringify({ error: 'Missing API Key in environment' }));
    process.exit(1);
}

async function run() {
    try {
        const agentConfig = {
            family: 4,
            keepAlive: false
        };

        const response = await axios.post('https://api.getunbound.ai/v1/chat/completions', {
            model: model,
            messages: [{ role: "user", content: prompt }]
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            httpAgent: new (require('http').Agent)(agentConfig),
            httpsAgent: new (require('https').Agent)(agentConfig),
            timeout: 30000
        });

        // output only the content string
        console.log(JSON.stringify({ content: response.data.choices[0].message.content }));
    } catch (error) {
        const msg = error.response?.data ? JSON.stringify(error.response.data) : error.message;
        console.error(JSON.stringify({ error: msg }));
        process.exit(1);
    }
}

run();
