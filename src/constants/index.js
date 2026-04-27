// src/constants/index.js est un point d'entrée pour tous les fichiers de constantes de l'application.
// Cela permet d'importer toutes les constantes à partir d'un seul endroit, ce qui simplifie les imports dans les autres parties de l'application.
// Par exemple, au lieu d'importer ticketConstants depuis './constants/ticket.constants', on peut simplement importer depuis './constants'.

const ticketConstants = require('./ticket.constants');//importation des constantes pour les tickets

module.exports = {
  ...ticketConstants
};
