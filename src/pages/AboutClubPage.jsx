import { Link } from 'react-router-dom';
import aeroklubImg from '../assets/aeroklub.jpg';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../routes/routesConfig.js';

const OPREMA_SEZNAM = [
  {
    oznaka: 'Šolska flota',
    naslov: 'RC trenerji EPO in sistem učitelj–učenec',
    opis: 'Stabilni visokokrilni modeli s povezanima oddajnikoma omogočajo varne prve polete brez tveganja za poškodbo lastne opreme.',
  },
  {
    oznaka: 'Jadralna sekcija',
    naslov: 'Dvosedežno jadralno letalo ASK-21',
    opis: 'Klubsko dvosedežno šolsko letalo z odličnimi jadralnimi lastnostmi za informativne polete in začetno šolanje pilotov.',
  },
  {
    oznaka: 'Vzletna infrastruktura',
    naslov: 'Vitlo z jekleno zajlo in urejena steza',
    opis: 'Na športnem letališču Moškanjci razpolagamo s pokošeno travnato stezo ter zmogljivim vitlom za hitre in ekonomične vzlete.',
  },
  {
    oznaka: 'Tehnična delavnica',
    naslov: 'Orodje za balzo, kompozite in elektroniko',
    opis: 'Opremljena klubska delavnica vključuje spajkalne postaje, polnilce LiPo, merilnike težišča in računalniški simulator.',
  },
];

const MENTORJI = [
  {
    ime: 'Miha Plajnšek',
    vloga: 'Mentor modelarstva in avtor projekta',
    podrocje: 'Šolski RC modeli, začetne delavnice in simulator letenja',
  },
  {
    ime: 'Marko Novak',
    vloga: 'Inštruktor jadralnega letenja',
    podrocje: 'Vzleti z vitlom, tandemski poleti in varnost letenja',
  },
  {
    ime: 'Janez Horvat',
    vloga: 'Mojster gradnje modelov',
    podrocje: 'Konstrukcija iz balze, aeroprofili in kompozitna krila F5J',
  },
  {
    ime: 'Aleš Zupančič',
    vloga: 'Tehnični vodja za elektroniko',
    podrocje: 'ESC krmilniki, LiPo varnost, telemetrija in LED osvetlitev',
  },
];

export function AboutClubPage() {
  const r = ROUTES.oKlubu;

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="o-klubu-glavni-naslov"
      headingText="O klubu – Modelarska sekcija Aerokluba Ptuj"
      subtitleId="o-klubu-podnaslov"
      subtitleText="Tradicija tehnične kulture, mentorstva in varnega letenja na športnem letališču Moškanjci."
      footerCtaTo="/storitve"
      footerCtaText="Razišči našo ponudbo storitev →"
    >
      <section className="o-klubu-uvod-sekcija">
        <div className="o-klubu-uvod-mreza">
          <div>
            <h2>1. Naša zgodovina in poslanstvo</h2>
            <p>
              Modelarska sekcija deluje v okviru{' '}
              <strong>Aerokluba Ptuj</strong> na športnem letališču Moškanjci.
              Že vrsto let povezujemo ljubitelje letalstva vseh generacij — od
              osnovnošolcev, ki izdelujejo svoj prvi leseni model, do izkušenih
              pilotov kategorij F5J, F3A in jadralnih letal.
            </p>
            <p>
              Naše poslanstvo temelji na treh stebrih:{' '}
              <strong>prenosu praktičnega tehničnega znanja</strong>,{' '}
              <strong>odgovornem in varnem letenju</strong> v skladu z
              evropskimi predpisi CAA ter{' '}
              <strong>prijateljski skupnosti</strong>, kjer si člani medsebojno
              pomagamo pri gradnji in nastavitvah modelov.
            </p>
          </div>

          <figure className="o-klubu-slika-ovoj">
            <img
              src={aeroklubImg}
              alt="Vzletno-pristajalna steza na letališču Moškanjci"
            />
            <figcaption>
              Domača steza v Moškanjcih je središče naših treningov, delavnic in
              klubskih srečanj.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="o-klubu-oprema-sekcija">
        <h2>2. Klubska flota in oprema delavnice</h2>
        <div className="o-klubu-kartice-mreza">
          {OPREMA_SEZNAM.map((postavka) => (
            <article key={postavka.naslov} className="o-klubu-kartica">
              <span className="kartica-stopnja">{postavka.oznaka}</span>
              <h3>{postavka.naslov}</h3>
              <p>{postavka.opis}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="o-klubu-mentorji-sekcija">
        <h2>3. Naši mentorji in vodje dejavnosti</h2>
        <div className="o-klubu-kartice-mreza">
          {MENTORJI.map((mentor) => (
            <article key={mentor.ime} className="o-klubu-kartica">
              <h3>{mentor.ime}</h3>
              <p className="mentor-vloga">{mentor.vloga}</p>
              <p>{mentor.podrocje}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="o-klubu-cta-sekcija">
        <h2>4. Pridružite se nam na stezi</h2>
        <p>
          Ne glede na to, ali želite prvič preizkusiti RC model, se udeležiti
          delavnice ali poleteti v tandemu nad Ptujskim poljem, vas z veseljem
          sprejmemo.
        </p>
        <div className="o-klubu-cta-gumbi">
          <Link to="/storitve" className="gumb-primarni">
            Oglej si ponudbo storitev
          </Link>
          <Link to="/simulator" className="gumb-sekundarni">
            Preizkusi 2D simulator
          </Link>
          <Link to="/kontakt" className="gumb-sekundarni">
            Stopi v stik z nami
          </Link>
        </div>
      </section>
    </Layout>
  );
}
