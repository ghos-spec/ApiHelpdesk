// Middleware de validation de corps de requête
// Utilise une fonction de validation qui renvoie `{ error, value }`.
const validateBody = (validator) => {
  return (req, res, next) => {
    const { error, value } = validator(req.body);
//vérification si une erreur de validation est survenue
    if (error) {
// Retourner les erreurs de validation au client
      return res.status(400).json({
        message: 'Validation des données échouée',
        code: 'VALIDATION_ERROR',
        details: error.details.map((detail) => ({
          message: detail.message,
          path: detail.path
        }))
      });
    }

// Remplacer les données du corps par les valeurs nettoyées
    req.body = value;
    next();
  };
};

module.exports = {
  validateBody
};
