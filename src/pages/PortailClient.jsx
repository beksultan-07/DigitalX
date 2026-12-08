import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MESSAGES_CLIENT, STATUTS } from '../lib/constantes';
import { formatDate, formatEuro, trouverTicketClient } from '../lib/tickets';
import { useTickets } from '../store/TicketContext';

/** Page publique : le client suit sa réparation avec son numéro de ticket et son e-mail. */
export function PortailClient() {
  const { tickets } = useTickets();
  const [numero, setNumero] = useState('');
  const [email, setEmail] = useState('');
  const [resultat, setResultat] = useState(undefined); // undefined = pas encore cherché

  function verifier(e) {
    e.preventDefault();
    setResultat(trouverTicketClient(tickets, numero, email));
  }

  const etape = resultat ? STATUTS.indexOf(resultat.statut) : -1;
  const derniereMaj = resultat ? resultat.historique[resultat.historique.length - 1].date : null;

  return (
    <div className="portail">
      <header className="portail-tete">
        <Link to="/" className="logo-sombre">DigitalX</Link>
        <span className="portail-slogan">Le suivi, en toute transparence</span>
      </header>

      <main className="portail-corps">
        <p className="surtitre centre">Le savoir-faire DigitalX, à votre service</p>
        <h1 className="portail-titre">
          Votre réparation,
          <br />
          en toute clarté.
        </h1>
        <p className="intro centre">Consultez l’avancement de votre réparation en quelques secondes.</p>

        <form className="carte portail-form" onSubmit={verifier}>
          <h2>Retrouver mon ticket</h2>
          <div className="ligne-form">
            <div>
              <label htmlFor="numero">Numéro de ticket</label>
              <input id="numero" placeholder="#1042" value={numero} onChange={(e) => setNumero(e.target.value)} required />
            </div>
            <div className="grand">
              <label htmlFor="mail">E-mail</label>
              <input id="mail" type="email" placeholder="nom@domaine.fr" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button className="btn" type="submit">Vérifier</button>
          </div>
          <p className="intro petit">Utilisez le numéro et l’e-mail indiqués lors du dépôt de votre appareil.</p>
        </form>

        {resultat === null && (
          <p className="bandeau-erreur" role="alert">
            Aucun ticket ne correspond à ces informations. Vérifiez le numéro et l’e-mail.
          </p>
        )}

        {resultat && (
          <div className="carte">
            <div className="carte-tete">
              <div>
                <p className="surtitre">Ticket #{resultat.numero}</p>
                <h2 className="grand-titre">{resultat.appareil}</h2>
                <p className="intro">Réparation : {resultat.reparation}</p>
              </div>
              <span className="pastille-statut">● {resultat.statut}</span>
            </div>

            <ol className="etapes" aria-label="Avancement de la réparation">
              {STATUTS.map((s, i) => (
                <li key={s} className={i <= etape ? 'faite' : ''} aria-current={i === etape ? 'step' : undefined}>
                  <span className="trait" />
                  <span className="rond">{i + 1}</span>
                  <span className="nom-etape">{s}</span>
                </li>
              ))}
            </ol>

            <div className="encart-bleu">
              <strong>
                Étape {etape + 1} sur {STATUTS.length} · {resultat.statut}
              </strong>
              <p>{MESSAGES_CLIENT[resultat.statut]}</p>
              <small className="maj">Dernière mise à jour : {formatDate(derniereMaj)}</small>
            </div>

            <div className="encart-gris">
              <div>
                <small>Montant du devis</small>
                <span className="montant">{formatEuro(resultat.devis)}</span>
              </div>
              <p className="intro petit">Montant TTC. Aucun paiement n’est demandé sur cette page.</p>
            </div>
          </div>
        )}

        <p className="pied-portail">
          Une question ? Votre atelier vous accompagne.
          <br />
          <small>Vos coordonnées restent privées. Seul l’état de votre réparation est affiché.</small>
        </p>
      </main>
    </div>
  );
}
