const express = require('express');
const router = express.Router();

const userController = require('../controllers/usersController');
const authController = require('../controllers/authController'); 
const authMiddleware = require('../middlewares/auth'); 

// --- Authentication Routes (Public) ---

// THIS DEFINES THE POST /register ROUTE AND FIXES YOUR ERROR
router.post('/register', authController.register); 

// POST /api/users/login
router.post('/login', authController.login);

// --- Protected CRUD Routes (Requires JWT) ---
// Note: We use the correct userController for these, but authMiddleware protects them.
router.get('/', authMiddleware, userController.getUsers); 
router.get('/:id', authMiddleware, userController.getUser);
router.post('/', authMiddleware, userController.createUser);
router.put('/:id', authMiddleware, userController.updateUser);
router.delete('/:id', authMiddleware, userController.deleteUser);

module.exports = router;