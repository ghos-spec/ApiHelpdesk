// Contrôleur pour les commentaires
// Ce fichier gère les requêtes HTTP pour les commentaires.
const commentService = require('../services/comment.service');

// POST /tickets/:id/comments - Ajouter un commentaire à un ticket
const createCommentHandler = async (req, res) => {
  try {
    const { id: ticketId } = req.params;
    const { author, content } = req.body;

    // Utiliser le service pour créer le commentaire
    const result = await commentService.createComment(ticketId, {
      author,
      content
    });
    
    //vérification si la création a échoué
    if (!result.success) {
      if (result.error.includes('non trouvé')) {
        return res.status(404).json({
          message: 'Ticket non trouvé',
          code: 'TICKET_NOT_FOUND'
        });
      }
      return res.status(400).json({
        message: 'Erreur lors de l\'ajout du commentaire',
        code: 'COMMENT_CREATE_ERROR',
        details: result.error
      });
    }

    res.status(201).json({
      message: 'Commentaire créé avec succès',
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

// GET /tickets/:id/comments - Lister les commentaires d'un ticket
const getCommentsByTicketIdHandler = async (req, res) => {
  try {
    const { id: ticketId } = req.params;

    // Utiliser le service pour récupérer les commentaires
    const result = await commentService.getCommentsByTicketId(ticketId);

    if (!result.success) {
      return res.status(404).json({
        message: 'Ticket non trouvé',
        code: 'TICKET_NOT_FOUND'
      });
    }

    res.status(200).json({
      message: 'Commentaires récupérés',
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
  createCommentHandler,
  getCommentsByTicketIdHandler
};
