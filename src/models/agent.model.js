// Modèle Agent fusionné : Validation Joi + Schéma Mongoose
const Joi = require('joi');
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

// Schéma Mongoose pour la base de données
const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true,
    minlength: 3,
    maxlength: 120
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir un email valide']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: false }, // Désactiver les virtuals pour éviter la duplication d'ID
  toObject: { virtuals: false }
});

// Index pour optimiser les recherches
agentSchema.index({ email: 1 });
agentSchema.index({ name: 1 });

// Modèle Mongoose
const AgentModel = mongoose.model('Agent', agentSchema);

// Schemas de validation Joi (pour les controllers)
const agentCreateSchema = Joi.object({
  name: Joi.string().trim().min(3).max(120).required(),
  email: Joi.string().trim().email().required()
});

class Agent {
  constructor(payload) {
    // Pas de champ id - utilise _id de MongoDB
    this.name = payload.name;
    this.email = payload.email;
    this.createdAt = payload.createdAt || new Date().toISOString();
    this.updatedAt = payload.updatedAt || new Date().toISOString();
  }

  static validateCreate(payload) {
    return agentCreateSchema.validate(payload, { abortEarly: false, stripUnknown: true });
  }
}

module.exports = {
  Agent,           // Classe JavaScript + validation Joi
  AgentModel       // Modèle Mongoose
};
