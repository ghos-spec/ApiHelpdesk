// Routes pour les tickets
// Ce fichier définit tous les endpoints relatifs aux tickets

// Import des modules nécessaires
const express = require('express');
const Joi = require('joi');
const router = express.Router();
const { validateBody } = require('../middlewares');
const { Ticket } = require('../models/ticket.model');
const {
  createTicketHandler,
  getTicketsHandler,
  getTicketByIdHandler,
  updateTicketHandler,
  changeTicketStatusHandler,
  assignTicketHandler
} = require('../controllers/ticket.controller');

const assignTicketSchema = Joi.object({
  agentId: Joi.string().trim().required()
});

// POST /tickets - Créer un nouveau ticket
router.post('/', validateBody(Ticket.validateCreate), createTicketHandler);

// GET /tickets - Lister tous les tickets
router.get('/', getTicketsHandler);

// GET /tickets/:id - Récupérer un ticket spécifique
router.get('/:id', getTicketByIdHandler);

// PATCH /tickets/:id - Mettre à jour un ticket (titre, description, priorité, assigné)
router.patch('/:id', validateBody(Ticket.validateUpdate), updateTicketHandler);

// PATCH /tickets/:id/status - Changer le statut d'un ticket
router.patch('/:id/status', validateBody(Ticket.validateStatusChange), changeTicketStatusHandler);

// PATCH /tickets/:id/assign - Assigner un ticket à un agent
router.patch('/:id/assign', validateBody((body) => assignTicketSchema.validate(body, { abortEarly: false, stripUnknown: true })), assignTicketHandler);

module.exports = router;
