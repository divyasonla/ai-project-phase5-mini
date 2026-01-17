// script.js
// हिंदी + English comments

// DOM elements for chatbot UI
const chatWindow = document.getElementById('chat-window');
const funFactBtn = document.getElementById('fun-fact-btn');
const jokeBtn = document.getElementById('joke-btn');
const motivationBtn = document.getElementById('motivation-btn');
const tipBtn = document.getElementById('tip-btn');
const journalForm = document.getElementById('journal-form');
const moodInput = document.getElementById('mood-input');


// Add a chat bubble to the chat window
function addBubble(text, sender = 'ai', loading = false) {
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble ' + (sender === 'user' ? 'user-bubble' : 'ai-bubble');
  if (loading && sender === 'ai') {
    // Show thinking emoji and spinner
    bubble.innerHTML = `🤔 <span>${text}</span> <span class="spinner"></span>`;
  } else {
    bubble.textContent = text;
  }
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return bubble;
}

// Show error as AI bubble
function showErrorBubble(msg = 'Error!') {
  addBubble(msg + ' ❌', 'ai');
}

// Fun Fact
funFactBtn.addEventListener('click', async () => {
  addBubble('Tell me a fun fact!', 'user');
  const loadingBubble = addBubble('Fetching fun fact', 'ai', true);
  try {
    const res = await fetch('/fun-fact');
    const data = await res.json();
    loadingBubble.remove();
    if (data.fact) {
      addBubble(data.fact, 'ai');
    } else {
      showErrorBubble('No fact found');
    }
  } catch {
    loadingBubble.remove();
    showErrorBubble('Could not fetch fun fact');
  }
});

// Journal Prompt (form submit)
journalForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const mood = moodInput.value.trim() || 'neutral';
  addBubble(`My mood: ${mood}`, 'user');
  moodInput.value = '';
  const loadingBubble = addBubble('Fetching journal prompt', 'ai', true);
  try {
    const res = await fetch('/journal-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mood })
    });
    const data = await res.json();
    loadingBubble.remove();
    if (data.prompt) {
      addBubble(data.prompt, 'ai');
    } else {
      showErrorBubble('No prompt found');
    }
  } catch {
    loadingBubble.remove();
    showErrorBubble('Could not fetch prompt');
  }
});

// Joke
jokeBtn.addEventListener('click', async () => {
  addBubble('Tell me a joke!', 'user');
  const loadingBubble = addBubble('Fetching joke', 'ai', true);
  try {
    const res = await fetch('/joke');
    const data = await res.json();
    loadingBubble.remove();
    if (data.joke) {
      addBubble(data.joke, 'ai');
    } else {
      showErrorBubble('No joke found');
    }
  } catch {
    loadingBubble.remove();
    showErrorBubble('Could not fetch joke');
  }
});

// Motivation
motivationBtn.addEventListener('click', async () => {
  addBubble('I need motivation!', 'user');
  const loadingBubble = addBubble('Fetching motivation', 'ai', true);
  try {
    const res = await fetch('/motivation');
    const data = await res.json();
    loadingBubble.remove();
    if (data.motivation) {
      addBubble(data.motivation, 'ai');
    } else {
      showErrorBubble('No motivation found');
    }
  } catch {
    loadingBubble.remove();
    showErrorBubble('Could not fetch motivation');
  }
});

// Tip of the Day
tipBtn.addEventListener('click', async () => {
  addBubble('Give me a tip of the day!', 'user');
  const loadingBubble = addBubble('Fetching tip', 'ai', true);
  try {
    const res = await fetch('/tip-of-the-day');
    const data = await res.json();
    loadingBubble.remove();
    if (data.tip) {
      addBubble(data.tip, 'ai');
    } else {
      showErrorBubble('No tip found');
    }
  } catch {
    loadingBubble.remove();
    showErrorBubble('Could not fetch tip');
  }
});