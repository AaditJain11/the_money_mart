import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { InvestorAwarenessPage } from './pages/InvestorAwarenessPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/services/mutual-funds"
            element={<ServiceDetailPage slug="mutual-funds" />}
          />
          <Route
            path="/services/life-insurance"
            element={<ServiceDetailPage slug="life-insurance" />}
          />
          <Route
            path="/services/general-insurance"
            element={<ServiceDetailPage slug="general-insurance" />}
          />
          <Route path="/services/equity" element={<ServiceDetailPage slug="equity" />} />
          <Route
            path="/services/fixed-income"
            element={<ServiceDetailPage slug="fixed-income" />}
          />
          <Route path="/calculators" element={<CalculatorsPage />} />
          <Route path="/calculators/:type" element={<CalculatorsPage />} />
          <Route path="/investor-awareness" element={<InvestorAwarenessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/disclosures" element={<LegalPage kind="disclosures" />} />
          <Route path="/disclaimer" element={<LegalPage kind="disclaimer" />} />
          <Route path="/privacy-policy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
