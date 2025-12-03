const pool = require('../config/database');

async function getAllProduits() {
  const [rows] = await pool.query('SELECT * FROM produits');
  return rows;
}

async function getProduitById(id) {
  const [rows] = await pool.query('SELECT * FROM produits WHERE id = ?', [id]);
  return rows[0];
}

async function createProduit(nom, prix, categorie) {
  const [result] = await pool.query(
    'INSERT INTO produits (nom, prix, categorie) VALUES (?, ?, ?)',
    [nom, prix, categorie]
  );
  return { id: result.insertId, nom, prix, categorie };
}

async function updateProduit(id, nom, prix, categorie) {
  await pool.query(
    'UPDATE produits SET nom = ?, prix = ?, categorie = ? WHERE id = ?',
    [nom, prix, categorie, id]
  );
}

async function deleteProduit(id) {
  await pool.query('DELETE FROM produits WHERE id = ?', [id]);
}

module.exports = {
  getAllProduits,
  getProduitById,
  createProduit,
  updateProduit,
  deleteProduit
};
