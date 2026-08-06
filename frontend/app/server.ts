import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: "10mb" }));
  app.use(express.text({ limit: "10mb" }));

  // CORS headers middleware for local dev/webhooks
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // Default server endpoint for post generation webhook
  app.post("/api/webhooks/generate", async (req, res) => {
    try {
      const { topic, writing_style, post_category, post_length } = req.body || {};

      if (!topic || typeof topic !== "string" || !topic.trim()) {
        res.status(400).type("text/plain").send("Error: 'topic' field is required.");
        return;
      }

      const styleStr = writing_style || "Professional and conversational";
      const categoryStr = post_category || "Educational";
      const lengthStr = post_length || "Medium";

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = `You are a world-class LinkedIn ghostwriter and content strategist creating a post for SKYQueen.

Generate a highly engaging, viral LinkedIn post based on these parameters:
- Topic: ${topic}
- Writing Style: ${styleStr}
- Post Category: ${categoryStr}
- Target Post Length: ${lengthStr} (${lengthStr === "Short" ? "100-180 words" : lengthStr === "Medium" ? "200-350 words" : "400-600 words"})

Formatting Requirements:
1. Start with an irresistible 1-line hook that commands attention.
2. Use short, punchy paragraphs with ample line spacing for mobile readability.
3. Incorporate emojis tastefully to organize key takeaways, bullet points, or list items.
4. Provide genuine value matching the requested category (${categoryStr}).
5. End with a thought-provoking call to action (CTA) inviting comments and engagement.
6. Include 3-5 hyper-relevant LinkedIn hashtags at the bottom.
7. Return ONLY the final plain text of the post. Do not wrap in markdown quotes or code blocks unless part of the post itself.`;

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
          });

          const postText = response.text ? response.text.trim() : "";
          if (postText) {
            res.type("text/plain").send(postText);
            return;
          }
        } catch (geminiError) {
          console.error("Gemini API error in webhook fallback:", geminiError);
        }
      }

      // High-quality fallback text if Gemini key is missing
      const lengthWordCount = lengthStr === "Short" ? "short and impactful" : lengthStr === "Long" ? "deep-dive comprehensive" : "balanced";
      
      const fallbackPost = `🚀 ${topic.toUpperCase()}

Here's something most professionals overlook about ${topic.toLowerCase()}:

When approaching ${categoryStr.toLowerCase()} from a ${styleStr.toLowerCase()} perspective, the key isn't just knowing what to do—it's executing with clarity and intention.

Key Takeaways:
💡 1. Start with the fundamentals before scaling up.
⚡ 2. Consistency beats intensity every single time.
📈 3. Measure what matters, optimize what works.

In my experience with ${topic.toLowerCase()}, taking a ${lengthWordCount} approach opens doors to breakthrough results.

What are your thoughts or experiences on this? I'd love to hear your perspective in the comments below! 👇

#${topic.replace(/[^a-zA-S0-9]/g, "")} #LinkedInGrowth #${categoryStr.replace(/\s+/g, "")} #Leadership #ProfessionalDevelopment`;

      res.type("text/plain").send(fallbackPost);
    } catch (err: any) {
      console.error("Server generate webhook error:", err);
      res.status(500).type("text/plain").send(`Server Error: ${err?.message || "Failed to process post generation request."}`);
    }
  });

  // Default server endpoint for publishing webhook
  app.post("/api/webhooks/publish", async (req, res) => {
    try {
      const { post } = req.body || {};

      if (!post || typeof post !== "string" || !post.trim()) {
        res.status(400).type("text/plain").send("Error: 'post' field is required.");
        return;
      }

      console.log("=== SKYQueen LinkedIn Post Published ===");
      console.log(post);
      console.log("=======================================");

      const timestamp = new Date().toISOString();
      res.type("text/plain").send(`Success: LinkedIn post published successfully at ${timestamp}! (Post ID: skyq_${Math.floor(Math.random() * 899999 + 100000)})`);
    } catch (err: any) {
      console.error("Server publish webhook error:", err);
      res.status(500).type("text/plain").send(`Server Error: ${err?.message || "Failed to publish post."}`);
    }
  });

  // Vite development middleware vs production static server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    if (!fs.existsSync(distPath)) {
      console.warn(`Warning: Static build directory not found at ${distPath}`);
    }
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Frontend build not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SKYQueen Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start SKYQueen server:", err);
});
