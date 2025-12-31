const express = require("express");
const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await req.db.collection("products").find().toArray();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Product
router.post("/", async (req, res) => {
  try {
    await req.db.collection("products").insertOne(req.body);
    res.json({ message: "Product Added" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
