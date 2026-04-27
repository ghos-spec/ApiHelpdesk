// Service pour les agents
// Ce fichier contient la logique métier pour les agents selon le cahier des charges
const { Agent } = require('../models/agent.model');
const agentRepository = require('../repositories/agent.repository');

// Créer un agent (Option bonus)
const createAgent = async (agentData) => {
  try {
    // Validation des données
    const { error, value } = Agent.validateCreate(agentData);
    if (error) {
      return {
        success: false,
        error: error.details.map(detail => detail.message).join(', ')
      };
    }

    // Création de l'agent
    const createdAgent = await agentRepository.createAgent(value);

    return {
      success: true,
      data: createdAgent
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Erreur lors de la création de l\'agent'
    };
  }
};

// Lister tous les agents (Option minimale)
const getAgents = async () => {
  try {
    const agents = await agentRepository.listAgents();
    return {
      success: true,
      data: agents
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Erreur lors de la récupération des agents'
    };
  }
};

// Récupérer un agent par ID (Option bonus)
const getAgentById = async (id) => {
  try {
    const agent = await agentRepository.findAgentById(id);
    if (!agent) {
      return {
        success: false,
        error: 'Agent non trouvé'
      };
    }

    return {
      success: true,
      data: agent
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Erreur lors de la récupération de l\'agent'
    };
  }
};

//Exportation des fonctions. Permet d'utiliser ces fonctions dans d'autres fichiers.
module.exports = {
  createAgent,
  getAgents,
  getAgentById
};
