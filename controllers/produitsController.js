const Produit = require('../models/produitModel');

exports.getProduits = async (req, res, next) => {
  try {
    const produits = await Produit.getAllProduits();
    res.json(produits);
  } catch (err) {
    next(err); // Passe au middleware d’erreur
  }
};

exports.getProduit = async (req, res, next) => {
  try {
    const produit = await Produit.getProduitById(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(produit);
  } catch (err) {
    next(err);
  }
};

exports.createProduit = async (req, res, next) => {
  try {
    const { nom, prix, categorie } = req.body;
    const produit = await Produit.createProduit(nom, prix, categorie);
    res.status(201).json(produit);
  } catch (err) {
    next(err);
  }
};

exports.updateProduit = async (req, res, next) => {
  try {
    const { nom, prix, categorie } = req.body;
    await Produit.updateProduit(req.params.id, nom, prix, categorie);
    res.json({ message: 'Produit mis à jour avec succès' });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduit = async (req, res, next) => {
  try {
    await Produit.deleteProduit(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
