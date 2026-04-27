// Service métier pour les commentaires
// Ce fichier contient la logique applicative pour gérer les commentaires.
const { Comment } = require('../models/comment.model');
const commentRepository = require('../repositories/comment.repository');
const ticketRepository = require('../repositories/ticket.repository');

// Créer un commentaire
const createComment = async (ticketId, commentData) => {
  try {
    // Vérifier que le ticket existe
    const ticket = await ticketRepository.findTicketById(ticketId);
    if (!ticket) {
      return {
        success: false,
        error: 'Ticket non trouvé'
      };
    }

    // Validation des données
    const { error, value } = Comment.validateCreate(commentData);
    if (error) {
      return {
        success: false,
        error: error.details.map(detail => detail.message).join(', ')
      };
    }

    // Ajouter le ticketId aux données validées
    value.ticketId = ticketId;

    // Création du commentaire
    const createdComment = await commentRepository.createComment(value);

    return {
      success: true,
      data: createdComment
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Erreur lors de la création du commentaire'
    };
  }
};

// Lister les commentaires d'un ticket
const getCommentsByTicketId = async (ticketId) => {
  try {
    // Vérifier que le ticket existe
    const ticket = await ticketRepository.findTicketById(ticketId);
    if (!ticket) {
      return {
        success: false,
        error: 'Ticket non trouvé'
      };
    }

    const comments = await commentRepository.findCommentsByTicketId(ticketId);
    return {
      success: true,
      data: comments
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Erreur lors de la récupération des commentaires'
    };
  }
};

module.exports = {
  createComment,
  getCommentsByTicketId
};
