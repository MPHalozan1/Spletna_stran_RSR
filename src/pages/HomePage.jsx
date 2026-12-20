import '../styles/index.css';
import aeroklubImg from '../assets/aeroklub.jpg';
import { GreetingClock } from '../components/GreetingClock.jsx';
import { Layout } from '../components/Layout.jsx';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes/routesConfig.js';

export function HomePage() {
  const r = ROUTES.domov;

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="domov-glavni-naslov"
      headingText="Modelarska sekcija Aerokluba Ptuj - RC Letala"
      subtitleId="domov-podnaslov"
      subtitleText="Lokalna skupnost ljubiteljev gradnje in letenja z radijsko vodenimi letalskimi modeli v Spodnjem Podravju in Halozah."
      footerCtaTo="/kontakt"
      footerCtaText="Stopite v stik z nami"
    >
      <GreetingClock />

      <section id="o-nas">
        <div id="uvodni-grid">
          <div id="uvodni-tekst">
            <h2 id="naslov-o-nas">1. Kdo smo in kaj počnemo?</h2>
            <blockquote id="citat-o-nas">
              <p id="odstavek-o-nas">
                Modelarska sekcija deluje v okviru <strong>Aerokluba Ptuj</strong>{' '}
                na športnem letališču v Moškanjcih. Združujemo navdušence nad
                letalskim modelarstvom, aerodinamiko, elektroniko in mehaniko.
                Naš glavni namen je ohranjanje tehnične kulture, prenos znanja na
                mlajše generacije ter varno izvajanje letenja z radijsko
                vodenimi (RC) modeli letal in jadralnih modelov.
              </p>
            </blockquote>

            <div id="uvodni-cta-sklop">
              <Link
                to="/storitve"
                id="glavni-cta-gumb"
                className="gumb-primarni"
              >
                Oglej si ponudbo storitev
              </Link>
              <Link
                to="/kontakt"
                id="sekundarni-cta-gumb"
                className="gumb-sekundarni"
              >
                Prijava na preizkusni polet
              </Link>
            </div>
          </div>

          <figure id="domov-fotografija">
            <img
              id="slika-letalisce"
              src={aeroklubImg}
              alt="Prikaz vzletno-pristajalne steze letališča Moškanjci"
            />
            <figcaption id="opis-slike-domov">
              Vzletno-pristajalna steza modelarske sekcije na športnem
              letališču Moškanjci pri Ptuju.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="komu-je-namenjeno">
        <h2 id="naslov-skupine">2. Komu je dejavnost namenjena?</h2>
        <p id="opis-skupine">
          Naša vrata so odprta vsem generacijam iz Ptuja, Haloz in širše
          okolice, ne glede na predznanje:
        </p>

        <div id="ciljne-skupine-mreza">
          <article id="kartica-zacetniki">
            <span id="znacka-zacetniki" className="kartica-stopnja">
              01 / Osnovni nivo
            </span>
            <h3 id="naslov-zacetniki">Začetniki in osnovnošolci</h3>
            <p id="besedilo-zacetniki">
              Mladi tehnični navdušenci se pri nas naučijo osnov obdelave lesa
              (balze), branja načrtov in prvih korakov upravljanja šolskih RC
              modelov prek sistema dvojnih komand (učitelj-učenec).
            </p>
          </article>

          <article id="kartica-dijaki">
            <span id="znacka-dijaki" className="kartica-stopnja">
              02 / Tehnični razvoj
            </span>
            <h3 id="naslov-dijaki">Dijaki, študenti in elektroniki</h3>
            <p id="besedilo-dijaki">
              Za vse, ki želijo povezati znanje elektrotehnike,
              mikrokrmilnikov, telemetrije in 3D-tiska z dejanskim
              preizkušanjem modelov na terenu.
            </p>
          </article>

          <article id="kartica-izkuseni">
            <span id="znacka-izkuseni" className="kartica-stopnja">
              03 / Tekmovalni nivo
            </span>
            <h3 id="naslov-izkuseni">Izkušeni piloti in tekmovalci</h3>
            <p id="besedilo-izkuseni">
              Člani z lastnimi modeli pridobijo dostop do urejene in pokošene
              vzletno-pristajalne steze, registriranega modelarskega območja ter
              družbe kolegov v kategorijah F5J in F3A.
            </p>
          </article>
        </div>
      </section>

      <section id="povabilo">
        <h2 id="naslov-povabilo">3. Spoznajte naše delo podrobneje</h2>
        <fieldset id="okvir-povabilo">
          <legend id="legenda-povabilo">
            <strong>Hitre povezave do pomembnih informacij</strong>
          </legend>
          <ul id="seznam-povabilo">
            <li id="povezava-element-storitve">
              Raziščite celoten katalog in poiščite svoj termin:{' '}
              <Link to="/storitve" id="povezava-storitve">
                ponudba tečajev, delavnic, poletov in tekmovanj
              </Link>
              .
            </li>
            <li id="povezava-element-1">
              Preberite več o tem, kako poteka{' '}
              <Link to="/dejavnost" id="povezava-dejavnost">
                gradnja modelov in šola letenja
              </Link>
              .
            </li>
            <li id="povezava-element-o-klubu">
              Spoznajte našo zgodovino, opremo in mentorje na strani{' '}
              <Link to="/o-klubu" id="povezava-o-klubu">
                O klubu – Modelarska sekcija Aerokluba Ptuj
              </Link>
              .
            </li>
            <li id="povezava-element-2">
              Oglejte si{' '}
              <Link to="/informacije" id="povezava-informacije">
                tedenski urnik srečanj, lokacijo steze in cenik članarine
              </Link>
              .
            </li>
            <li id="povezava-element-3">
              Imate vprašanje ali želite preizkusni polet?{' '}
              <Link to="/kontakt" id="povezava-kontakt">
                Pišite nam prek kontaktnega obrazca
              </Link>
              .
            </li>
            <li id="povezava-element-4">
              Preizkusite naš interaktivni{' '}
              <Link to="/simulator" id="povezava-simulator">
                2D simulator jadralnega letenja in termike
              </Link>
              .
            </li>
          </ul>
        </fieldset>
      </section>
    </Layout>
  );
}
