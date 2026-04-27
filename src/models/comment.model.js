
// Modèle Comment fusionné : Validation Joi + Schéma Mongoose
const Joi = require('joi');
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

// Schéma Mongoose pour la base de données
const commentSchema = new mongoose.Schema({
  ticketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket',
    required: [true, 'Le ticket ID est requis']
  },
  author: {
    type: String,
    required: [true, 'L\'auteur est requis'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'Le contenu est requis'],
    trim: true,
    minlength: 1,
    maxlength: 1200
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
commentSchema.index({ ticketId: 1 });
commentSchema.index({ author: 1 });
commentSchema.index({ createdAt: -1 });

// Modèle Mongoose
const CommentModel = mongoose.model('Comment', commentSchema);

// Schemas de validation Joi (pour les controllers)
const commentCreateSchema = Joi.object({
  ticketId: Joi.string().trim().optional(), // Ajouté par middleware attachTicketId
  author: Joi.string().trim().required(),
  content: Joi.string().trim().min(1).max(1200).required(),
  assignedTo: Joi.string().trim().optional().allow(null),
  createdAt: Joi.string().isoDate().optional()
});

class Comment {
  constructor(payload) {
    // Pas de champ id - utilise _id de MongoDB
    this.ticketId = payload.ticketId;
    this.author = payload.author;
    this.content = payload.content;
    this.assignedTo = payload.assignedTo || null;
    this.createdAt = payload.createdAt || new Date().toISOString();
  }

  static validateCreate(payload) {
    return commentCreateSchema.validate(payload, { abortEarly: false, stripUnknown: true });
  }
}

module.exports = {
  Comment,           // Classe JavaScript + validation Joi
  CommentModel      // Modèle Mongoose
};
