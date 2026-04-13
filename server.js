const express = require("express");
const app = express();

// ✅ CORS без установки пакетов
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST");
  next();
});

app.use(express.json());

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  let reply = "Напишите ваш вопрос 😊";

  if (message.toLowerCase().includes("цена")) {
    reply = "Напишите в личные сообщения, подберём лучший вариант 🚗";
  } else if (message.toLowerCase().includes("машина")) {
    reply = "Какая машина интересует? Подберём под ваш бюджет 💰";
  } else if (message.toLowerCase().includes("привет")) {
    reply = "Привет! Чем могу помочь?";
  }

  res.json({ reply });
});

app.get("/", (req, res) => {
  res.send("Bot is running 🚀");
});

app.listen(3000, () => console.log("Server started"));
