const pool = require('../config/database'); 
// Assuming 'bcryptjs' is installed: npm install bcryptjs

// --- READ Operations ---

async function getAllUsers() {
  // IMPORTANT: Never select the password_hash when fetching all users.
  const [rows] = await pool.query('SELECT id, nom, email, age FROM users');
  return rows;
}

async function getUserById(id) {
  const [rows] = await pool.query('SELECT id, nom, email, age FROM users WHERE id = ?', [id]);
  return rows[0]; 
}

// Helper for general validation (does not return password hash)
async function getUserByEmail(email) {
  const [rows] = await pool.query('SELECT id, nom, email, age FROM users WHERE email = ?', [email]);
  return rows[0]; 
}

// --- NEW HELPER FOR LOGIN ---
// This function explicitly selects the password_hash for comparison during login.
async function getUserByEmailWithPassword(email) {
    // Note: We MUST alias the password_hash column to 'password'
    // to match how you used 'user.password' in your login function.
    const [rows] = await pool.query('SELECT id, nom, email, age, password_hash AS password FROM users WHERE email = ?', [email]);
    return rows[0];
}
// ---------------------------

// --- CREATE Operation (UPDATED) ---
// Now accepts the hashed password from the Controller
async function createUser(nom, email, age, password_hash) { 
  const [result] = await pool.query(
    'INSERT INTO users (nom, email, age, password_hash) VALUES (?, ?, ?, ?)',
    [nom, email, age, password_hash]
  );
  // Return the new user object without the hash
  return { id: result.insertId, nom, email, age }; 
}

// ... (updateUser and deleteUser remain the same) ...

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  getUserByEmailWithPassword, // <-- NEW
  createUser
};