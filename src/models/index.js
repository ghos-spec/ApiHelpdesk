// src/models/index.js est un point d'entrée pour tous les modèles de l'application.
// Il permet d'importer tous les modèles à partir d'un seul endroit, ce qui simplifie les imports dans les autres parties de l'application.
const Ticket = require('./ticket.model');
const Comment = require('./comment.model');
const Agent = require('./agent.model');

module.exports = {
  Ticket,           // Classe JavaScript + validation Joi
  Comment,         // Classe JavaScript + validation Joi
  Agent            // Classe JavaScript + validation Joi
};
