import { useDeferredValue, useState } from 'react';
import { Link } from 'react-router-dom';
import { Priorite, Statut } from '../components/Badges';
import { IconeFleche, IconeRecherche } from '../components/Icones';
import { STATUTS } from '../lib/constantes';
import { compterParStatut, filtrerTickets, formatEuro } from '../lib/tickets';
import { useTickets } from '../store/TicketContext';

const PAR_PAGE = 6;

export function TicketList() {
  const { tickets, dispatch } = useTickets();
  const [recherche, setRecherche] = useState('');
  const [statut, setStatut] = useState('Tous');
  const [page, setPage] = useState(0);
  const q = useDeferredValue(recherche);

  const compte = compterParStatut(tickets);
  const liste = filtrerTickets(tickets, q, statut);
  const nbPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
  const pageCourante = Math.min(page, nbPages - 1);
  const visibles = liste.slice(pageCourante * PAR_PAGE, (pageCourante + 1) * PAR_PAGE);

  const choisirStatut = (s) => {
    setStatut(s);
    setPage(0);
  };

  return (
    <section>
      <div className="tete-page">
        <div>
          <p className="surtitre">Gestion des réparations</p>
          <h1>Tickets de réparation</h1>
          <p className="intro">Retrouvez chaque appareil, du dépôt à la restitution.</p>
        </div>
        <Link className="btn" to="/nouveau">+ Nouveau ticket</Link>
      </div>

      <div className="carte">
        <label htmlFor="recherche" className="label-fort">Rechercher un ticket</label>
        <div className="champ-recherche">
          <IconeRecherche />
          <input
            id="recherche"
            type="search"
            placeholder="Rechercher par modèle, client ou numéro de ticket…"
            value={recherche}
            onChange={(e) => {
              setRecherche(e.target.value);
              setPage(0);
            }}
          />
        </div>
        <div className="filtres" role="group" aria-label="Filtrer par statut">
          <button className={statut === 'Tous' ? 'filtre actif' : 'filtre'} onClick={() => choisirStatut('Tous')}>
            Tous · {tickets.length}
          </button>
          {STATUTS.map((s) => (
            <button key={s} className={statut === s ? 'filtre actif' : 'filtre'} onClick={() => choisirStatut(s)}>
              {s} · {compte[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="carte">
        <p className="intro">
          {liste.length} ticket(s) · Triés du plus récent au plus ancien
        </p>
        <div className="tableau-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticket / Appareil</th>
                <th>Client</th>
                <th>Réparation</th>
                <th>Statut</th>
                <th>Priorité</th>
                <th className="num">Devis</th>
                <th aria-label="Ouvrir" />
              </tr>
            </thead>
            <tbody>
              {visibles.map((t) => (
                <tr key={t.numero}>
                  <td data-label="Ticket">
                    <span className="num-ticket">#{t.numero}</span>
                    <strong>{t.appareil}</strong>
                  </td>
                  <td data-label="Client">{t.client}</td>
                  <td data-label="Réparation" className="gris">{t.reparation}</td>
                  <td data-label="Statut"><Statut statut={t.statut} /></td>
                  <td data-label="Priorité"><Priorite priorite={t.priorite} /></td>
                  <td data-label="Devis" className="num fort">{formatEuro(t.devis)}</td>
                  <td className="fleche">
                    <Link to={`/tickets/${t.numero}`} aria-label={`Ouvrir le ticket ${t.numero}`}>
                      <IconeFleche />
                    </Link>
                  </td>
                </tr>
              ))}
              {liste.length === 0 && (
                <tr>
                  <td colSpan={7} className="vide">Aucun ticket ne correspond à votre recherche.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span className="intro">
            Affichage de {liste.length === 0 ? 0 : pageCourante * PAR_PAGE + 1} à {pageCourante * PAR_PAGE + visibles.length} sur {liste.length} tickets
          </span>
          <div>
            <button className="btn-blanc" disabled={pageCourante === 0} onClick={() => setPage(pageCourante - 1)}>Précédent</button>
            <button className="btn-blanc" disabled={pageCourante >= nbPages - 1} onClick={() => setPage(pageCourante + 1)}>Suivant →</button>
          </div>
        </div>
      </div>

      <button className="lien-discret" onClick={() => dispatch({ type: 'reinitialiser' })}>
        Réinitialiser les données de démonstration
      </button>
    </section>
  );
}
