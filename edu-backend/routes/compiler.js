import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/", async (req, res) => {
  const { code, language, versionIndex, stdin } = req.body;

  try {
    const response = await axios.post("https://api.jdoodle.com/v1/execute", {
      clientId: process.env.JDOODLE_CLIENT_ID,
      clientSecret: process.env.JDOODLE_CLIENT_SECRET,
      script: code,
      language,
      versionIndex: versionIndex || "0",
      stdin,
    });

    res.json({ output: response.data.output });
  } catch (error) {
    console.error("JDoodle Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to execute code" });
  }
});

export default router;
