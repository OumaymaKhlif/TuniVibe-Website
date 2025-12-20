<!-- ===================== BADGES ===================== -->

![Java](https://img.shields.io/badge/Java-17-orange?logo=java&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.0-brightgreen?logo=springboot&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-darkgreen?logo=mongodb&logoColor=white)
![Spring Data MongoDB](https://img.shields.io/badge/Spring%20Data-MongoDB-success?logo=spring&logoColor=white)
![REST API](https://img.shields.io/badge/API-REST-blue)
![React](https://img.shields.io/badge/React-18-blue?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Frontend-purple?logo=vite&logoColor=yellow)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Utility--First-38BDF8?logo=tailwindcss&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-API%20Testing-orange?logo=postman&logoColor=white)
![Git](https://img.shields.io/badge/Git-Version%20Control-red?logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Repository-black?logo=github)
![License](https://img.shields.io/badge/License-Academic-lightgrey)

<!-- ================================================== -->
# 🎉 TuniVibe — Plateforme NoSQL de Gestion et Réservation d’Événements

## 📖 Description du projet

**TuniVibe** est une plateforme web moderne dédiée à la **création, validation, publication et réservation d’événements** culturels et professionnels.  
Le projet repose sur une **architecture orientée API**, exploitant une **base de données NoSQL (MongoDB)** afin de garantir flexibilité, évolutivité et facilité d’évolution fonctionnelle.

La plateforme met en relation trois acteurs principaux :
- **Participants** : consultent et réservent des événements
- **Organisateurs** : proposent et gèrent des événements
- **Administrateurs** : valident les organisateurs et modèrent les événements

---

## 🎯 Objectifs

### Objectifs fonctionnels
- Consultation libre des événements confirmés
- Authentification obligatoire pour réserver ou créer un événement
- Validation manuelle des organisateurs par un administrateur
- Validation des événements avant publication
- Gestion des réservations et des capacités

### Objectifs techniques
- Implémenter une API REST claire et testable
- Utiliser MongoDB pour gérer des données flexibles et hétérogènes
- Séparer complètement le frontend et le backend
- Faciliter les tests CRUD via Postman
- Concevoir une architecture maintenable et scalable

---

## 🏗️ Architecture de l’application

### Vue d’ensemble

TuniVibe suit une **architecture client–serveur basée sur des API REST** :
L’architecture de **TuniVibe** repose sur une séparation claire entre le frontend, le backend et la base de données,
afin d’assurer la scalabilité, la maintenabilité et la performance du système.

![Architecture TuniVibe](TuniVibe_Architecture.png)

---

### Rôles de chaque couche

#### Frontend
- Interface utilisateur (React + Tailwind CSS)
- Consommation des API via HTTP (GET, POST, PUT, DELETE)
- Aucune logique métier critique
- Affichage conditionnel selon le rôle et le statut utilisateur

#### Backend (Spring Boot)
- Point central de la logique métier
- Exposition d’API REST sécurisées
- Validation des règles métier :
  - statut des organisateurs
  - statut des événements
  - capacité des événements
- Communication exclusive avec MongoDB

#### Base de données (MongoDB)
- Base NoSQL orientée documents
- Création automatique de la base et des collections
- Stockage flexible selon le rôle de l’utilisateur
- Gestion naturelle des documents complexes (événements, preuves, images)

---

## 🔐 Authentification & Notifications
La plateforme intègre un système d’authentification sécurisé basé sur JWT, garantissant
la protection des accès et la gestion des rôles (utilisateur, organisateur, administrateur).

Des notifications email automatiques sont mises en place afin de :
- confirmer l’inscription des utilisateurs,
- notifier les organisateurs lors de la validation de leur compte par l’administrateur,
- informer les utilisateurs des actions importantes liées à leur compte.

Un tableau de bord administrateur complet permet la gestion des utilisateurs,
la validation des organisateurs et le suivi global de la plateforme.

---

## 🗄️ Modélisation NoSQL

### Choix MongoDB

MongoDB a été choisi pour :
- sa flexibilité de schéma
- sa capacité à stocker des champs optionnels
- son adaptation aux rôles multiples dans une seule collection
- sa performance en lecture

### Collections principales
- `users`
- `events`
- `reservations`

---

## 👤 Gestion des utilisateurs

Tous les utilisateurs sont stockés dans **une seule collection `users`**.

### Champs communs
- id
- nom
- prenom
- email
- motDePasse
- telephone
- role (ADMIN | ORGANISATEUR | PARTICIPANT)
- statut (ACTIF | INACTIF)

### Champs spécifiques aux organisateurs
- nomOrganisation
- lienLinkedIn
- lienReseauxSociaux
- documentJustificatif (preuve légale)

📌 Grâce à MongoDB, ces champs sont **optionnels** et présents uniquement pour les organisateurs.

---

## 🔐 Sécurité et validation

## 👤 Organisateurs 
  - il peut créer des événements, **mais ces événements ne sont ni publiés ni visibles sur le site public**.
  - La **validation est effectuée par un administrateur**, après vérification des preuves fournies : justificatifs d’existence légale de l’organisation.
  - Une fois validé : ses événements peuvent être **publiés et affichés aux utilisateurs**.
  - En cas de **suppression d’un organisateur par l’administrateur** : **tous les événements associés à cet organisateur sont automatiquement supprimés** (suppression en cascade), garantissant la cohérence et la sécurité des données de la plateforme.


### Administrateurs
- Comptes précréés (pas de signup)
- Responsables de :
  - validation des organisateurs
  - validation / rejet des événements

---

## 📅 Gestion des événements

- Création par un organisateur actif
- Statut initial : `EN_ATTENTE_VALIDATION`
- Publication uniquement après validation admin
- Catégories et statuts gérés via des **énumérations**
- Gestion automatique des places disponibles

---

## 🔁 Réservations

- Une réservation relie :
  - un participant
  - un événement
- Nombre de tickets limité
- Calcul automatique du montant total
- Mise à jour de la capacité de l’événement
- À chaque réservation :
  - un voucher est généré et affiché sur le site, téléchargeable par l’utilisateur
  - un email de confirmation est envoyé automatiquement au participant

---

## 🌐 API REST — Points d’accès principaux

### Utilisateurs

| Méthode | Endpoint | Description |
|-------|----------|------------|
| POST | `/api/users` | Créer un utilisateur |
| GET | `/api/users` | Récupérer tous les utilisateurs |
| GET | `/api/users/{id}` | Récupérer un utilisateur |
| PUT | `/api/users/{id}` | Mettre à jour un utilisateur |
| DELETE | `/api/users/{id}` | Supprimer un utilisateur |

---

### Événements

| Méthode | Endpoint | Description |
|-------|----------|------------|
| POST | `/api/events` | Créer un événement |
| GET | `/api/events` | Lister les événements |
| GET | `/api/events/{id}` | Détails d’un événement |
| PUT | `/api/events/{id}` | Modifier un événement |
| DELETE | `/api/events/{id}` | Supprimer un événement |
| GET | `/api/events/image/{id}` | Récupérer l’image |

---

### Réservations

| Méthode | Endpoint | Description |
|-------|----------|------------|
| POST | `/api/reservations` | Réserver un événement |
| GET | `/api/reservations/user/{id}` | Réservations d’un utilisateur |
| DELETE | `/api/reservations/{id}` | Annuler une réservation |

---

## 🧪 Tests API

Les API sont testées via **Postman** :
- envoi de JSON
- tests CRUD complets
- vérification des statuts HTTP
- validation des règles métier

---

## 🚀 Lancement du projet

### Backend
```bash
mvn clean install
mvn spring-boot:run
```

### Frontend
```bash
npm install
npm run dev
```

📌 La base MongoDB est créée automatiquement au premier lancement.

---

## 👩‍💻 Réalisé par

**Oumayma Khlif**
**Yessine Abdelmaksoud**
Projet académique — Spring Boot & MongoDB
Année universitaire 2024–2025

---

## 📄 Licence

Projet à usage pédagogique.
