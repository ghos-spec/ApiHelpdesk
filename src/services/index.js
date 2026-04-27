// Point d'entrée pour tous les services
// On centralise les imports pour que les contrôleurs n'importent que ce fichier
const ticketService = require('./ticket.service');
const commentService = require('./comment.service');

module.exports = {
  ticketService,
  commentService
};
