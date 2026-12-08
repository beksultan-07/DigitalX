import { PRIORITES, TYPES_REPARATION } from './constantes';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Téléphone français : 0X XX XX XX XX ou +33 X XX XX XX XX (espaces, points et tirets acceptés)
const TEL_RE = /^(?:0\d{9}|\+33\d{9})$/;

/**
 * Vérifie un nouveau ticket avant sa création.
 * Retourne un objet { champ: message } ; il est vide si tout est correct.
 */
export function validerTicket(t) {
  const e = {};

  if (t.client.trim().length < 2) e.client = 'Saisissez le nom du client.';
  if (!EMAIL_RE.test(t.email.trim())) e.email = 'Saisissez un e-mail valide, ex. nom@domaine.fr.';

  // Le téléphone est facultatif, mais s'il est rempli il doit être valide
  const tel = t.telephone.replace(/[\s.-]/g, '');
  if (tel !== '' && !TEL_RE.test(tel)) e.telephone = 'Numéro invalide, ex. 06 12 34 56 78.';

  if (t.appareil.trim().length < 2) e.appareil = 'Indiquez la marque et le modèle.';
  if (!TYPES_REPARATION.includes(t.reparation)) e.reparation = 'Choisissez un type de réparation.';
  if (!PRIORITES.includes(t.priorite)) e.priorite = 'Choisissez une priorité.';
  if (t.description.trim().length < 10) e.description = 'Décrivez le problème pour le technicien.';

  const devis = Number(t.devis);
  if (t.devis === '' || !Number.isFinite(devis) || devis < 0) {
    e.devis = 'Saisissez un montant supérieur ou égal à 0 €.';
  } else if (devis > 10000) {
    e.devis = 'Le montant ne peut pas dépasser 10 000 €.';
  }

  return e;
}

export const estValide = (erreurs) => Object.keys(erreurs).length === 0;
