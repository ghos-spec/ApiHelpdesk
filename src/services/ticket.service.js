// Service métier pour les tickets
// Ce fichier contient la logique applicative pour gérer les tickets.
const { Ticket } = require('../models/ticket.model');
const ticketRepository = require('../repositories/ticket.repository');
const agentRepository = require('../repositories/agent.repository');
const { TicketStatuses } = require('../constants');

// Créer un nouveau ticket
// Le client envoie titre, description, priorité, créateur
// Le service crée l'objet Ticket avec statut forcé à 'open'
const createTicket = async (payload) => {
  try {
    // Valider les données du ticket avant création
    const { error, value } = Ticket.validateCreate(payload);
    if (error) {
      return { success: false, error: error.details.map(detail => detail.message).join(', ') };
    }

    // Création du ticket
    const createdTicket = await ticketRepository.createTicket(value);

    return { success: true, data: createdTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Lister tous les tickets
const getTickets = async () => {
  try {
    const tickets = await ticketRepository.listTickets();
    return { success: true, data: tickets };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Récupérer un ticket par ID
const getTicketById = async (id) => {
  try {
    const ticket = await ticketRepository.findTicketById(id);
    if (!ticket) {
      return { success: false, error: 'Ticket non trouvé' };
    }

    return { success: true, data: ticket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Mettre à jour un ticket (titre, description, priorité, assigné)
// Note: Le statut n'est pas modifiable ici (endpoint dédié)
const updateTicket = async (id, payload) => {
  try {
    // Vérifier que le ticket existe
    const ticket = await ticketRepository.findTicketById(id);
    if (!ticket) {
      return { success: false, error: 'Ticket non trouvé' };
    }

    // Valider les données de modification
    const { error, value } = Ticket.validateUpdate(payload);
    if (error) {
      return { success: false, error: error.details.map(detail => detail.message).join(', ') };
    }

    // Mettre à jour le ticket
    const updatedTicket = await ticketRepository.updateTicket(id, value);

    return { success: true, data: updatedTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Changer le statut d'un ticket
// Le service vérifie que la transition est autorisée
const changeTicketStatus = async (id, newStatus) => {
  try {
    // Vérifier que le ticket existe
    const ticket = await ticketRepository.findTicketById(id);
    if (!ticket) {
      return { success: false, error: 'Ticket non trouvé' };
    }

    // Valider le nouveau statut
    const { error } = Ticket.validateStatusChange({ status: newStatus });
    if (error) {
      return { success: false, error: 'Statut invalide' };
    }

    // Vérifier que la transition est autorisée
    if (!Ticket.canTransition(ticket.status, newStatus)) {
      return {
        success: false,
        error: `Transition interdite: ${ticket.status} -> ${newStatus}`
      };
    }

    // Appliquer le changement de statut
    const updatedTicket = await ticketRepository.updateTicket(id, {
      status: newStatus
    });

    return { success: true, data: updatedTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Assigner un ticket à un agent
// Parcourant ticket.assignedTo
const assignTicketToAgent = async (ticketId, agentId) => {
  try {
    // Vérifier que le ticket existe
    const ticket = await ticketRepository.findTicketById(ticketId);
    if (!ticket) {
      return { success: false, error: 'Ticket non trouvé' };
    }

    // Vérifier que l'agent existe
    const agent = await agentRepository.findAgentById(agentId);
    if (!agent) {
      return { success: false, error: 'Agent non trouvé' };
    }

    // Mettre à jour l'assignation
    const updatedTicket = await ticketRepository.updateTicket(ticketId, {
      assignedTo: agentId
    });

    return { success: true, data: updatedTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  changeTicketStatus,
  assignTicketToAgent
};
