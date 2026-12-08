import { Link } from 'react-router-dom';
import { Statut } from '../components/Badges';
import { STATUTS } from '../lib/constantes';
import { calculerStats, formatEuro } from '../lib/tickets';
import { useTickets } from '../store/TicketContext';

const deuxChiffres = (n) => String(n).padStart(2, '0');

const LIBELLES_RYTHME = {
  Réceptionné: 'Réceptionnés',
  Diagnostic: 'En diagnostic',
  'En cours': 'En cours',
  Prêt: 'Prêts',
  Restitué: 'Restitués',
};

export function Dashboard() {
  const { tickets } = useTickets();
  const s = calculerStats(tickets);
  const urgents = tickets.filter((t) => t.priorite === 'Haute' && t.statut !== 'Restitué');

  return (
    <section>
      <div className="tete-page">
        <div>
          <p className="surtitre">Votre atelier, en un coup d’œil</p>
          <h1>Tableau de bord</h1>
          <p className="intro">Bonjour Alex. Voici les priorités de votre atelier.</p>
        </div>
        <Link className="btn" to="/nouveau">+ Nouveau ticket</Link>
      </div>

      <div className="kpis">
        <div className="kpi">
          <span className="kpi-l">En cours</span>
          <span className="kpi-v bleu">{deuxChiffres(s.enCours)}</span>
          <span className="kpi-s">Réparations en cours</span>
        </div>
        <div className="kpi">
          <span className="kpi-l">Prêts à restituer</span>
          <span className="kpi-v vert">{deuxChiffres(s.prets)}</span>
          <span className="kpi-s">Vos clients peuvent passer</span>
        </div>
        <div className="kpi">
          <span className="kpi-l">Tickets urgents</span>
          <span className="kpi-v rouge">{deuxChiffres(s.urgents)}</span>
          <span className="kpi-s">À traiter en priorité</span>
        </div>
        <div className="kpi">
          <span className="kpi-l">Revenu prévisionnel</span>
          <span className="kpi-v">{formatEuro(s.revenuPrevisionnel)}</span>
          <span className="kpi-s">Sur les tickets ouverts</span>
        </div>
      </div>

      <div className="carte">
        <div className="carte-tete">
          <div>
            <h2>À traiter en priorité</h2>
            <p className="intro">Les réparations qui demandent votre attention.</p>
          </div>
          <span className="pastille-rouge">{urgents.length} urgents</span>
        </div>
        {urgents.length === 0 ? (
          <p className="intro">Aucune réparation urgente.</p>
        ) : (
          <div className="tableau-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ticket / Appareil</th>
                  <th>Client</th>
                  <th>Réparation</th>
                  <th>Statut</th>
                  <th className="num">Devis</th>
                </tr>
              </thead>
              <tbody>
                {urgents.map((t) => (
                  <tr key={t.numero}>
                    <td data-label="Ticket">
                      <Link to={`/tickets/${t.numero}`} className="lien-ticket">
                        <strong>#{t.numero} · {t.appareil}</strong>
                      </Link>
                      <span className="prio-texte">Priorité haute</span>
                    </td>
                    <td data-label="Client">{t.client}</td>
                    <td data-label="Réparation" className="gris">{t.reparation}</td>
                    <td data-label="Statut"><Statut statut={t.statut} /></td>
                    <td data-label="Devis" className="num fort">{formatEuro(t.devis)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Link to="/tickets" className="lien-bleu">Voir tous les tickets →</Link>
      </div>

      <div className="carte">
        <h2>Le rythme de l’atelier</h2>
        <p className="intro">Chaque réparation avance, étape par étape.</p>
        <div className="rythme">
          {STATUTS.map((st) => (
            <div key={st} className="rythme-case">
              <span className="rythme-v">{deuxChiffres(s.parStatut[st])}</span>
              <span>{LIBELLES_RYTHME[st]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
