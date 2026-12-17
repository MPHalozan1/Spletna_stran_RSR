import { useRouter } from './context/routerContext.js';
import { ActivityPage } from './pages/ActivityPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { InfoPage } from './pages/InfoPage.jsx';
import { SimulatorPage } from './pages/SimulatorPage.jsx';

export default function App() {
  const { route } = useRouter();

  switch (route.key) {
    case 'dejavnost':
      return <ActivityPage />;
    case 'informacije':
      return <InfoPage />;
    case 'kontakt':
      return <ContactPage />;
    case 'simulator':
      return <SimulatorPage />;
    case 'domov':
    default:
      return <HomePage />;
  }
}
