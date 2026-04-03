const mongoose = require('mongoose');
const Categorie = require('./categorie');
const scategorieSchema = new mongoose.Schema({
    nomscategorie: {
        type: String,
        required: true,
    },
    imagescategorie: {
        type: String,
        required: true
    },
    categorieID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categorie',
    }
}, {timestamps: true});
module.exports = mongoose.model('Scategorie', scategorieSchema);