// Petites icônes dessinées en SVG (pas de bibliothèque externe)
const props = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const IconeTableau = () => (
  <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
);
export const IconeTickets = () => (
  <svg {...props}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>
);
export const IconePlus = () => (
  <svg {...props}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconeGlobe = () => (
  <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
export const IconeAide = () => (
  <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01" /></svg>
);
export const IconeRecherche = () => (
  <svg {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
);
export const IconeFleche = () => (
  <svg {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
