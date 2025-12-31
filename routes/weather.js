const express = require("express");
const axios = require("axios");

const router = express.Router();

const API_KEY = "611268b91674578e9b6c3d2c01cc57c5";   // <-- YOUR KEY
const CITY = "Pune";

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (error) {
    console.error("Weather API Error:", error?.response?.data || error);
    res.status(500).json({ message: "Weather API Failed" });
  }
});

module.exports = router;
