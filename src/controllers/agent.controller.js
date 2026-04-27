// Contrôleur pour les agents
// Ce fichier gère les requêtes HTTP pour les agents selon le cahier des charges

//importation du service
const agentService = require('../services/agent.service');

// POST /agents - Créer un agent (Option bonus)
const createAgentHandler = async (req, res) => {
  try {
    const { name, email } = req.body;

//    const {id} = req.user

    // Utiliser le service pour créer l'agent
    const result = await agentService.createAgent({ name, email });

    if (!result.success) {
      return res.status(400).json({
        message: 'Erreur lors de la création de l\'agent',
        code: 'AGENT_CREATE_ERROR',
        details: result.error
      });
    }

    res.status(201).json({
      message: 'Agent créé avec succès',
      data: result.data
    });
  } catch (error) {
    res.status(500).json({
      message: 'Erreur serveur',
      code: 'SERVER_ERROR',
      details: error.message
    });
  }
};

// GET /agents - Lister tous les agents (Option minimale)
const getAgentsHandler = async (req, res) => {
  try {
    // Utiliser le service pour récupérer les agents
    const result = await agentService.getAgents();

    if (!result.success) {
      return res.status(500).json({
        message: 'Erreur lors de la récupération des agents',
        code: 'AGENTS_FETCH_ERROR'
      });
    }

    res.status(200).json({
      message: 'Agents récupérés',
      data: result.data
    });
  } catch (error) {
    res.status(500).json({
      message: 'Erreur serveur',
      code: 'SERVER_ERROR',
      details: error.message
    });
  }
};

// GET /agents/:id - Récupérer un agent spécifique (Option bonus)
const getAgentByIdHandler = async (req, res) => {
  try {
    const { id } = req.params;

    // Utiliser le service pour récupérer l'agent
    const result = await agentService.getAgentById(id);

    if (!result.success) {
      return res.status(404).json({
        message: 'Agent non trouvé',
        code: 'AGENT_NOT_FOUND'
      });
    }

    res.status(200).json({
      message: 'Agent récupéré',
      data: result.data
    });
  } catch (error) {
    res.status(500).json({
      message: 'Erreur serveur',
      code: 'SERVER_ERROR',
      details: error.message
    });
  }
};

module.exports = {
  createAgentHandler,
  getAgentsHandler,
  getAgentByIdHandler
};
