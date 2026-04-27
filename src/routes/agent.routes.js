// Routes pour les agents
// Ce fichier définit tous les endpoints relatifs aux agents selon le cahier des charges

//Importation des dépendances
const express = require('express'); //Importation du framework Express
const router = express.Router(); //Création d'un router Express
const { validateBody } = require('../middlewares'); //Importation du middleware de validation
const { Agent } = require('../models/agent.model'); //Importation du modèle Agent
const {
  createAgentHandler,
  getAgentsHandler,
  getAgentByIdHandler
} = require('../controllers/agent.controller'); //Importation des handlers

// POST /agents - Créer un agent (Option bonus)
router.post('/', validateBody(Agent.validateCreate), createAgentHandler);

// GET /agents - Lister tous les agents (Option minimale)
router.get('/', getAgentsHandler);

// GET /agents/:id - Récupérer un agent spécifique (Option bonus)
router.get('/:id', getAgentByIdHandler);

module.exports = router;
