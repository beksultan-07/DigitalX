import { describe, expect, it } from 'vitest';
import { TICKETS_DEMO } from '../data/seed';
import {
  calculerStats,
  creerTicket,
  filtrerTickets,
  prochainNumero,
  statutSuivant,
  trouverTicketClient,
} from '../lib/tickets';
import { estValide, validerTicket } from '../lib/validation';
import { reducer } from '../store/TicketContext';

const OK = {
  client: 'Jean Dupont',
  email: 'jean@exemple.fr',
  telephone: '06 12 34 56 78',
  appareil: 'Apple iPhone 14',
  reparation: 'Écran',
  priorite: 'Normale',
  description: 'Écran fissuré, le tactile ne répond plus.',
  devis: '150',
};

describe('vérification du formulaire', () => {
  it('accepte un ticket correct', () => {
    expect(estValide(validerTicket(OK))).toBe(true);
  });
  it('refuse un e-mail invalide', () => {
    expect(validerTicket({ ...OK, email: 'camille@' }).email).toBe('Saisissez un e-mail valide, ex. nom@domaine.fr.');
  });
  it('le téléphone est facultatif mais doit être valide s’il est rempli', () => {
    expect(validerTicket({ ...OK, telephone: '' }).telephone).toBeUndefined();
    expect(validerTicket({ ...OK, telephone: '+33 6 12 34 56 78' }).telephone).toBeUndefined();
    expect(validerTicket({ ...OK, telephone: '12345' }).telephone).toBeDefined();
  });
  it('refuse un devis négatif et une description vide', () => {
    const e = validerTicket({ ...OK, devis: '-20', description: '' });
    expect(e.devis).toBe('Saisissez un montant supérieur ou égal à 0 €.');
    expect(e.description).toBe('Décrivez le problème pour le technicien.');
  });
  it('signale 5 champs sur un formulaire vide', () => {
    const vide = { ...OK, client: '', email: '', telephone: '', appareil: '', description: '', devis: '' };
    expect(Object.keys(validerTicket(vide))).toHaveLength(5);
  });
});

describe('logique métier', () => {
  it('donne un numéro unique au nouveau ticket', () => {
    expect(prochainNumero(TICKETS_DEMO)).toBe(1043);
    expect(prochainNumero([])).toBe(1001);
  });
  it('crée un ticket « Réceptionné » avec un historique', () => {
    const t = creerTicket({ ...OK, email: ' JEAN@Exemple.fr ' }, TICKETS_DEMO, new Date('2026-12-08'));
    expect(t.numero).toBe(1043);
    expect(t.statut).toBe('Réceptionné');
    expect(t.email).toBe('jean@exemple.fr');
    expect(t.devis).toBe(150);
    expect(t.historique).toHaveLength(1);
  });
  it('suit le cycle Réceptionné → Restitué', () => {
    expect(statutSuivant('Réceptionné')).toBe('Diagnostic');
    expect(statutSuivant('En cours')).toBe('Prêt');
    expect(statutSuivant('Restitué')).toBeNull();
  });
  it('calcule les chiffres du tableau de bord', () => {
    const s = calculerStats(TICKETS_DEMO);
    expect(s.total).toBe(8);
    expect(s.enCours).toBe(1);
    expect(s.prets).toBe(2);
    expect(s.urgents).toBe(3);
    expect(s.revenuPrevisionnel).toBe(180 + 95 + 75 + 89 + 120 + 110 + 149);
  });
  it('recherche par modèle, client ou numéro et filtre par statut', () => {
    expect(filtrerTickets(TICKETS_DEMO, 'macbook', 'Tous')).toHaveLength(1);
    expect(filtrerTickets(TICKETS_DEMO, '#1042', 'Tous')[0].client).toBe('Camille Martin');
    expect(filtrerTickets(TICKETS_DEMO, '', 'Prêt')).toHaveLength(2);
    expect(filtrerTickets(TICKETS_DEMO, '', 'Tous')[0].numero).toBe(1042);
  });
  it('le client retrouve son ticket seulement avec le bon e-mail', () => {
    expect(trouverTicketClient(TICKETS_DEMO, '#1042', 'camille.martin@email.fr').appareil).toBe('iPhone 13');
    expect(trouverTicketClient(TICKETS_DEMO, '1042', 'pirate@email.fr')).toBeNull();
  });
});

describe('reducer', () => {
  it('ajoute, fait avancer et supprime un ticket', () => {
    let s = reducer(TICKETS_DEMO, { type: 'ajouter', ticket: OK });
    expect(s).toHaveLength(9);
    s = reducer(s, { type: 'avancer', numero: 1043, note: 'diagnostic fait' });
    const t = s.find((x) => x.numero === 1043);
    expect(t.statut).toBe('Diagnostic');
    expect(t.historique.at(-1).note).toBe('diagnostic fait');
    s = reducer(s, { type: 'supprimer', numero: 1043 });
    expect(s).toHaveLength(8);
  });
});
