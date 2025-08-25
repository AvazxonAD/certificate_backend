const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Db } = require("./db/index");
const errorHandler = require("./middleware/errorHandler");
require("colors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(errorHandler);

const startServer = async () => {
  try {
    await Db.connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`.bgBlue);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
