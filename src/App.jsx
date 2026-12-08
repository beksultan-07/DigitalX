import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { PortailClient } from './pages/PortailClient';
import { TicketDetail } from './pages/TicketDetail';
import { TicketForm } from './pages/TicketForm';
import { TicketList } from './pages/TicketList';
import { TicketProvider } from './store/TicketContext';

export default function App() {
  return (
    <TicketProvider>
      <HashRouter>
        <Routes>
          {/* Espace technicien, avec la barre latérale */}
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="tickets" element={<TicketList />} />
            <Route path="tickets/:numero" element={<TicketDetail />} />
            <Route path="nouveau" element={<TicketForm />} />
          </Route>
          {/* Portail client, page séparée */}
          <Route path="suivi" element={<PortailClient />} />
          <Route path="*" element={<p style={{ padding: 40 }}>Page introuvable.</p>} />
        </Routes>
      </HashRouter>
    </TicketProvider>
  );
}
