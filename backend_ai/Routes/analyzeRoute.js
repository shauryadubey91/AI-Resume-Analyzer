const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/analyze", async (req, res) => {
  try {
    const response = await axios.post("http://localhost:5000/analyze", {
      resume: req.body.resume,
      job_description: req.body.job_description
    });

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "AI error" });
  }
});

module.exports = router;