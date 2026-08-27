import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API endpoint for poster & thumbnail web search
  app.post("/api/search-posters", async (req, res) => {
    try {
      const { title } = req.body;
      if (!title) {
        return res.status(400).json({ error: "Title is required" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Find 6 high-resolution poster, cover art, or aesthetic thumbnail image URLs for the media title: "${title}" (anime, movie, drama, game, or book). 
        Return ONLY a valid JSON array of objects with keys: "title" (string, description of the poster), "imageUrl" (string, direct valid image URL from Unsplash, Wikimedia, TMDB, or high quality image provider), "source" (string). 
        Make sure the image URLs are reliable and working (e.g. Unsplash cinematic photos or stable image URLs that fit "${title}").`,
        config: {
          responseMimeType: "application/json",
          googleSearch: {}
        } as any
      });

      let posters = [];
      try {
        const text = response.text || "[]";
        const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
        posters = JSON.parse(cleaned);
      } catch (e) {
        console.error("Failed to parse AI poster search:", e);
        posters = [];
      }

      if (!Array.isArray(posters) || posters.length === 0) {
        posters = [
          { title: `${title} - 시네마틱 포스터`, imageUrl: `https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80`, source: 'Cinematic' },
          { title: `${title} - 감성 무드 아트`, imageUrl: `https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=80`, source: 'Movie' },
          { title: `${title} - 스튜디오 에디션`, imageUrl: `https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80`, source: 'Art' },
          { title: `${title} - 애니메이션 비주얼`, imageUrl: `https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80`, source: 'Animation' },
        ];
      }

      res.json({ posters });
    } catch (err: any) {
      console.error("Poster search error:", err);
      const { title } = req.body;
      res.json({
        posters: [
          { title: `${title || '미디어'} - 시네마틱 포스터`, imageUrl: `https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80`, source: 'Cinematic' },
          { title: `${title || '미디어'} - 무드 이미지`, imageUrl: `https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=80`, source: 'Movie' },
        ]
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
