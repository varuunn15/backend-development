const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"],
    credentials: true
}))

/**
 * Routes
 */
const path = require("path");

const authRoutes = require("./routes/auth.routes")
const songRoutes = require("./routes/song.routes")

// Serve local mp3 files from the repo-level ./songs folder
app.use("/static/songs", express.static(path.join(__dirname, "../../songs")));

app.use("/api/auth", authRoutes)
app.use("/api/songs", songRoutes)


module.exports = app

