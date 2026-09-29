const express = require("express");
const router = express.Router();
const Category = require("../models/category.model");
const seedCategories = require("../data/categories");

router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    return res.json(categories);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch categories" });
  }
});

router.get("/:categoryId", async (req, res) => {
  try {
    const category = await Category.findById(req.params.categoryId);
    if (!category) return res.status(404).json({ error: "Category not found" });
    return res.json(category);
  } catch (err) {
    return res.status(400).json({ error: "Invalid category ID" });
  }
});

router.post("/seed", async (req, res) => {
  try {
    await Category.deleteMany({});
    const inserted = await Category.insertMany(seedCategories.map((name) => ({ name })));
    return res.status(201).json({ message: "Categories seeded", count: inserted.length });
  } catch (err) {
    return res.status(500).json({ error: "Seeding failed" });
  }
});

module.exports = router;