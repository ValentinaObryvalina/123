const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Раздаём статику (index.html и другие файлы внутри public/)
app.use(express.static(path.join(__dirname, "public")));

// "База данных" в памяти (в Docker это просто массив)
const bookings = [];

// =====================
// POST /api/booking
// =====================
app.post("/api/booking", (req, res) => {
  const { name, phone, service, date, comment } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({
      ok: false,
      message: "Укажите имя и телефон."
    });
  }

  const booking = {
    id: bookings.length + 1,
    name,
    phone,
    service: service || "Не указана",
    date: date || null,
    comment: comment || "",
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);
  console.log("Новая заявка:", booking);

  return res.json({
    ok: true,
    message: 'Спасибо, ${name}! Ваша заявка принята.'
  });
});

// =====================
// GET /api/booking (для теста)
// =====================
app.get("/api/booking", (req, res) => {
  res.json({
    ok: true,
    count: bookings.length,
    items: bookings
  });
});

// =====================
// Запуск сервера
// =====================
app.listen(PORT, () => {
  console.log(`Aurora Beauty backend запущен на http://localhost:${PORT}`);
});
