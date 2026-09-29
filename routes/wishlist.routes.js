const express = require("express");
const router = express.Router();
const Wishlist = require("../models/wishlist.model");

router.get("/", async (req, res) => {
  try {
    const items = await Wishlist.find().populate("productId");
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch wishlist" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { productId } = req.body;
    const item = new Wishlist({ productId });
    await item.save();
    return res.status(201).json(item);
  } catch (err) {
    return res.status(400).json({ error: "Failed to add wishlist item" });
  }
});

module.exports = router;