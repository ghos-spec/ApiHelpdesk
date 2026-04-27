//ce fichier sert de point d'entrée pour l'application

//importation de l'application
const app = require('./server');

//configuration des variables d'environnement
const connectDB = require('./config/database');
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Connecter à MongoDB puis démarrer le serveur
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 API Helpdesk démarre sur http://localhost:${PORT}`);
    console.log(`📱 Environnement: ${NODE_ENV}`);
    console.log(`✅ Health check: http://localhost:${PORT}/health`);
  });
}).catch(error => {
  console.error('Impossible de démarrer le serveur:', error);
  process.exit(1);
});
