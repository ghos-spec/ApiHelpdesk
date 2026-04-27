// Repository MongoDB pour les agents
// Ce fichier gère les opérations CRUD avec MongoDB via Mongoose
const { AgentModel } = require('../models/agent.model');

const findAgentById = async (id) => {
  try {
    const agent = await AgentModel.findById(id);
    return agent;
  } catch (error) {
    throw new Error('Erreur lors de la recherche de l\'agent');
  }
};

const listAgents = async () => {
  try {
    const agents = await AgentModel.find().sort({ name: 1 });
    return agents;
  } catch (error) {
    throw new Error('Erreur lors de la récupération des agents');
  }
};

const createAgent = async (agentData) => {
  try {
    const agent = new AgentModel(agentData);
    const savedAgent = await agent.save();
    return savedAgent;
  } catch (error) {
    throw new Error('Erreur lors de la création de l\'agent');
  }
};

module.exports = {
  findAgentById,
  listAgents,
  createAgent
};
