require("dotenv").config();
const express = require("express");
const cors = require("cors");
const router = require("./routes/index");
const PORT = process.env.PORT || 3000;

const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(cors());
app.use(express.urlencoded({ extended: true }));
router(app);

app.listen(PORT, "0.0.0.0", () =>
  console.log("Server running on port " + PORT)
);
