import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Priorite, Statut } from '../components/Badges';
import { formatDate, formatEuro, statutSuivant } from '../lib/tickets';
import { useTickets } from '../store/TicketContext';

export function TicketDetail() {
  const { numero } = useParams();
  const { tickets, dispatch } = useTickets();
  const navigate = useNavigate();
  const [note, setNote] = useState('');
  const t = tickets.find((x) => x.numero === Number(numero));

  if (!t) {
    return (
      <section>
        <h1>Ticket introuvable</h1>
        <Link to="/tickets" className="lien-bleu">← Retour aux tickets</Link>
      </section>
    );
  }

  const suivant = statutSuivant(t.statut);

  return (
    <section>
      <Link to="/tickets" className="lien-bleu">← Tickets</Link>
      <p className="surtitre">Ticket #{t.numero}</p>
      <h1 className="titre-ticket">
        {t.appareil} <Statut statut={t.statut} />
      </h1>

      <div className="deux-col large-gauche">
        <div className="carte">
          <h2>Informations</h2>
          <dl className="infos">
            <dt>Client</dt>
            <dd>{t.client}</dd>
            <dt>E-mail</dt>
            <dd>{t.email}</dd>
            <dt>Téléphone</dt>
            <dd>{t.telephone || '—'}</dd>
            <dt>Réparation</dt>
            <dd>{t.reparation}</dd>
            <dt>Priorité</dt>
            <dd><Priorite priorite={t.priorite} /></dd>
            <dt>Devis</dt>
            <dd className="fort">{formatEuro(t.devis)}</dd>
            <dt>Problème</dt>
            <dd>{t.description}</dd>
          </dl>
        </div>

        <div className="carte">
          <h2>Suivi de la réparation</h2>
          <ul className="frise">
            {t.historique.map((h, i) => (
              <li key={i}>
                <Statut statut={h.statut} />
                <span className="intro petit">{formatDate(h.date)}</span>
                {h.note && <p>{h.note}</p>}
              </li>
            ))}
          </ul>
          {suivant ? (
            <div className="avancer">
              <label htmlFor="note">Note pour cette étape (facultatif)</label>
              <input id="note" value={note} placeholder="Ex. pièce remplacée" onChange={(e) => setNote(e.target.value)} />
              <button
                className="btn"
                onClick={() => {
                  dispatch({ type: 'avancer', numero: t.numero, note });
                  setNote('');
                }}
              >
                Passer à « {suivant} »
              </button>
            </div>
          ) : (
            <p className="intro">Réparation terminée : l’appareil a été restitué.</p>
          )}
        </div>
      </div>

      <button
        className="btn-danger"
        onClick={() => {
          dispatch({ type: 'supprimer', numero: t.numero });
          navigate('/tickets');
        }}
      >
        Supprimer ce ticket
      </button>
    </section>
  );
}
