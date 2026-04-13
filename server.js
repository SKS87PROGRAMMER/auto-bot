const express = require("express");
const app = express();

app.use(express.json());

// CORS (чтобы работало везде)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

// API чат
app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  let reply = "Напишите ваш вопрос 😊";

  if (message.toLowerCase().includes("цена")) {
    reply = "Напишите в личные сообщения 🚗";
  } else if (message.toLowerCase().includes("машина")) {
    reply = "Какая машина интересует?";
  } else if (message.toLowerCase().includes("привет")) {
    reply = "Привет! Чем могу помочь?";
  }

  res.json({ reply });
});

// 👉 ВАЖНО: страница чата
app.get("/", (req, res) => {
  res.send(`
    <div style="font-family:sans-serif;padding:10px">
      <h3>Чат</h3>
      <div id="messages" style="height:200px;overflow:auto;border:1px solid #ccc;margin-bottom:10px;padding:5px"></div>
      
      <input id="input" placeholder="Напишите сообщение..." style="width:70%;">
      <button onclick="send()">Отправить</button>

      <script>
        async function send() {
          const input = document.getElementById("input");
          const text = input.value;

          document.getElementById("messages").innerHTML += "<div>Вы: " + text + "</div>";

          const res = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: text })
          });

          const data = await res.json();

          document.getElementById("messages").innerHTML += "<div>Бот: " + data.reply + "</div>";
          input.value = "";
        }
      </script>
    </div>
  `);
});

app.listen(3000, () => console.log("Server started"));
