// Tickets fictifs de démonstration (repris des maquettes Figma de Beksultan)

function historique(etapes) {
  return etapes.map(([date, statut, note]) => ({ date, statut, note }));
}

export const TICKETS_DEMO = [
  {
    numero: 1042, client: 'Camille Martin', email: 'camille.martin@email.fr', telephone: '06 12 34 56 78',
    appareil: 'iPhone 13', reparation: 'Écran', priorite: 'Haute', devis: 180, statut: 'En cours',
    description: 'Écran fissuré après une chute, le tactile ne répond plus en bas.',
    creeLe: '2026-11-30T09:00:00.000Z',
    historique: historique([
      ['2026-11-30T09:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-11-30T14:00:00.000Z', 'Diagnostic', 'Dalle à remplacer, devis accepté'],
      ['2026-12-01T08:15:00.000Z', 'En cours', 'Remplacement de l’écran'],
    ]),
  },
  {
    numero: 1041, client: 'Lucas Bernard', email: 'lucas.bernard@email.fr', telephone: '',
    appareil: 'MacBook Air M2', reparation: 'Diagnostic', priorite: 'Normale', devis: 95, statut: 'Diagnostic',
    description: 'L’ordinateur s’éteint tout seul au bout de quelques minutes.',
    creeLe: '2026-11-30T10:30:00.000Z',
    historique: historique([
      ['2026-11-30T10:30:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-12-01T09:00:00.000Z', 'Diagnostic', ''],
    ]),
  },
  {
    numero: 1040, client: 'Léa Fontaine', email: 'lea.fontaine@email.fr', telephone: '07 22 33 44 55',
    appareil: 'PC portable Lenovo', reparation: 'Batterie', priorite: 'Basse', devis: 75, statut: 'Réceptionné',
    description: 'La batterie ne tient plus que vingt minutes.',
    creeLe: '2026-11-29T16:00:00.000Z',
    historique: historique([['2026-11-29T16:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique']]),
  },
  {
    numero: 1039, client: 'Sofia Petit', email: 'sofia.petit@email.fr', telephone: '06 98 76 54 32',
    appareil: 'Galaxy S23', reparation: 'Batterie', priorite: 'Haute', devis: 89, statut: 'Diagnostic',
    description: 'Batterie défectueuse, le téléphone chauffe en charge.',
    creeLe: '2026-11-28T11:00:00.000Z',
    historique: historique([
      ['2026-11-28T11:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-11-29T10:00:00.000Z', 'Diagnostic', 'Batterie gonflée'],
    ]),
  },
  {
    numero: 1038, client: 'Thomas Leroy', email: 'thomas.leroy@email.fr', telephone: '',
    appareil: 'iPad Air', reparation: 'Port USB-C', priorite: 'Haute', devis: 120, statut: 'Réceptionné',
    description: 'La tablette ne charge plus, le câble bouge dans le port.',
    creeLe: '2026-11-27T15:00:00.000Z',
    historique: historique([['2026-11-27T15:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique']]),
  },
  {
    numero: 1037, client: 'Nora Lambert', email: 'nora.lambert@email.fr', telephone: '06 11 22 33 44',
    appareil: 'Xiaomi Redmi Note 12', reparation: 'Écran', priorite: 'Normale', devis: 110, statut: 'Prêt',
    description: 'Taches noires sur l’écran.',
    creeLe: '2026-11-25T09:30:00.000Z',
    historique: historique([
      ['2026-11-25T09:30:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-11-25T14:00:00.000Z', 'Diagnostic', ''],
      ['2026-11-26T10:00:00.000Z', 'En cours', ''],
      ['2026-11-27T17:00:00.000Z', 'Prêt', 'Client prévenu par e-mail'],
    ]),
  },
  {
    numero: 1036, client: 'Emma Dubois', email: 'emma.dubois@email.fr', telephone: '07 55 66 77 88',
    appareil: 'iPhone 12', reparation: 'Écran', priorite: 'Normale', devis: 149, statut: 'Prêt',
    description: 'Écran cassé dans le coin supérieur.',
    creeLe: '2026-11-24T10:00:00.000Z',
    historique: historique([
      ['2026-11-24T10:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-11-24T15:00:00.000Z', 'Diagnostic', ''],
      ['2026-11-25T09:00:00.000Z', 'En cours', ''],
      ['2026-11-26T16:00:00.000Z', 'Prêt', 'Client prévenu par e-mail'],
    ]),
  },
  {
    numero: 1031, client: 'Hugo Richard', email: 'hugo.richard@email.fr', telephone: '',
    appareil: 'Nintendo Switch', reparation: 'Connecteur', priorite: 'Normale', devis: 89, statut: 'Restitué',
    description: 'La console ne se connecte plus au dock.',
    creeLe: '2026-11-18T11:00:00.000Z',
    historique: historique([
      ['2026-11-18T11:00:00.000Z', 'Réceptionné', 'Appareil déposé en boutique'],
      ['2026-11-18T16:00:00.000Z', 'Diagnostic', ''],
      ['2026-11-19T10:00:00.000Z', 'En cours', 'Remplacement du connecteur'],
      ['2026-11-20T17:00:00.000Z', 'Prêt', ''],
      ['2026-11-21T10:00:00.000Z', 'Restitué', 'Payé par carte'],
    ]),
  },
];
