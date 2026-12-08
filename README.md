# DigitalX Atelier — prototype WebStructure

Application web de suivi des réparations de l'atelier DigitalX, réalisée en **React 19 + Vite (JavaScript)**.
Les écrans suivent les maquettes Figma de Beksultan.

## Fonctionnalités
- **Tableau de bord** : réparations en cours, prêtes à restituer, urgentes, revenu prévisionnel, rythme de l'atelier par étape.
- **Tickets** : recherche (modèle, client, numéro), filtres par statut avec compteurs, pagination.
- **Nouveau ticket** : formulaire en 3 blocs (Client, Appareil, Devis), vérification des saisies et bandeau d'erreur.
- **Fiche ticket** : informations, historique daté, passage à l'étape suivante avec une note.
- **Portail client** : le client suit sa réparation avec son numéro de ticket **et** son e-mail.
- **Responsive** : ordinateur, tablette, téléphone (menu ☰, tableaux transformés en cartes).

Cycle d'une réparation : Réceptionné → Diagnostic → En cours → Prêt → Restitué.

## Installation
Prérequis : Node.js 20.19+ ou 22.12+.

```bash
npm install          # installe les dépendances
npm run dev          # lance l'application sur http://localhost:5173
npm test             # lance les 15 tests automatiques
npm run build        # version de production (dossier dist/)
npm run build:single # un seul fichier HTML autonome (dossier dist-single/)
```

## Organisation du code
```
src/
  lib/constantes.js      statuts, types de réparation, priorités
  lib/validation.js      règles de vérification du formulaire
  lib/tickets.js         logique métier (numéros, cycle, statistiques, recherche)
  data/seed.js           tickets de démonstration
  store/TicketContext.jsx état global partagé + sauvegarde dans le navigateur
  components/            barre latérale, badges, icônes
  pages/                 Dashboard, TicketList, TicketForm, TicketDetail, PortailClient
  test/                  tests automatiques (Vitest + Testing Library)
```

## Sécurité
- React affiche tout texte comme du texte : un code pirate tapé dans un formulaire ne s'exécute pas (protection XSS).
- Toutes les saisies sont vérifiées avant l'enregistrement.
- Le portail client demande le numéro ET l'e-mail du dépôt.
