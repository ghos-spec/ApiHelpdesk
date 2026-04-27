// Importation des middlewares
const { validateBody } = require('./validation.middleware');
const { errorHandler } = require('./error.middleware');
const { notFoundHandler } = require('./notFound.middleware');

module.exports = {
  validateBody,
  errorHandler,
  notFoundHandler
};
