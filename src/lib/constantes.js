// Valeurs utilisées dans toute l'application (reprises des maquettes Figma)

export const STATUTS = ['Réceptionné', 'Diagnostic', 'En cours', 'Prêt', 'Restitué'];

export const TYPES_REPARATION = ['Écran', 'Batterie', 'Port USB-C', 'Connecteur', 'Diagnostic', 'Autre'];

export const PRIORITES = ['Basse', 'Normale', 'Haute'];

// Message affiché au client sur le portail, selon l'étape
export const MESSAGES_CLIENT = {
  Réceptionné: 'Votre appareil a bien été déposé. Un technicien va bientôt l’examiner.',
  Diagnostic: 'Un technicien recherche l’origine de la panne.',
  'En cours': 'La réparation est en cours. Nous vous informerons dès que votre appareil sera prêt.',
  Prêt: 'Votre appareil est prêt ! Vous pouvez venir le récupérer en boutique.',
  Restitué: 'Votre appareil vous a été rendu. Merci de votre confiance.',
};
