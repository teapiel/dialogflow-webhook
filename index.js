const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/webhook", (req, res) => {
  const intent = req.body.queryResult.intent.displayName;
  const query = req.body.queryResult.queryText.toLowerCase();
  let reply = "Xin lỗi, mình chưa hiểu câu hỏi.";

  if (intent === "math_solve") {
    let expr = query.replace(/[^0-9\+\-\*\/\(\)\.]/g, "");
    try {
      let result = eval(expr);
      reply = `Kết quả của ${expr} là ${result}`;
    } catch (e) {
      reply = "Xin lỗi, mình không tính được phép toán đó 😅";
    }
  } else if (intent === "it_question") {
    if (query.includes("biến")) {
      reply = "Trong tin học, biến (variable) là vùng nhớ lưu dữ liệu.";
    } else if (query.includes("vòng lặp")) {
      reply = "Vòng lặp (loop) cho phép lặp lại lệnh nhiều lần, ví dụ for, while.";
    } else {
      reply = "Bạn có thể hỏi về 'biến', 'vòng lặp'...";
    }
  } else if (intent === "english_question") {
    if (query.includes("hello")) {
      reply = "Hello = Xin chào";
    } else if (query.includes("apple")) {
      reply = "Apple = Quả táo";
    } else {
      reply = "Bạn hãy thử hỏi những từ cơ bản như 'Hello' hoặc 'Apple'.";
    }
  }

  res.json({ fulfillmentText: reply });
});

app.listen(3000, () => console.log("🚀 Webhook server chạy tại cổng 3000"));
