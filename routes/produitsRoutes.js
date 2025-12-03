const express = require('express');
const router = express.Router();
const produitsController = require('../controllers/produitsController');

router.get('/', produitsController.getProduits);
router.get('/:id', produitsController.getProduit);
router.post('/', produitsController.createProduit);
router.put('/:id', produitsController.updateProduit);
router.delete('/:id', produitsController.deleteProduit);

module.exports = router;
