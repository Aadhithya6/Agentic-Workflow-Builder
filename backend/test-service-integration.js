const { callLLM } = require('./services/unboundService');
require('dotenv').config();

async function testService() {
    console.log('Testing unboundService.js integration...');
    try {
        const result = await callLLM('kimi-k2p5', 'Hello, this is a test.');
        console.log('Service Call Success!');
        console.log('Result:', result);
    } catch (error) {
        console.error('Service Call Failed:', error.message);
    }
}

testService();
