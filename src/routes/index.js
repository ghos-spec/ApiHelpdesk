// Point d'entrée pour toutes les routes
// On centralise les imports des routes principales de l'API
const ticketRoutes = require('./ticket.routes');
const commentRoutes = require('./comment.routes');
const agentRoutes = require('./agent.routes');

module.exports = {
  ticketRoutes,
  commentRoutes,
  agentRoutes
};
