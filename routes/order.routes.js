const express = require("express");
const router = express.Router();
const Order = require("../models/order.model");

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("items.productId");
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    const order = new Order({ items, totalAmount });
    await order.save();
    return res.status(201).json(order);
  } catch (err) {
    return res.status(400).json({ error: "Failed to create order" });
  }
});

module.exports = router;