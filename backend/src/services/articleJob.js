const cron = require('node-cron');
const pool = require('../db');
const { generateArticleContent } = require("../aiClient");

const createNewArticle = async () => {
  console.log("createNewArticle() STARTED");

  try {
    const { title, content } = await generateArticleContent();
    const date = new Date().toISOString();

    console.log("Inserting article:", title);

    const result = await pool.query(
      "INSERT INTO articles (title, content, date) VALUES ($1, $2, $3) RETURNING id",
      [title, content, date]
    );

    console.log(`New article added: ${title} (ID: ${result.rows[0].id})`);
  } catch (err) {
    console.error("Article Job Error:", err.message);
    console.error("Full error:", err);
  }
};

const startScheduler = () => {
  console.log("Article Scheduler Started");

  console.log("Running immediate test...");
  createNewArticle();

  const job = cron.schedule('59 23 * * *', async () => {
    console.log("Generating a new article...");
    await createNewArticle();
  });

  console.log("Cron job started:", job.running);
};

module.exports = { startScheduler };
