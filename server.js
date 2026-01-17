// server.js
// Express server for AI Companion Hub
// हिंदी + English comments

require('dotenv').config(); // .env से API key लोड करें
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve frontend

// Gemini API helper function
async function callGemini(prompt) {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );
    // Gemini का जवाब निकालें
    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    // Error log करें
    console.error('Gemini API error:', error.response ? error.response.data : error.message);
    throw new Error('Gemini API failed');
  }
}

// 1. Fun Fact Endpoint
app.get('/fun-fact', async (req, res) => {
  try {
    const prompt = "Generate one random fun fact in one sentence.";
    const fact = await callGemini(prompt);
    res.json({ fact });
  } catch {
    res.status(500).json({ error: 'Could not fetch fun fact.' });
  }
});

// 2. Journal Prompt Endpoint
app.post('/journal-prompt', async (req, res) => {
  const mood = req.body.mood || 'neutral';
  try {
    const prompt = `Write a short, encouraging journal prompt for someone feeling ${mood}.`;
    const journalPrompt = await callGemini(prompt);
    res.json({ prompt: journalPrompt });
  } catch {
    res.status(500).json({ error: 'Could not fetch journal prompt.' });
  }
});

// 3. Joke Endpoint
app.get('/joke', async (req, res) => {
  try {
    const prompt = "Tell me a short, clean joke.";
    const joke = await callGemini(prompt);
    res.json({ joke });
  } catch {
    res.status(500).json({ error: 'Could not fetch joke.' });
  }
});

// 4. Motivation Endpoint
app.get('/motivation', async (req, res) => {
  try {
    const prompt = "Share a short motivational quote.";
    const motivation = await callGemini(prompt);
    res.json({ motivation });
  } catch {
    res.status(500).json({ error: 'Could not fetch motivation.' });
  }
});

// 5. Tip of the Day Endpoint
app.get('/tip-of-the-day', async (req, res) => {
  try {
    const prompt = "Give a helpful life or study tip of the day.";
    const tip = await callGemini(prompt);
    res.json({ tip });
  } catch {
    res.status(500).json({ error: 'Could not fetch tip.' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});