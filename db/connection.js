const mongoose = require("mongoose");
require("dotenv").config(); // 

const db = process.env.MONGO_URI; 

mongoose
  .connect(db, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connection successful"))
  .catch((error) => console.log("❌ MongoDB connection error:", error.message));
