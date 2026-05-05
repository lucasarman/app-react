const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/teste", (req, res) => {
  res.json({ mensagem: "Backend conectado " });
});

module.exports = app;
