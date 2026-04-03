const express = require("express");
const router = express.Router();
// Import the Categorie model
const Categorie = require("../models/categorie");

// Create a new category
router.post("/", async (req, res) => {
  try {
    const { nomcategorie, imagecategorie } = req.body;
    const newCategorie = new Categorie({ nomcategorie, imagecategorie });
    const savedCategorie = await newCategorie.save();
    res.status(201).json(savedCategorie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Get all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Categorie.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Get a category by ID
router.get("/:id", async (req, res) => {
  try {
    const categorie = await Categorie.findById(req.params.id);
    if (!categorie) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json(categorie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Update a category
router.put("/:id", async (req, res) => {
  try {
    const { nomcategorie, imagecategorie } = req.body;
    const updatedCategorie = await Categorie.findByIdAndUpdate(
      req.params.id,
      { nomcategorie, imagecategorie },
      { new: true },
    );
    if (!updatedCategorie) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json(updatedCategorie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Delete a category
router.delete("/:id", async (req, res) => {
  try {
    const deletedCategorie = await Categorie.findByIdAndDelete(req.params.id);
    if (!deletedCategorie) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
