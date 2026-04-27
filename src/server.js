
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { ticketRoutes, commentRoutes, agentRoutes } = require('./routes');
const { notFoundHandler, errorHandler } = require('./middlewares');

const app = express();

// ========================
// MIDDLEWARES
// ========================

// CORS
app.use(cors());

// Parser JSON
app.use(express.json());

// Parser URL-encoded
app.use(express.urlencoded({ extended: true }));

// ========================
// ROUTES
// ========================

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API Helpdesk is running',
    timestamp: new Date().toISOString()
  });
});

// Routes pour les tickets (POST /tickets, GET /tickets, PATCH /tickets/:id, etc.)
app.use('/tickets', ticketRoutes);

// Routes pour les commentaires (POST /tickets/:id/comments, GET /tickets/:id/comments)
app.use('/tickets/:id/comments', commentRoutes);

// Routes pour les agents (POST /agents, GET /agents, GET /agents/:id)
app.use('/agents', agentRoutes);

// ========================
// GESTION DES ERREURS
// ========================

app.use(notFoundHandler);
app.use(errorHandler);

// ========================
// EXPORT
// ========================

module.exports = app;
