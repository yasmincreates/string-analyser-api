const express = require("express");
const cors = require("cors");
const stringRoutes = require("./routes/stringRoutes");
const errorHandler = require("./middleware/errorHandler");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "String Analyser API",
    version: "1.0.0",
    endpoints: {
      create: "POST /strings",
      getAll: "GET /strings",
      getOne: "GET /strings/:value",
      filter: "GET /strings?is_palindrome=true",
      naturalLanguage: "GET /strings/filter-by-natural-language",
      delete: "DELETE /strings/:value",
    },
  });
});

app.use("/strings", stringRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
