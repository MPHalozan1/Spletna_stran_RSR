import { Link } from 'react-router-dom';
import { formatirajCeno } from '../api/servicesApi.js';
import { ServiceBadge } from './ServiceBadge.jsx';

export function ServiceCard({ storitev }) {
  const podrobnostiPot = `/storitve/${storitev.id}`;
  const jeNaVoljo = Boolean(storitev.razpolozljivost);

  return (
    <article
      className={`storitev-kartica${jeNaVoljo ? '' : ' je-zasedeno'}`}
    >
      <Link to={podrobnostiPot} className="storitev-slika-povezava">
        <img
          src={storitev.slika}
          alt={storitev.naziv}
          className="storitev-slika"
          loading="lazy"
        />
        <div className="storitev-slika-znacke">
          <ServiceBadge vrsta="kategorija">{storitev.kategorija}</ServiceBadge>
          <ServiceBadge vrsta={jeNaVoljo ? 'na-voljo' : 'zasedeno'}>
            {jeNaVoljo
              ? `Na voljo (${storitev.prostaMesta})`
              : 'Zasedeno'}
          </ServiceBadge>
        </div>
      </Link>

      <div className="storitev-telo">
        <div className="storitev-glava">
          <h3 className="storitev-naslov">
            <Link to={podrobnostiPot}>{storitev.naziv}</Link>
          </h3>
          <span
            className={`storitev-cena${Number(storitev.cena) === 0 ? ' je-brezplacno' : ''}`}
          >
            {formatirajCeno(storitev.cena)}
          </span>
        </div>

        <p className="storitev-opis">{storitev.opis}</p>

        <dl className="storitev-meta">
          <div className="storitev-meta-par">
            <dt>Termin</dt>
            <dd>{storitev.termin}</dd>
          </div>
          <div className="storitev-meta-par">
            <dt>Trajanje</dt>
            <dd>{storitev.trajanje}</dd>
          </div>
          <div className="storitev-meta-par">
            <dt>Zahtevnost</dt>
            <dd>{storitev.tezavnost}</dd>
          </div>
          <div className="storitev-meta-par">
            <dt>Zrakoplov</dt>
            <dd>{storitev.tipZrakoplova}</dd>
          </div>
        </dl>

        <div className="storitev-noga">
          <Link to={podrobnostiPot} className="gumb-podrobnosti">
            Podrobnosti storitve &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
