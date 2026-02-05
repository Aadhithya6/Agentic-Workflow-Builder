const axios = require('axios');

async function callLLM(model, prompt) {
    const apiKey = process.env.UNBOUND_API_KEY;
    if (!apiKey) {
        throw new Error('Missing API Key in environment (UNBOUND_API_KEY)');
    }

    try {
        const agentConfig = {
            family: 4,
            keepAlive: false
        };

        const response = await axios.post('https://api.getunbound.ai/v1/chat/completions', {
            model: model,
            messages: [{ role: 'user', content: prompt }]
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            httpAgent: new (require('http').Agent)(agentConfig),
            httpsAgent: new (require('https').Agent)(agentConfig),
            timeout: 30000
        });

        const content = response.data.choices?.[0]?.message?.content;
        if (content == null) {
            throw new Error('Unexpected response structure from API');
        }
        return content;
    } catch (error) {
        const msg = error.response?.data ? JSON.stringify(error.response.data) : error.message;
        throw new Error(`Unbound API Error: ${msg}`);
    }
}

module.exports = { callLLM };
