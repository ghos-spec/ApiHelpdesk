// Contrôleur pour les tickets
// Ce fichier gère les requêtes HTTP et appelle le service approprié.
const ticketService = require('../services/ticket.service');

// POST /tickets - Créer un nouveau ticket
const createTicketHandler = async (req, res) => {
  try {
    // Utiliser le service pour créer le ticket
    const result = await ticketService.createTicket(req.body);
    
    //vérification si la création a échoué
    if (!result.success) {
      return res.status(400).json({
        message: 'Erreur lors de la création du ticket',
        code: 'TICKET_CREATE_ERROR',
        details: result.error
      });
    }

    res.status(201).json({
      message: 'Ticket créé avec succès',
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

// GET /tickets - Lister tous les tickets
const getTicketsHandler = async (req, res) => {
  try {
    const result = await ticketService.getTickets();

    res.status(200).json({
      message: 'Liste des tickets récupérée',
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

// GET /tickets/:id - Récupérer un ticket par ID
const getTicketByIdHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await ticketService.getTicketById(id);
    
    //vérification si la récupération a échoué
    if (!result.success) {
      return res.status(404).json({
        message: result.error,
        code: 'TICKET_NOT_FOUND'
      });
    }

    res.status(200).json({
      message: 'Ticket récupéré',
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

// PATCH /tickets/:id - Mettre à jour un ticket
// Plus: titre, description, priorité, assigné (mais PAS statut)
const updateTicketHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await ticketService.updateTicket(id, req.body);
    
    //vérification si la mise à jour a échoué
    if (!result.success) {
      if (result.error.includes('non trouvé')) {
        return res.status(404).json({
          message: result.error,
          code: 'TICKET_NOT_FOUND'
        });
      }
      return res.status(400).json({
        message: 'Erreur lors de la mise à jour du ticket',
        code: 'TICKET_UPDATE_ERROR',
        details: result.error
      });
    }

    res.status(200).json({
      message: 'Ticket mis à jour',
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

// PATCH /tickets/:id/status - Changer le statut d'un ticket
const changeTicketStatusHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await ticketService.changeTicketStatus(id, status);

    if (!result.success) {
      if (result.error.includes('non trouvé')) {
        return res.status(404).json({
          message: result.error,
          code: 'TICKET_NOT_FOUND'
        });
      }
      return res.status(400).json({
        message: result.error,
        code: 'STATUS_CHANGE_ERROR'
      });
    }

    res.status(200).json({
      message: 'Statut du ticket mis à jour',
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

// PATCH /tickets/:id/assign - Assigner un ticket à un agent
const assignTicketHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { agentId } = req.body;

    const result = await ticketService.assignTicketToAgent(id, agentId);

    //vérification si l'assignation a échoué
    if (!result.success) {
      return res.status(404).json({
        message: result.error,
        code: 'TICKET_NOT_FOUND'
      });
    }

    res.status(200).json({
      message: 'Ticket assigné à l\'agent',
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
  createTicketHandler,
  getTicketsHandler,
  getTicketByIdHandler,
  updateTicketHandler,
  changeTicketStatusHandler,
  assignTicketHandler
};
