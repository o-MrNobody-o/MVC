const pool = require('../config/database'); // Assuming 'config/database' is the correct path

// --- READ Operations ---

async function getAllUsers() {
  // Matches getAllProduits
  const [rows] = await pool.query('SELECT * FROM users');
  return rows;
}

async function getUserById(id) {
  // Matches getProduitById
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0]; // Returns the user object or undefined
}

// --- Validation Operations (Helper function, often in Model) ---

async function getUserByEmail(email) {
  // Added helper for email validation from your original POST/PUT logic
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0]; // Returns the user object or undefined
}

// --- CREATE Operation ---

async function createUser(nom, email, age) {
  // Matches createProduit
  const [result] = await pool.query(
    'INSERT INTO users (nom, email, age) VALUES (?, ?, ?)',
    [nom, email, age]
  );
  // Return the new user object
  return { id: result.insertId, nom, email, age }; 
}

// --- UPDATE Operation ---

async function updateUser(id, nom, email, age) {
  // Matches updateProduit
  // NOTE: In the Controller, we'll handle setting updated fields only. 
  // The Model just executes the final update.
  await pool.query(
    'UPDATE users SET nom = ?, email = ?, age = ? WHERE id = ?',
    [nom, email, age, id]
  );
  // No return value needed, as per the Product Model
}

// --- DELETE Operation ---

async function deleteUser(id) {
  // Matches deleteProduit
  await pool.query('DELETE FROM users WHERE id = ?', [id]);
  // No return value needed, as per the Product Model
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail, // Exporting the helper for use in the Controller
  createUser,
  updateUser,
  deleteUser
};