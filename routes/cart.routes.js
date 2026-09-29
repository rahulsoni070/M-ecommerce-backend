const express = require("express");
const router = express.Router();
const Cart = require("../models/cart.model");

router.get("/", async (req, res) => {
  try {
    const items = await Cart.find().populate("productId");
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch cart" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const item = new Cart({ productId, quantity: quantity || 1 });
    await item.save();
    return res.status(201).json(item);
  } catch (err) {
    return res.status(400).json({ error: "Failed to add cart item" });
  }
});

module.exports = router;