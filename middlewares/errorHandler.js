function errorHandler(err, req, res, next) {
  console.error('Erreur détectée :', err.message);
  res.status(500).json({
    message: 'Erreur serveur',
    details: err.message
  });
}
module.exports = errorHandler;
