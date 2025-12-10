require("dotenv").config();

console.log("✅ HF_TOKEN at runtime:", process.env.HF_TOKEN);
const OpenAI = require("openai");


let client = null;

if (process.env.HF_TOKEN) {
  client = new OpenAI({
    baseURL: "https://router.huggingface.co/v1",
    apiKey: process.env.HF_TOKEN,
  });
  console.log(" HF_TOKEN detected, AI enabled");
} else {
  console.warn(" HF_TOKEN missing! Using backup content only.");
}

const backupTitles = [
  "5 Motive să folosești Docker în 2025",
  "De ce Node.js este regele Backend-ului",
  "Cum să securizezi o aplicație React",
  "Top 3 extensii VS Code pentru programatori",
  "Docker vs Kubernetes: Ce să alegi?"
];

const backupContents = [
  "Docker simplifică deployment-ul. Containerele sunt ușoare și rapide.",
  "Node.js unifică frontend-ul și backend-ul folosind JavaScript peste tot.",
  "Securitatea începe cu HTTPS și variabile de mediu protejate.",
  "ESLint și Prettier sunt obligatorii pentru un cod curat.",
  "Docker Compose este perfect pentru start-up-uri. Kubernetes este pentru giganți."
];

const generateArticleContent = async () => {
  try {
    if (!client) throw new Error("HF_TOKEN missing");

    console.log(" AI is thinking (via HuggingFace Router)...");

    const titleCompletion = await client.chat.completions.create({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "user", content: "Write a catchy tech blog post title about Docker. Do not use quotes." }
      ],
      max_tokens: 50,
    });

    const rawTitle =
      titleCompletion?.choices?.[0]?.message?.content;

    if (!rawTitle) {
      throw new Error("Empty title from AI");
    }

    const title = rawTitle.trim();

    const contentCompletion = await client.chat.completions.create({
     model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "user", content: `Write a short blog post paragraph about: ${title}` }
      ],
      max_tokens: 200,
    });

    const rawContent =
      contentCompletion?.choices?.[0]?.message?.content;

    if (!rawContent) {
      throw new Error("Empty content from AI");
    }

    const content = rawContent.trim();

    return { title, content };

  } catch (error) {
    console.error(" AI Error (Using Backup):", error.message);

    const randomIndex = Math.floor(Math.random() * backupTitles.length);
    return {
      title: backupTitles[randomIndex],
      content: backupContents[randomIndex],
    };
  }
};

module.exports = { generateArticleContent };
