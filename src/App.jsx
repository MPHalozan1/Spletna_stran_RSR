import { Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop.jsx';
import { AboutClubPage } from './pages/AboutClubPage.jsx';
import { ActivityPage } from './pages/ActivityPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { InfoPage } from './pages/InfoPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { SimulatorPage } from './pages/SimulatorPage.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/storitve" element={<ServicesPage />} />
        <Route path="/storitve/:id" element={<ServiceDetailPage />} />
        <Route path="/dejavnost" element={<ActivityPage />} />
        <Route path="/o-klubu" element={<AboutClubPage />} />
        <Route path="/informacije" element={<InfoPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />

        {/* Preusmeritve za stare HTML povezave */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route
          path="/dejavnost.html"
          element={<Navigate to="/dejavnost" replace />}
        />
        <Route
          path="/informacije.html"
          element={<Navigate to="/informacije" replace />}
        />
        <Route
          path="/kontakt.html"
          element={<Navigate to="/kontakt" replace />}
        />
        <Route
          path="/simulator.html"
          element={<Navigate to="/simulator" replace />}
        />

        {/* 404 – ujame vse nedefinirane poti */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
