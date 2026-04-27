// Repository MongoDB pour les commentaires
// Ce fichier gère les opérations CRUD avec MongoDB via Mongoose
const { CommentModel } = require('../models/comment.model');

const findCommentsByTicketId = async (ticketId) => {
  try {
    const comments = await CommentModel.find({ ticketId }).sort({ createdAt: 1 });
    return comments;
  } catch (error) {
    throw new Error('Erreur lors de la récupération des commentaires');
  }
};

const createComment = async (commentData) => {
  try {
    const comment = new CommentModel(commentData);
    const savedComment = await comment.save();
    return savedComment;
  } catch (error) {
    throw new Error('Erreur lors de la création du commentaire');
  }
};

module.exports = {
  findCommentsByTicketId,
  createComment
};
