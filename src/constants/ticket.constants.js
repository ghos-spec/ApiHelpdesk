// src/constants/ticket.constants.js contient les constantes liées aux tickets, telles que les statuts et les priorités 
// autorisés, ainsi que les règles de transition de statut. ce fichier est utilisé par les services et les contrôleurs pour 
// valider les données et appliquer les règles métier de l'application.

// Constantes de statut autorisées pour les tickets.
const TicketStatuses = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed'
};

// Constantes de priorité autorisées pour les tickets.
const TicketPriorities = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

// Transitions de statut autorisées.
// Seules les transitions définies ici sont valides.
const TicketStatusTransitions = {
  [TicketStatuses.OPEN]: [TicketStatuses.IN_PROGRESS],
  [TicketStatuses.IN_PROGRESS]: [TicketStatuses.RESOLVED],
  [TicketStatuses.RESOLVED]: [TicketStatuses.CLOSED],
  [TicketStatuses.CLOSED]: []
};//cette structure définit les transitions de statut autorisées pour les tickets. Par exemple, un ticket ne peut passer de 'open' à 'resolved' directement,
//  il doit d'abord passer par 'in_progress'.

// Vérifie si la transition de statut demandée est autorisée.
const isValidTicketTransition = (fromStatus, toStatus) => {
  const allowed = TicketStatusTransitions[fromStatus] || [];
  return allowed.includes(toStatus);
};// Cette fonction prend le statut actuel d'un ticket et le statut souhaité, et vérifie si la transition est autorisée en consultant la structure TicketStatusTransitions.

module.exports = {
  TicketStatuses,
  TicketPriorities,
  TicketStatusTransitions,
  isValidTicketTransition
};
