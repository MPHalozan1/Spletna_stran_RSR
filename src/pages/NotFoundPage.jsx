import { Link, useLocation } from 'react-router-dom';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../routes/routesConfig.js';

export function NotFoundPage() {
  const location = useLocation();
  const r = ROUTES.niNajdeno;

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="napaka-404-naslov"
      headingText="404 – Stran ni bila najdena"
      subtitleId="napaka-404-podnaslov"
      subtitleText="Izgleda, da ste zašli zunaj označenega šolskega kroga."
      footerCtaTo="/"
      footerCtaText="← Nazaj na domačo stran"
    >
      <section className="stran-404" aria-labelledby="naslov-404">
        <p className="koda-404" aria-hidden="true">
          404
        </p>
        <h2 id="naslov-404">Zahtevana pot ne obstaja</h2>
        <p className="opis-404">
          Naslov <code className="pot-404">{location.pathname}</code> ne ustreza
          nobeni strani v naši aplikaciji. Morda je bila povezava spremenjena
          ali pa je prišlo do tipkarske napake.
        </p>
        <div className="akcije-404">
          <Link to="/" className="gumb-primarni">
            Nazaj na domov
          </Link>
          <Link to="/storitve" className="gumb-sekundarni">
            Ponudba storitev
          </Link>
          <Link to="/simulator" className="gumb-sekundarni">
            Simulator letenja
          </Link>
        </div>
      </section>
    </Layout>
  );
}
