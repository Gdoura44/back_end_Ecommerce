const express = require("express");
const router = express.Router();
const Article = require("../models/article");
const Scategorie = require("../models/scategorie");
const {verifyToken} =require("../middleware/verifytoken")

// afficher la liste des articles par page
router.get("/pagination", verifyToken, async (req, res) => {
  const page = req.query.page || 1; // Current page
  const limit = req.query.limit || 5; // Number of items per page
  // Calculez le nombre d'éléments à sauter (offset)
  const offset = (page - 1) * limit;
  try {
    // Effectuez la requête à votre source de données en utilisant les paramètres de pagination

    const articlesTot = await Article.countDocuments();
    const articles = await Article.find({}, null, { sort: { _id: -1 } })
      .skip(offset)
      .limit(limit);
    res.status(200).json({ articles: articles, tot: articlesTot });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});
// Create a new article
router.post("/", async (req, res) => {
  try {
    const {
      reference,
      designation,
      prix,
      marque,
      qtestock,
      imageart,
      scategorieID,
    } = req.body;
    const newArticle = new Article({
      reference,
      designation,
      prix,
      marque,
      qtestock,
      imageart,
      scategorieID,
    });
    const savedArticle = await newArticle.save();
    res.status(201).json(savedArticle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Get all articles
router.get("/", async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Get an article by ID
router.get("/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// chercher un article par s/cat
router.get("/scat/:scategorieID", async (req, res) => {
  try {
    const art = await Article.find({
      scategorieID: req.params.scategorieID,
    }).exec();
    res.status(200).json(art);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});
// chercher un article par cat
router.get("/cat/:categorieID", async (req, res) => {
  try {
    // Recherche des sous-catégories correspondant à la catégorie donnée
    const sousCategories = await Scategorie.find({
      categorieID: req.params.categorieID,
    }).exec();

    // Initialiser un tableau pour stocker les identifiants des sous-catégories trouvées

    const sousCategorieIDs = sousCategories.map((scategorie) => scategorie._id);
    // Recherche des articles correspondant aux sous-catégories trouvées
    const articles = await Article.find({
      scategorieID: { $in: sousCategorieIDs },
    }).exec();
    res.status(200).json(articles);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});
// Update an article
router.put("/:id", async (req, res) => {
  try {
    const {
      reference,
      designation,
      prix,
      marque,
      qtestock,
      imageart,
      scategorieID,
    } = req.body;
    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      {
        reference,
        designation,
        prix,
        marque,
        qtestock,
        imageart,
        scategorieID,
      },
      { new: true },
    );
    if (!updatedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(updatedArticle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Delete an article
router.delete("/:id", async (req, res) => {
  try {
    const deletedArticle = await Article.findByIdAndDelete(req.params.id);
    if (!deletedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json({ message: "Article deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
