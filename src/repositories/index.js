// src/repositories/index.js permet d'exporter tous les repositories de l'application à partir d'un seul point d'entrée.
// Cela facilite les imports dans les autres parties de l'application, comme les services et les contrôleurs.
// Plutôt que d'importer chaque repository individuellement, on peut simplement importer le dossier repositories.
const ticketRepository = require('./ticket.repository');
const commentRepository = require('./comment.repository');
const agentRepository = require('./agent.repository');

module.exports = {
  ticketRepository,
  commentRepository,
  agentRepository
};
