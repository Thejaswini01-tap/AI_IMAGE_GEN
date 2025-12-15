import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",

      n: 3 // generate 3 images
    });

    console.log("OpenAI response:", response);

    const imageUrls = response.data.map(img => img.url);
    res.json({ images: imageUrls });
  } catch (error) {
    console.error("OpenAI Error:", error);
    res.status(500).json({ error: error.message || "Image generation failed" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
