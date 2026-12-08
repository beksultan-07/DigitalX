import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRIORITES, TYPES_REPARATION } from '../lib/constantes';
import { prochainNumero } from '../lib/tickets';
import { estValide, validerTicket } from '../lib/validation';
import { useTickets } from '../store/TicketContext';

const VIDE = {
  client: '',
  email: '',
  telephone: '',
  appareil: '',
  reparation: 'Écran',
  priorite: 'Normale',
  description: '',
  devis: '',
};

export function TicketForm() {
  const { tickets, dispatch } = useTickets();
  const navigate = useNavigate();
  const [f, setF] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [envoye, setEnvoye] = useState(false);

  const maj = (champ) => (e) => setF((p) => ({ ...p, [champ]: e.target.value }));

  function soumettre(e) {
    e.preventDefault();
    const err = validerTicket(f);
    setErreurs(err);
    setEnvoye(true);
    if (!estValide(err)) return;
    const numero = prochainNumero(tickets);
    dispatch({ type: 'ajouter', ticket: f });
    navigate(`/tickets/${numero}`);
  }

  // Attributs communs : lien entre le champ et son message d'erreur (lecteurs d'écran)
  const attrs = (champ) => ({
    id: champ,
    value: f[champ],
    onChange: maj(champ),
    'aria-invalid': erreurs[champ] ? true : undefined,
    'aria-describedby': erreurs[champ] ? `${champ}-err` : undefined,
  });
  const message = (champ) =>
    erreurs[champ] && (
      <span className="err" id={`${champ}-err`}>
        {erreurs[champ]}
      </span>
    );

  const nbErreurs = Object.keys(erreurs).length;

  return (
    <section>
      <p className="surtitre">Tickets / Création</p>
      <h1>Nouveau ticket</h1>
      <p className="intro">Enregistrez l’appareil et préparez sa prise en charge.</p>

      {envoye && nbErreurs > 0 && (
        <div className="bandeau-erreur" role="alert">
          <strong>Le ticket n’a pas été créé.</strong>
          <span>
            Corrigez {nbErreurs === 1 ? 'le champ signalé' : `les ${nbErreurs} champs signalés`} ci-dessous, puis réessayez.
          </span>
        </div>
      )}

      <form className="grille-form" onSubmit={soumettre} noValidate>
        <div className="col-gauche">
          <fieldset className="carte">
            <legend>Client</legend>
            <p className="intro">Les champs marqués d’un * sont obligatoires.</p>
            <div className="deux-col">
              <div>
                <label htmlFor="client">Nom complet *</label>
                <input placeholder="Ex. Camille Martin" {...attrs('client')} />
                {message('client')}
              </div>
              <div>
                <label htmlFor="email">E-mail *</label>
                <input type="email" placeholder="nom@domaine.fr" {...attrs('email')} />
                {message('email')}
              </div>
            </div>
            <label htmlFor="telephone">Téléphone</label>
            <input type="tel" placeholder="06 12 34 56 78" {...attrs('telephone')} />
            {message('telephone')}
          </fieldset>

          <fieldset className="carte">
            <legend>02 · Appareil</legend>
            <div className="deux-col">
              <div>
                <label htmlFor="appareil">Marque et modèle *</label>
                <input placeholder="Ex. Apple iPhone 13" {...attrs('appareil')} />
                {message('appareil')}
              </div>
              <div>
                <label htmlFor="reparation">Type de réparation *</label>
                <select {...attrs('reparation')}>
                  {TYPES_REPARATION.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <label htmlFor="priorite">Priorité *</label>
            <select {...attrs('priorite')}>
              {PRIORITES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <label htmlFor="description">Description du problème *</label>
            <textarea rows={4} placeholder="Décrivez le problème rencontré…" {...attrs('description')} />
            {message('description')}
          </fieldset>
        </div>

        <div className="col-droite">
          <fieldset className="carte">
            <legend>03 · Devis</legend>
            <label htmlFor="devis">Montant estimé (€) *</label>
            <input type="number" min="0" step="1" placeholder="0" {...attrs('devis')} />
            {message('devis')}
            <p className="intro petit">Le montant est une estimation, à confirmer après le diagnostic.</p>
            <div className="encart-bleu">
              <small>Statut à la création</small>
              <strong>Réceptionné</strong>
            </div>
            <p className="intro petit">Une fois créé, le ticket pourra être suivi par le client avec son numéro et son e-mail.</p>
            <button type="submit" className="btn large">Créer le ticket</button>
            <button type="button" className="btn-blanc large" onClick={() => navigate(-1)}>Annuler</button>
          </fieldset>
          <div className="encart-info">
            <strong>Les bonnes informations, au bon endroit.</strong>
            <p>L’e-mail du client permet de retrouver sa réparation sur le portail. Vérifiez-le avant de créer le ticket.</p>
          </div>
        </div>
      </form>
    </section>
  );
}
