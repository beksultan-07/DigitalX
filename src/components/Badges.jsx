const CLASSES = {
  Réceptionné: 'st-recu',
  Diagnostic: 'st-diag',
  'En cours': 'st-cours',
  Prêt: 'st-pret',
  Restitué: 'st-rendu',
};

export function Statut({ statut }) {
  return <span className={`statut ${CLASSES[statut]}`}>{statut}</span>;
}

export function Priorite({ priorite }) {
  return <span className={`prio prio-${priorite.toLowerCase()}`}>{priorite}</span>;
}
