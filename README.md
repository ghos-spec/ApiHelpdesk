# HelpDesk Ticket API

API REST pour la gestion de tickets de support technique selon le cahier des charges ANAC.

## Présentation du Projet

Ce projet implémente une API REST complète pour la gestion de tickets d'assistance technique avec les fonctionnalités suivantes :

- **Gestion des tickets** : Création, consultation, modification, changement de statut et attribution
- **Gestion des commentaires** : Ajout et consultation de commentaires sur les tickets
- **Gestion des agents** : Liste d'agents avec validation d'existence pour l'attribution
- **Persistance MongoDB** : Stockage durable des données avec base de données NoSQL

### Technologies Utilisées

- **Node.js** : Runtime JavaScript
- **Express.js** : Framework web REST
- **MongoDB** : Base de données NoSQL pour la persistance
- **Mongoose** : ODM MongoDB pour Node.js
- **Joi** : Validation des données
- **UUID** : Génération d'identifiants uniques
- **CORS** : Gestion des requêtes cross-origin
- **dotenv** : Gestion des variables d'environnement

### Architecture

Le projet suit une architecture en couches MVC avec Repository Pattern et MongoDB :

```
src/
 controllers/  # Logique de traitement des requêtes HTTP
 services/     # Logique métier avec async/await
 repositories/  # Accès aux données MongoDB via Mongoose
 models/       # Modèles fusionnés (Joi + Schémas Mongoose)
 routes/       # Définition des routes API
 middlewares/  # Middlewares Express (validation, erreurs)
 constants/    # Constantes applicatives
 config/       # Configuration MongoDB
```

## Instructions d'Installation

### Prérequis

- Node.js (version 14 ou supérieure)
- npm (gestionnaire de paquets Node.js)
- **MongoDB** (version 4.4 ou supérieure) - Installé localement ou via Docker

### Étapes d'Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd ApiHelpdesk
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env
   ```

4. **Éditer le fichier `.env`**
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/helpdesk
   ```

5. **Démarrer MongoDB**
   
   **Option A - Installation locale**
   ```bash
   # Si MongoDB est installé localement
   mongod
   ```
   
   **Option B - Docker**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

## Commandes de Lancement

### Développement

```bash
npm run dev
```

L'API démarre en mode développement avec `nodemon` (redémarrage automatique lors des modifications).

### Production

```bash
npm start
```

L'API démarre en mode production avec Node.js.

### Test

```bash
npm test
```

(Actuellement affiche un message d'erreur - tests à implémenter)

## Structure du Projet

```
ApiHelpdesk/
 src/
  constants/
   ticket.constants.js    # Constantes pour les tickets (statuts, priorités, transitions)
   index.js              # Point d'entrée des constantes
  
  config/
   database.js           # Configuration de connexion MongoDB
  
  controllers/
   agent.controller.js    # Contrôleur async pour les agents
   comment.controller.js  # Contrôleur async pour les commentaires
   ticket.controller.js   # Contrôleur async pour les tickets
   index.js               # Point d'entrée des contrôleurs
  
  middlewares/
   error.middleware.js    # Middleware de gestion d'erreurs
   notFound.middleware.js # Middleware pour routes non trouvées
   validation.middleware.js # Middleware de validation Joi
   index.js               # Point d'entrée des middlewares
  
  models/
   agent.model.js         # Modèle fusionné (Joi + Schéma Mongoose)
   comment.model.js        # Modèle fusionné (Joi + Schéma Mongoose)
   ticket.model.js         # Modèle fusionné (Joi + Schéma Mongoose)
   index.js               # Point d'entrée des modèles
  
  repositories/
   agent.repository.js     # Accès aux données MongoDB via Mongoose
   comment.repository.js   # Accès aux données MongoDB via Mongoose
   ticket.repository.js    # Accès aux données MongoDB via Mongoose
  
  routes/
   agent.routes.js        # Routes pour les agents (GET, POST, GET/:id)
   comment.routes.js       # Routes pour les commentaires (POST, GET)
   ticket.routes.js        # Routes pour les tickets (POST, GET, PATCH)
   index.js               # Point d'entrée des routes
  
  services/
   agent.service.js        # Logique métier async pour les agents
   comment.service.js      # Logique métier async pour les commentaires
   ticket.service.js       # Logique métier async pour les tickets
   index.js               # Point d'entrée des services
  
  index.js                 # Point d'entrée de l'application avec connexion MongoDB
  server.js                # Configuration Express et middlewares
  
 .env.example              # Exemple de configuration environnement avec MongoDB
 .env                      # Configuration environnement (ne pas versionner)
 package.json              # Dépendances et scripts npm
 package-lock.json         # Lock des dépendances
 README.md                 # Documentation du projet
 Helpdesk_API_Collection.postman_collection.json # Collection Postman
 HelpDesk Ticket API - Project.pdf               # Cahier des charges
```

## Liste des Endpoints

### Tickets

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/tickets` | Créer un nouveau ticket |
| `GET` | `/tickets` | Lister tous les tickets |
| `GET` | `/tickets/:id` | Consulter le détail d'un ticket |
| `PATCH` | `/tickets/:id` | Modifier certaines informations d'un ticket |
| `PATCH` | `/tickets/:id/status` | Changer le statut d'un ticket |
| `PATCH` | `/tickets/:id/assign` | Attribuer un ticket à un agent |

### Commentaires

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/tickets/:id/comments` | Ajouter un commentaire à un ticket |
| `GET` | `/tickets/:id/comments` | Lister les commentaires d'un ticket |

### Agents

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/agents` | Lister tous les agents (option minimale) |
| `POST` | `/agents` | Créer un agent (option bonus) |
| `GET` | `/agents/:id` | Récupérer un agent par ID (option bonus) |

### Santé

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/health` | Vérifier l'état de l'API |

## Exemples de Requêtes

### Créer un Ticket

```http
POST /tickets
Content-Type: application/json

{
  "title": "Impossible de se connecter",
  "description": "L'utilisateur signale un problème de connexion au système",
  "priority": "high",
  "createdBy": "fred",
  "assignedTo": null
}
```

### Lister les Tickets

```http
GET /tickets
```

### Modifier un Ticket

```http
PATCH /tickets/ticket-id
Content-Type: application/json

{
  "title": "Impossible de se connecter - URGENT",
  "priority": "medium"
}
```

### Changer le Statut

```http
PATCH /tickets/ticket-id/status
Content-Type: application/json

{
  "status": "in_progress"
}
```

### Attribuer à un Agent

```http
PATCH /tickets/ticket-id/assign
Content-Type: application/json

{
  "agentId": "agent-id"
}
```

### Ajouter un Commentaire

```http
POST /tickets/ticket-id/comments
Content-Type: application/json

{
  "author": "alice",
  "content": "J'ai essayé les réinitialisations de mot de passe standard, sans succès."
}
```

### Créer un Agent

```http
POST /agents
Content-Type: application/json

{
  "name": "Alice Support",
  "email": "alice@support.com"
}
```

## Postman

### Collection Exportée

La collection Postman complète est disponible dans le fichier :
- `Helpdesk_API_Collection.postman_collection.json`

### Importation dans Postman

1. Ouvrir Postman
2. File > Import > Select File
3. Choisir `Helpdesk_API_Collection.postman_collection.json`
4. La collection "Helpdesk Ticket API V1" sera importée avec tous les endpoints

### Environnement Postman

La collection utilise les variables d'environnement suivantes :

| Variable | Valeur par défaut | Description |
|----------|-------------------|-------------|
| `baseUrl` | `http://localhost:3000` | URL de base de l'API |
| `ticketId` | (auto-généré) | ID du ticket courant |
| `agentId` | (auto-généré) | ID de l'agent courant |

Les tests automatiques sauvegardent automatiquement les IDs créés pour les utiliser dans les requêtes suivantes.

## Règles Métier

### Tickets

- **Statuts** : open, in_progress, resolved, closed
- **Priorités** : low, medium, high
- **Transitions autorisées** :
  - open -> in_progress
  - in_progress -> resolved
  - resolved -> closed
- **Attribution** : Uniquement à des agents existants

### Commentaires

- Un commentaire ne peut être ajouté qu'à un ticket existant
- Champs minimum : auteur, contenu, date de création

## Migration MongoDB

### Avantages de la Migration

- **Persistance des données** : Les données sont stockées durablement dans MongoDB
- **Performance** : Requêtes optimisées avec indexes Mongoose
- **Scalabilité** : Support de grosses volumes de données
- **Architecture professionnelle** : Séparation claire entre validation Joi et schémas Mongoose

### Modèles Fusionnés

Chaque modèle combine :
- **Validation Joi** : Pour la validation des entrées dans les controllers
- **Schéma Mongoose** : Pour la structure des données dans MongoDB
- **Classe JavaScript** : Pour la logique métier

Exemple :
```javascript
// Dans src/models/ticket.model.js
module.exports = {
  Ticket,           // Classe JavaScript + validation Joi
  TicketModel        // Modèle Mongoose pour MongoDB
};
```

### Opérations Async

Toutes les opérations de base de données utilisent `async/await` :
- **Services** : Logique métier avec gestion d'erreurs
- **Repositories** : Accès MongoDB via Mongoose
- **Controllers** : Handlers HTTP avec try/catch

## Développement

### Validation des Données

Toutes les données sont validées avec Joi selon les schémas définis dans les modèles fusionnés.

### Gestion des Erreurs

Les erreurs sont gérées de manière centralisée avec des messages clairs et des codes HTTP appropriés.

### Tests

La collection Postman inclut des tests automatiques pour valider les réponses de l'API.

### Performance

- **Indexes MongoDB** : Optimisés pour les requêtes fréquentes
- **Async/Await** : Opérations non-bloquantes
- **Validation Joi** : Validation rapide des entrées

## Licence

ISC
