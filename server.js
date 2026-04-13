const express = require("express");
const cors = require("cors"); // 👈 добавили

const app = express();

app.use(cors()); // 👈 ЭТО КЛЮЧЕВОЕ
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
