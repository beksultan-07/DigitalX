import { STATUTS } from './constantes';

/** Numéro du prochain ticket : le plus grand numéro existant + 1 (unique). */
export function prochainNumero(tickets) {
  return tickets.reduce((max, t) => Math.max(max, t.numero), 1000) + 1;
}

/** Crée un ticket au statut « Réceptionné » à partir du formulaire. */
export function creerTicket(donnees, tickets, maintenant = new Date()) {
  const date = maintenant.toISOString();
  return {
    numero: prochainNumero(tickets),
    client: donnees.client.trim(),
    email: donnees.email.trim().toLowerCase(),
    telephone: donnees.telephone.trim(),
    appareil: donnees.appareil.trim(),
    reparation: donnees.reparation,
    priorite: donnees.priorite,
    description: donnees.description.trim(),
    devis: Number(donnees.devis),
    statut: 'Réceptionné',
    creeLe: date,
    historique: [{ date, statut: 'Réceptionné', note: 'Appareil déposé en boutique' }],
  };
}

/** Étape suivante du cycle de réparation, ou null si le ticket est restitué. */
export function statutSuivant(statut) {
  const i = STATUTS.indexOf(statut);
  return i >= 0 && i < STATUTS.length - 1 ? STATUTS[i + 1] : null;
}

/** Nombre de tickets par statut. */
export function compterParStatut(tickets) {
  const compte = Object.fromEntries(STATUTS.map((s) => [s, 0]));
  tickets.forEach((t) => compte[t.statut]++);
  return compte;
}

/** Chiffres du tableau de bord. */
export function calculerStats(tickets) {
  const ouverts = tickets.filter((t) => t.statut !== 'Restitué');
  return {
    total: tickets.length,
    enCours: tickets.filter((t) => t.statut === 'En cours').length,
    prets: tickets.filter((t) => t.statut === 'Prêt').length,
    urgents: ouverts.filter((t) => t.priorite === 'Haute').length,
    revenuPrevisionnel: ouverts.reduce((somme, t) => somme + t.devis, 0),
    parStatut: compterParStatut(tickets),
  };
}

/** Recherche par modèle, client ou numéro, et filtre par statut. */
export function filtrerTickets(tickets, recherche, statut) {
  const q = recherche.trim().toLowerCase().replace(/^#/, '');
  return tickets
    .filter((t) => statut === 'Tous' || t.statut === statut)
    .filter(
      (t) =>
        q === '' ||
        t.client.toLowerCase().includes(q) ||
        t.appareil.toLowerCase().includes(q) ||
        String(t.numero).includes(q),
    )
    .sort((a, b) => b.numero - a.numero); // du plus récent au plus ancien
}

/** Le client retrouve son ticket avec le numéro ET l'e-mail du dépôt. */
export function trouverTicketClient(tickets, numero, email) {
  const n = Number(String(numero).trim().replace(/^#/, ''));
  const e = email.trim().toLowerCase();
  return tickets.find((t) => t.numero === n && t.email === e) ?? null;
}

export const formatEuro = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(iso));

export const formatJour = (d = new Date()) => {
  const s = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
};
