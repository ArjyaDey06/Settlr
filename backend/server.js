import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ai", async (req, res) => {
  try {
    const userMessage = req.body.message || "";

    /* ---------- Hugging Face AI ---------- */
    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: `You are Settlr AI, a real estate assistant in India.
User: ${userMessage}
Assistant:`
        })
      }
    );

    const hfData = await hfResponse.json();
    const reply =
      hfData?.[0]?.generated_text?.split("Assistant:").pop().trim() ||
      "Here are some options you might like.";

    /* ---------- CITY DETECTION (for map) ---------- */
    let city = "India";

    if (/bangalore/i.test(userMessage)) city = "Bangalore";
    else if (/hyderabad/i.test(userMessage)) city = "Hyderabad";
    else if (/pune/i.test(userMessage)) city = "Pune";

    /* ---------- PROPERTY LOGIC ---------- */
    let properties = [];

    if (/pg/i.test(userMessage)) {
      properties = [
        {
          id: Date.now(),
          title: "PG near Koramangala",
          rent: 9500,
          city,
          type: "PG",
          furnishing: "Fully Furnished",
          phone: "9876543210"
        }
      ];
    } else if (/1bhk|flat/i.test(userMessage)) {
      properties = [
        {
          id: Date.now(),
          title: "1BHK in Prime Area",
          rent: 18000,
          city,
          type: "Flat",
          furnishing: "Semi Furnished",
          phone: "9123456789"
        }
      ];
    } else {
      properties = [
        {
          id: Date.now(),
          title: "Budget Stay near Transit",
          rent: 8500,
          city,
          type: "Shared",
          furnishing: "Fully Furnished",
          phone: "9000012345"
        }
      ];
    }

    res.json({ reply, properties, city });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      reply: "AI failed. Please try again.",
      properties: [],
      city: "India"
    });
  }
});

app.listen(5000, () => {
  console.log("✅ Settlr backend running on http://localhost:5000");
});
