const express = require("express");
const router = express.Router();
const scategorie = require("../models/scategorie");
// Create a new subcategory
router.post("/", async (req, res) => {
  try {
    const { nomscategorie, imagescategorie, categorieID } = req.body;
    const newScategorie = new scategorie({
      nomscategorie,
      imagescategorie,
      categorieID: categorieID,
    });
    const savedScategorie = await newScategorie.save();
    res.status(201).json(savedScategorie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Get all subcategories
router.get("/", async (req, res) => {
  try {
    const scategories = await scategorie.find().populate("categorieID");
    res.json(scategories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Get a subcategory by ID
router.get("/:id", async (req, res) => {
  try {
    const scategorie = await scategorie
      .findById(req.params.id)
      .populate("categorieID");
    if (!scategorie) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.json(scategorie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Update a subcategory
router.put("/:id", async (req, res) => {
  try {
    const { nomscategorie, imagescategorie, categorieID } = req.body;
    const updatedScategorie = await scategorie
      .findByIdAndUpdate(
        req.params.id,
        { nomscategorie, imagescategorie, categorieID: categorieID },
        { new: true },
      )
      .populate("categorieID");
    if (!updatedScategorie) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.json(updatedScategorie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Delete a subcategory
router.delete("/:id", async (req, res) => {
  try {
    const deletedScategorie = await scategorie.findByIdAndDelete(req.params.id);
    if (!deletedScategorie) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.json({ message: "Subcategory deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
