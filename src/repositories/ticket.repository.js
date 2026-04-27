// Repository MongoDB pour les tickets
// Ce fichier gère les opérations CRUD avec MongoDB via Mongoose
const { TicketModel } = require('../models/ticket.model');

const findTicketById = async (id) => {
  try {
    const ticket = await TicketModel.findById(id);
    return ticket;
  } catch (error) {
    throw new Error('Erreur lors de la recherche du ticket');
  }
};

const listTickets = async () => {
  try {
    const tickets = await TicketModel.find().sort({ createdAt: -1 });
    return tickets;
  } catch (error) {
    throw new Error('Erreur lors de la récupération des tickets');
  }
};

const createTicket = async (ticketData) => {
  try {
    const ticket = new TicketModel(ticketData);
    const savedTicket = await ticket.save();
    return savedTicket;
  } catch (error) {
    throw new Error('Erreur lors de la création du ticket');
  }
};

const updateTicket = async (id, changes) => {
  try {
    const updatedTicket = await TicketModel.findByIdAndUpdate(
      id,
      changes,
      { new: true, runValidators: true, returnDocument: 'after' }
    );
    return updatedTicket;
  } catch (error) {
    throw new Error('Erreur lors de la mise à jour du ticket');
  }
};

module.exports = {
  findTicketById,
  listTickets,
  createTicket,
  updateTicket
};
