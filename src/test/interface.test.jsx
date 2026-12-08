import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
  window.location.hash = '#/';
});

describe('interface', () => {
  it('affiche le tableau de bord avec les 4 chiffres clés', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Tableau de bord' })).toBeInTheDocument();
    expect(screen.getByText('Prêts à restituer')).toBeInTheDocument();
    expect(screen.getByText('Revenu prévisionnel')).toBeInTheDocument();
  });

  it('bloque un formulaire vide puis crée un ticket valide', async () => {
    const u = userEvent.setup();
    window.location.hash = '#/nouveau';
    render(<App />);
    await u.click(screen.getByRole('button', { name: 'Créer le ticket' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Corrigez les 5 champs signalés');

    await u.type(screen.getByLabelText('Nom complet *'), 'Alice Moreau');
    await u.type(screen.getByLabelText('E-mail *'), 'alice@exemple.fr');
    await u.type(screen.getByLabelText('Marque et modèle *'), 'iPad 10e génération');
    await u.type(screen.getByLabelText('Description du problème *'), 'La batterie gonfle, la coque se déforme.');
    await u.type(screen.getByLabelText('Montant estimé (€) *'), '90');
    await u.click(screen.getByRole('button', { name: 'Créer le ticket' }));

    expect(await screen.findByText('Ticket #1043')).toBeInTheDocument();
    expect(screen.getByText('Alice Moreau')).toBeInTheDocument();
  });

  it('le portail client exige le bon e-mail', async () => {
    const u = userEvent.setup();
    window.location.hash = '#/suivi';
    render(<App />);
    await u.type(screen.getByLabelText('Numéro de ticket'), '#1042');
    await u.type(screen.getByLabelText('E-mail'), 'pirate@email.fr');
    await u.click(screen.getByRole('button', { name: 'Vérifier' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Aucun ticket ne correspond');

    await u.clear(screen.getByLabelText('E-mail'));
    await u.type(screen.getByLabelText('E-mail'), 'camille.martin@email.fr');
    await u.click(screen.getByRole('button', { name: 'Vérifier' }));
    expect(screen.getByText('Étape 3 sur 5 · En cours')).toBeInTheDocument();
  });
});
