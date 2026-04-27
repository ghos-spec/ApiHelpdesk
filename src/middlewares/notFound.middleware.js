// Middleware pour gérer les routes non trouvées
//  placé après les routes définies.
const notFoundHandler = (req, res) => {
  res.status(404).json({
    message: 'Route non trouvée',
    code: 'ROUTE_NOT_FOUND',
    path: req.path,
    method: req.method
  });
};

module.exports = {
  notFoundHandler
};
