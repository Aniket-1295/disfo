require("dotenv").config();
const express = require("express");
const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const discussionRoutes = require("./routes/discussion.routes");
const mongoose = require("mongoose");
const cors=require("cors")

const DB_URI = process.env.DB_URI;

const app = express();

const PORT=process.env.PORT






mongoose
  .connect(DB_URI)
  .then(() => console.log("Connected to DB at", DB_URI))
  .catch((error) => console.log("Failed to connect to DB\n", error));

  const corsOptions = {
    origin: "http://localhost:3000", // ["http://localhost:8081", "http://localhost:3000"]
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
    credentials: true,
  };
app.use(cors(corsOptions))
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/discussion", discussionRoutes);

app.listen(PORT, () => {
  console.log("Server Listening at", PORT);
});
