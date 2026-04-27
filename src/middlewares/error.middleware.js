// Middleware de gestion des erreurs
// Ce middleware intercepte les erreurs envoyées par next(err)

const errorHandler = (err, req, res, next) => {
  console.error('Middleware d\'erreur:', err);
//récupération du code d'erreur
  const statusCode = err.statusCode || 500;
//récupération du message d'erreur
  const message = err.message || 'Erreur interne du serveur';
//récupération du code d'erreur
  const code = err.code || 'INTERNAL_ERROR';

//envoi de la réponse
  res.status(statusCode).json({
    message,
    code,
    ...(process.env.NODE_ENV === 'development' && { details: err.stack })
  });
};

module.exports = {
  errorHandler
};
