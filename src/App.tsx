import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })));
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const CalculatorsPage = lazy(() =>
  import('./pages/CalculatorsPage').then((m) => ({ default: m.CalculatorsPage }))
);
const InvestorAwarenessPage = lazy(() =>
  import('./pages/InvestorAwarenessPage').then((m) => ({ default: m.InvestorAwarenessPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

function RouteFallback() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center bg-white">
      <div className="w-6 h-6 rounded-sm border-2 border-[#EC268F] border-t-transparent animate-spin" />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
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
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
