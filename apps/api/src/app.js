const express = require("express");
const cors = require("cors");
const path = require("path");
const { env } = require("./config/env");

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json({ limit: "2mb" }));

// serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/health", (req, res) => res.json({ ok: true }));

module.exports = { app };