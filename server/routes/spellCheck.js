const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/", async (req, res) => {
  const { text } = req.body;

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Fix spelling mistakes:\n${text}`,
              },
            ],
          },
        ],
      },
    );

    const corrected = response.data.candidates?.[0]?.content?.parts?.[0]?.text;

    res.json({ correctedText: corrected });
  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
