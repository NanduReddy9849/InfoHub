// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// WEATHER endpoint (mocked for demo)
app.get('/api/weather', (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: 'City name is required' });

  const sampleData = {
    city,
    tempC: Math.floor(Math.random() * 10) + 25,
    description: 'Clear sky (mocked data)',
  };
  return res.json(sampleData);
});

// CONVERTER endpoint (mocked)
app.get('/api/convert', (req, res) => {
  const { from, to, amount } = req.query;
  if (!from || !to || !amount) return res.status(400).json({ error: 'from,to,amount required' });

  // simple mocked exchange rates (INR -> USD/EUR)
  const rates = { USD: 0.012, EUR: 0.011 };
  const rate = rates[to.toUpperCase()] || 0.01;
  const result = Number(amount) * rate;
  res.json({ from, to, amount: Number(amount), rate, result });
});

// QUOTE endpoint (simple)
const quotes = [
  "Don’t watch the clock; do what it does. Keep going. — Sam Levenson",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "Start where you are. Use what you have. Do what you can. — Arthur Ashe"
];
app.get('/api/quote', (req, res) => {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: q });
});

app.get('/', (req, res) => res.send('✅ InfoHub Server is running!'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Your existing API routes here...

// Serve React build in production
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../client/dist")));

app.get("*", (_, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
