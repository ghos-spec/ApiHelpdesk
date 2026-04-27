// Configuration de la base de données MongoDB
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connexion à MongoDB (options modernes)
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/helpdesk');

    console.log(`MongoDB connecté: ${conn.connection.host}`);
  } catch (error) {
    console.error('Erreur de connexion MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
