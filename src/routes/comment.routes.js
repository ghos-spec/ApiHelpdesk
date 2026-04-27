// Routes pour les commentaires
// Ce fichier définit tous les endpoints relatifs aux commentaires
const express = require('express');
const router = express.Router({ mergeParams: true });
const { validateBody } = require('../middlewares');
const { Comment } = require('../models/comment.model');
const {
  createCommentHandler,
  getCommentsByTicketIdHandler
} = require('../controllers/comment.controller');

// Middleware pour ajouter ticketId depuis la route au corps de la requête
const attachTicketId = (req, res, next) => {
  req.body.ticketId = req.params.id;
  next();
};

// POST /tickets/:id/comments - Ajouter un commentaire à un ticket
router.post('/', attachTicketId, validateBody(Comment.validateCreate), createCommentHandler);

// GET /tickets/:id/comments - Lister les commentaires d'un ticket
router.get('/', getCommentsByTicketIdHandler);

module.exports = router;
