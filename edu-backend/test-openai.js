// scripts/testOpenAI.js

import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const test = async () => {
  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say hello from API" }],
    });
    console.log("✅ API Response:", completion.choices[0].message);
  } catch (err) {
    console.error("❌ OpenAI Test Error:", err.response?.data || err.message);
  }
};

test();