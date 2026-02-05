const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.UNBOUND_API_KEY;
const URL = 'https://api.getunbound.ai/v1/chat/completions';

console.log('Testing API Connection...');
console.log('URL:', URL);
console.log('Key (first 5 chars):', API_KEY ? API_KEY.substring(0, 5) : 'UNDEFINED');
console.log('Key Length:', API_KEY ? API_KEY.length : 0);

async function testConnection() {
    try {
        console.log('\n--- Attempt 1: Authorization: Bearer <KEY> ---');
        const response = await axios.post(
            URL,
            {
                model: 'kimi-k2p5',
                messages: [{ role: "user", content: "Hello" }]
            },
            {
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        console.log('Success! Response:', response.data);
    } catch (error) {
        console.log('Failed:', error.response ? error.response.data : error.message);

        // Try without Bearer prefix if it's a raw key
        // console.log('\n--- Attempt 2: Authorization: <KEY> ---');
        // ...
    }
}

testConnection();
