const express = require('express');
const router = express.Router();

const produitController = require('../controllers/produitsController');
const authMiddleware = require('../middlewares/auth'); 

// --- PUBLIC ROUTES (Read access) ---
// GET /produits/ - Get all products
router.get('/', produitController.getProduits);

// GET /produits/:id - Get a single product by ID
router.get('/:id', produitController.getProduit);

// --- PROTECTED ROUTES (Write/Modification access) ---
// These routes require a valid JWT token in the Authorization header.

// POST /produits/ - Create a new product (Requires Authentication)
router.post('/', authMiddleware, produitController.createProduit);

// PUT /produits/:id - Update an existing product (Requires Authentication)
router.put('/:id', authMiddleware, produitController.updateProduit);

// DELETE /produits/:id - Delete a product (Requires Authentication)
router.delete('/:id', authMiddleware, produitController.deleteProduit);

module.exports = router;