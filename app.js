
let reminders = [];

function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-IN';
  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("spokenText").innerText = "You said: " + transcript;
    respondToVoice(transcript.toLowerCase());
  };
  recognition.start();
}

function speak(text) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  synth.speak(utterance);
}

function respondToVoice(text) {
  let response = "";
  const today = new Date();

  if (text.includes("weather")) {
    response = "I can't access weather data right now, but don't forget your umbrella just in case!";
  } else if (text.includes("news")) {
    response = "Today's top news: Stay healthy and smile more!";
  } else if (text.includes("day")) {
    response = "Today is " + today.toLocaleDateString('en-IN', { weekday: 'long' });
  } else if (text.includes("good morning")) {
    response = "Good morning! Don't forget to take your medicines and drink water!";
  } else {
    response = "Sorry, I didn't understand that. Try asking about the day, weather, or news.";
  }

  document.getElementById("responseText").innerText = response;
  speak(response);
}

function setReminder() {
  const time = document.getElementById("reminderTime").value;
  const message = document.getElementById("reminderMsg").value;
  if (time && message) {
    reminders.push({ time, message, triggered: false });
    updateReminderList();
    alert("Reminder set for " + time);
  }
}

function updateReminderList() {
  const list = document.getElementById("reminderList");
  list.innerHTML = "";
  reminders.forEach((r, i) => {
    const li = document.createElement("li");
    li.innerText = r.time + " – " + r.message;
    list.appendChild(li);
  });
}

setInterval(() => {
  const now = new Date();
  const currentTime = now.toTimeString().slice(0, 5);
  reminders.forEach(reminder => {
    if (reminder.time === currentTime && !reminder.triggered) {
      alert("Reminder: " + reminder.message);
      speak("Reminder: " + reminder.message);
      reminder.triggered = true;
    }
  });
}, 60000);

// Memory Game
let cardValues = [];
let flippedCards = [];
let matchedCards = [];
let score = 0;
let level = 1;

function generateCards(level) {
  const board = document.getElementById("gameBoard");
  board.innerHTML = "";
  const numPairs = level + 2;
  let values = [];
  for (let i = 1; i <= numPairs; i++) {
    values.push(i, i);
  }
  values = values.sort(() => 0.5 - Math.random());
  cardValues = values;
  matchedCards = [];
  flippedCards = [];
  score = 0;
  updateStats();

  values.forEach((value, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.dataset.index = index;
    div.onclick = () => flipCard(div, value);
    board.appendChild(div);
  });
}

function flipCard(card, value) {
  const index = card.dataset.index;
  if (flippedCards.includes(index) || matchedCards.includes(index)) return;

  card.innerText = value;
  flippedCards.push(index);

  if (flippedCards.length === 2) {
    const first = flippedCards[0];
    const second = flippedCards[1];
    const firstCard = document.querySelector(`.card[data-index='${first}']`);
    const secondCard = document.querySelector(`.card[data-index='${second}']`);
    if (cardValues[first] === cardValues[second]) {
      matchedCards.push(first, second);
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      score += 10;
    } else {
      setTimeout(() => {
        firstCard.innerText = "";
        secondCard.innerText = "";
      }, 800);
    }
    flippedCards = [];
    updateStats();

    if (matchedCards.length === cardValues.length) {
      speak("Well done! Moving to next level.");
      level++;
      setTimeout(() => generateCards(level), 1000);
    }
  }
}

function updateStats() {
  document.getElementById("score").innerText = score;
  document.getElementById("level").innerText = level;
}

function startGame() {
  level = 1;
  generateCards(level);
}

window.onload = startGame;
