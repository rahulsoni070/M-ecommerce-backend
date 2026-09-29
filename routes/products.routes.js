const express = require("express");
const router = express.Router();
const Product = require("../models/product.model");
const seedProducts = require("../data/products");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    return res.json(products);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.get("/:productId", async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json(product);
  } catch (err) {
    return res.status(400).json({ error: "Invalid product ID" });
  }
});

router.post("/seed", async (req, res) => {
  try {
    await Product.deleteMany({});
    const inserted = await Product.insertMany(seedProducts);
    return res.status(201).json({ message: "Products seeded", count: inserted.length });
  } catch (err) {
    return res.status(500).json({ error: "Seeding failed" });
  }
});

module.exports = router;