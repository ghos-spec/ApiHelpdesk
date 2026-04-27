// src/models/ticket.model.js définit le modèle de données pour les tickets, ainsi que les schémas de validation associés.
// Le modèle Ticket encapsule les propriétés d'un ticket et fournit des méthodes de validation pour la création, la mise à jour et le changement de statut.
// Les schémas de validation utilisent Joi pour garantir que les données reçues sont conformes aux attentes avant de les traiter dans les services.
const Joi = require('joi');
const { v4: uuidv4 } = require('uuid');
const { TicketStatuses, TicketPriorities, isValidTicketTransition } = require('../constants');
const mongoose = require('mongoose');

// Schéma Mongoose pour la base de données
const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true,
    minlength: 3,
    maxlength: 150
  },
  description: {
    type: String,
    required: [true, 'La description est requise'],
    trim: true,
    minlength: 10,
    maxlength: 2000
  },
  priority: {
    type: String,
    required: [true, 'La priorité est requise'],
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'resolved', 'closed'],
    default: 'open'
  },
  createdBy: {
    type: String,
    required: [true, 'Le créateur est requis'],
    trim: true
  },
  assignedTo: {
    type: String,
    default: null,
    trim: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: false }, // Désactiver les virtuals pour éviter la duplication d'ID
  toObject: { virtuals: false }
});

// Index pour optimiser les recherches
ticketSchema.index({ status: 1 });
ticketSchema.index({ priority: 1 });
ticketSchema.index({ createdBy: 1 });
ticketSchema.index({ assignedTo: 1 });

// Modèle Mongoose
const TicketModel = mongoose.model('Ticket', ticketSchema);

// Schemas de validation Joi (pour les controllers)
const ticketCreateSchema = Joi.object({
  title: Joi.string().trim().min(3).max(150).required(),
  description: Joi.string().trim().min(10).max(2000).required(),
  priority: Joi.string().valid(...Object.values(TicketPriorities)).required(),
  status: Joi.forbidden(), // Interdit d'envoyer status, forcé à open
  createdBy: Joi.string().trim().required(),
  assignedTo: Joi.string().trim().optional().allow(null)
});

const ticketUpdateSchema = Joi.object({
  title: Joi.string().trim().min(3).max(150).optional(),
  description: Joi.string().trim().min(10).max(2000).optional(),
  priority: Joi.string().valid(...Object.values(TicketPriorities)).optional(),
  assignedTo: Joi.string().trim().optional().allow(null)
}).min(1);

const ticketStatusSchema = Joi.object({
  status: Joi.string().valid(...Object.values(TicketStatuses)).required()
});

class Ticket {
  constructor(payload) {
    // Pas de champ id - utilise _id de MongoDB
    this.title = payload.title;
    this.description = payload.description;
    this.priority = payload.priority;
    this.status = TicketStatuses.OPEN; // Forcé à open
    this.createdBy = payload.createdBy;
    this.assignedTo = payload.assignedTo || null;
    this.createdAt = payload.createdAt || new Date().toISOString();
    this.updatedAt = payload.updatedAt || new Date().toISOString();
  }

  static validateCreate(payload) {
    return ticketCreateSchema.validate(payload, { abortEarly: false, stripUnknown: true });
  }

  static validateUpdate(payload) {
    return ticketUpdateSchema.validate(payload, { abortEarly: false, stripUnknown: true });
  }

  static validateStatusChange(payload) {
    return ticketStatusSchema.validate(payload, { abortEarly: false, stripUnknown: true });
  }

  static canTransition(fromStatus, toStatus) {
    return isValidTicketTransition(fromStatus, toStatus);
  }
}

module.exports = {
  Ticket,           // Classe JavaScript + validation Joi
  TicketModel        // Modèle Mongoose
};
