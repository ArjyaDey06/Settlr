import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ai", async (req, res) => {
  const { message } = req.body;

  const prompt = `
You are an AI assistant for a rental platform in India called Settlr.

User message: "${message}"

Respond in JSON ONLY with this format:
{
  "reply": "string",
  "properties": [
    {
      "id": number,
      "title": "string",
      "rent": number,
      "city": "string",
      "type": "PG or Flat",
      "furnishing": "Fully Furnished / Semi Furnished / Unfurnished",
      "phone": "string"
    }
  ]
}

If insufficient info, ask a clarifying question and return empty properties array.
`;

  try {
    const hfRes = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: prompt
        })
      }
    );

    const data = await hfRes.json();

    // VERY IMPORTANT: models return text, not JSON
    const text = data[0]?.generated_text || "";
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");

    const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      reply: "Something went wrong. Please try again.",
      properties: []
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
