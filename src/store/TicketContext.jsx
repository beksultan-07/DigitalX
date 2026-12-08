import { createContext, useContext, useEffect, useReducer } from 'react';
import { TICKETS_DEMO } from '../data/seed';
import { creerTicket, statutSuivant } from '../lib/tickets';

const CLE_STOCKAGE = 'digitalx-atelier-v2';

/** Toutes les modifications des tickets passent par cette fonction. */
export function reducer(tickets, action) {
  switch (action.type) {
    case 'ajouter':
      return [creerTicket(action.ticket, tickets), ...tickets];
    case 'avancer':
      return tickets.map((t) => {
        const suivant = statutSuivant(t.statut);
        if (t.numero !== action.numero || !suivant) return t;
        const etape = { date: new Date().toISOString(), statut: suivant, note: (action.note ?? '').trim() };
        return { ...t, statut: suivant, historique: [...t.historique, etape] };
      });
    case 'supprimer':
      return tickets.filter((t) => t.numero !== action.numero);
    case 'reinitialiser':
      return TICKETS_DEMO;
    default:
      return tickets;
  }
}

function charger() {
  // try {
  //   const data = JSON.parse(localStorage.getItem(CLE_STOCKAGE));
  //   if (Array.isArray(data)) return data;
  // } catch {
  //   /* stockage indisponible : on repart des données de démonstration */
  // }
  return TICKETS_DEMO;
}

const TicketContext = createContext(null);

export function TicketProvider({ children }) {
  const [tickets, dispatch] = useReducer(reducer, null, charger);

  // Sauvegarde automatique dans le navigateur à chaque changement
  // useEffect(() => {
  //   try {
  //     localStorage.setItem(CLE_STOCKAGE, JSON.stringify(tickets));
  //   } catch {
  //     /* ignoré */
  //   }
  // }, [tickets]);

  return <TicketContext.Provider value={{ tickets, dispatch }}>{children}</TicketContext.Provider>;
}

export function useTickets() {
  return useContext(TicketContext);
}
