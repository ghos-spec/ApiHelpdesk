// Point d'entrée pour tous les contrôleurs
// On centralise les imports pour faciliter l'usage dans les routes
const ticketController = require('./ticket.controller');
const commentController = require('./comment.controller');

module.exports = {
  ticketController,
  commentController
};
