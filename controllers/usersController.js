const User = require('../models/userModel'); // Matches require('../models/produitModel')

// GET /users - Get all users
exports.getUsers = async (req, res, next) => {
  // Matches exports.getProduits
  try {
    const users = await User.getAllUsers();
    res.json(users);
  } catch (err) {
    // console.error(e); -> Logged by global error handler
    next(err); 
  }
};

// GET /users/:id - Get a user by ID
exports.getUser = async (req, res, next) => {
  // Matches exports.getProduit
  try {
    const userId = req.params.id;
    const user = await User.getUserById(userId);

    // From your old code: if (rows.length === 0) return res.status(404).json({message : 'User dosenot exist'});
    if (!user) {
      return res.status(404).json({ message: 'User does not exist' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// POST /users - Create a new user
exports.createUser = async (req, res, next) => {
  // Matches exports.createProduit
  try {
    const { nom, email, age } = req.body;

    // From your old code: Basic validation
    if (!nom || !email) {
      return res.status(400).json({ message: 'Missing required fields (nom, email)' });
    }

    // From your old code: Check if email is already used
    const existingUser = await User.getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: 'This email is already used' });
    }

    const newUser = await User.createUser(nom, email, age);
    // Matches the 201 status code from the Product Controller
    res.status(201).json({ 'new user added with the id': newUser.id, ...newUser });
  } catch (err) {
    // console.error(e); -> Logged by global error handler
    next(err);
  }
};

// PUT /users/:id - Update a user
exports.updateUser = async (req, res, next) => {
  // Matches exports.updateProduit
  try {
    const userId = req.params.id;
    const { nom, email, age } = req.body;

    // From your old code: Verify the user exists
    const current = await User.getUserById(userId);
    if (!current) {
      return res.status(404).json({ message: 'User does not exist' });
    }

    // From your old code: Verify email isn't used by another user
    if (email && email !== current.email) {
      const emailConflict = await User.getUserByEmail(email);
      if (emailConflict) {
        return res.status(409).json({ message: 'This email is already used by another user' });
      }
    }
    
    // From your old code: Apply partial update logic
    const updatedNom = nom !== undefined ? nom : current.nom;
    const updatedEmail = email !== undefined ? email : current.email;
    const updatedAge = age !== undefined ? age : current.age;

    await User.updateUser(userId, updatedNom, updatedEmail, updatedAge);
    
    res.json({ message: 'Update success' });
  } catch (err) {
    // console.error(e); -> Logged by global error handler
    next(err);
  }
};

// DELETE /users/:id - Delete a user
exports.deleteUser = async (req, res, next) => {
  // Matches exports.deleteProduit
  try {
    const userId = req.params.id;
    
    // Check if user exists before attempting to delete (based on your old code)
    const user = await User.getUserById(userId);
    if (!user) {
      // Your old code returned 'user dose not exit', we'll use a 404/410 status for clarity
      return res.status(410).json({ message: 'User does not exist or has already been deleted' }); 
    }

    await User.deleteUser(userId);
    // Matches the 204 status code from the Product Controller
    res.status(204).send();
  } catch (err) {
    // console.error(e); -> Logged by global error handler
    next(err);
  }
};