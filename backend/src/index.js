require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const { startScheduler, createNewArticle } = require('./services/articleJob');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 1️ Init DB
const initDB = async () => {
  try {
    console.log("Checking database...");
    await pool.query(`
      CREATE TABLE IF NOT EXISTS articles (
        id SERIAL PRIMARY KEY,
        title TEXT,
        content TEXT,
        date TEXT
      )
    `);
    console.log("Database is ready.");
  } catch (err) {
    console.error("DB Init Error:", err.message);
  }
};

// 2️ API Routes
app.get('/articles/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM articles WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Article not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/articles', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM articles ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/trigger', async (req, res) => {
  console.log("Manual article generation triggered.");
  await createNewArticle();
  res.json({ status: "Article generation triggered" });
});

// 3️ Start server AFTER DB init
initDB().then(() => {
 app.listen(PORT, async () => {
  console.log(` Server running on ${PORT}`);
  
  setTimeout(async () => {
      await initDB();
      startScheduler(); 
  }, 5000);
});
});
