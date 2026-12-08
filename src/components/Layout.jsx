import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { formatJour } from '../lib/tickets';
import { IconeAide, IconeGlobe, IconePlus, IconeTableau, IconeTickets } from './Icones';

const LIENS = [
  { to: '/', label: 'Tableau de bord', icone: <IconeTableau />, end: true },
  { to: '/tickets', label: 'Tickets', icone: <IconeTickets /> },
  { to: '/nouveau', label: 'Nouveau ticket', icone: <IconePlus /> },
  { to: '/suivi', label: 'Portail client', icone: <IconeGlobe /> },
];

function titrePage(chemin) {
  if (chemin.startsWith('/tickets/')) return 'Fiche ticket';
  if (chemin.startsWith('/tickets')) return 'Tickets de réparation';
  if (chemin.startsWith('/nouveau')) return 'Nouveau ticket';
  return 'Tableau de bord';
}

/** Mise en page de l'espace technicien : barre latérale + en-tête. */
export function Layout() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="app">
      <aside className={menuOuvert ? 'sidebar ouverte' : 'sidebar'}>
        <Link to="/" className="marque">
          <span className="logo">DigitalX</span>
          <span className="sous-logo">Espace technicien</span>
        </Link>
        <button className="burger" aria-label="Ouvrir le menu" aria-expanded={menuOuvert} onClick={() => setMenuOuvert((o) => !o)}>
          ☰
        </button>
        <nav aria-label="Navigation principale" className="nav">
          {LIENS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMenuOuvert(false)}>
              {l.icone}
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="bas-sidebar">
          <div className="aide">
            <IconeAide />
            <div>
              <strong>Besoin d’aide ?</strong>
              <span>Contacter le support</span>
            </div>
          </div>
          <p className="connecte">
            Connecté en tant que
            <br />
            <strong>Alex Moreau · Technicien</strong>
          </p>
        </div>
      </aside>

      <div className="principal">
        <header className="entete">
          <span className="fil">Atelier / {titrePage(pathname)}</span>
          <span className="date-atelier">
            <small>Atelier Paris</small>
            {formatJour()}
          </span>
        </header>
        <main className="contenu">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
