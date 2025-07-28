const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function testOpenAI() {
  try {
    console.log('Testing OpenAI API...');
    console.log('API Key:', process.env.OPENAI_API_KEY ? 'Set' : 'Not set');
    
    const resp = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      temperature: 0.9,
      max_tokens: 1000,
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: 'Hello' }
      ]
    });
    
    console.log('Success! Response:', resp.choices[0].message.content);
  } catch (err) {
    console.error('Error:', err.message);
    console.error('Error details:', err);
  }
}

testOpenAI(); 