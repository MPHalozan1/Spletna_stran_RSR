import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  formatirajCeno,
  jeNapakaPreklica,
  pridobiStoritevPoId,
  rezervirajMesto,
} from '../api/servicesApi.js';
import { ErrorState } from '../components/ErrorState.jsx';
import { Layout } from '../components/Layout.jsx';
import { LoadingState } from '../components/LoadingState.jsx';
import { ServiceBadge } from '../components/ServiceBadge.jsx';
import { ROUTES } from '../routes/routesConfig.js';

export function ServiceDetailPage() {
  const { id } = useParams();
  const r = ROUTES.podrobnostiStoritve;

  const [storitev, setStoritev] = useState(null);
  const [nalaganje, setNalaganje] = useState(true);
  const [niNajdeno, setNiNajdeno] = useState(false);
  const [napaka, setNapaka] = useState('');
  const [ponovniPoskus, setPonovniPoskus] = useState(0);

  const [rezervacijaVteku, setRezervacijaVteku] = useState(false);
  const [sporociloRezervacije, setSporociloRezervacije] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function naloziPodrobnosti() {
      setNalaganje(true);
      setNiNajdeno(false);
      setNapaka('');
      setStoritev(null);
      setSporociloRezervacije(null);

      try {
        const podatek = await pridobiStoritevPoId(id, controller.signal);
        if (!podatek || !podatek.id) {
          setNiNajdeno(true);
        } else {
          setStoritev(podatek);
        }
      } catch (err) {
        if (jeNapakaPreklica(err)) {
          return;
        }
        if (err?.response?.status === 404) {
          setNiNajdeno(true);
        } else {
          setNapaka(
            err?.response?.status
              ? `Strežnik je vrnil napako (HTTP ${err.response.status}).`
              : 'Ni mogoče vzpostaviti povezave z lokalnim REST API strežnikom (http://localhost:3001).'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setNalaganje(false);
        }
      }
    }

    naloziPodrobnosti();

    return () => {
      controller.abort();
    };
  }, [id, ponovniPoskus]);

  const obRezervaciji = useCallback(async () => {
    if (!storitev || !storitev.razpolozljivost || rezervacijaVteku) {
      return;
    }

    setRezervacijaVteku(true);
    setSporociloRezervacije(null);

    try {
      const posodobljena = await rezervirajMesto(storitev);
      setStoritev(posodobljena);
      setSporociloRezervacije({
        vrsta: 'uspeh',
        besedilo:
          'Vaše mesto je uspešno rezervirano in shranjeno na strežniku. Preostala prosta mesta: ' +
          posodobljena.prostaMesta +
          '.',
      });
    } catch (err) {
      setSporociloRezervacije({
        vrsta: 'napaka',
        besedilo:
          err?.response?.status
            ? `Rezervacija ni uspela (HTTP ${err.response.status}). Poskusite znova.`
            : 'Rezervacije ni bilo mogoče shraniti, ker API strežnik ni dosegljiv.',
      });
    } finally {
      setRezervacijaVteku(false);
    }
  }, [storitev, rezervacijaVteku]);

  const ponovi = useCallback(() => {
    setPonovniPoskus((n) => n + 1);
  }, []);

  const naslovStrani = storitev
    ? `${storitev.naziv} | RC Modelarstvo Ptuj`
    : niNajdeno
      ? 'Storitev ne obstaja | RC Modelarstvo Ptuj'
      : r.title;

  return (
    <Layout
      badgeLabel={storitev ? storitev.kategorija : r.badgeLabel}
      pageTitle={naslovStrani}
      pageDescription={storitev ? storitev.opis : r.description}
      headingId="podrobnosti-glavni-naslov"
      headingText={
        storitev
          ? storitev.naziv
          : niNajdeno
            ? 'Zahtevana storitev ne obstaja'
            : 'Podrobnosti storitve'
      }
      subtitleId="podrobnosti-podnaslov"
      subtitleText={
        storitev
          ? `${storitev.kategorija} · ${storitev.lokacija}`
          : niNajdeno
            ? `Storitev z oznako ID "${id}" ni bila najdena v bazi ponudbe.`
            : 'Pregled vseh podatkov, termina in možnosti prijave na izbrano storitev.'
      }
      footerCtaTo="/storitve"
      footerCtaText="← Nazaj na ponudbo storitev"
    >
      <nav className="drobtinice" aria-label="Pot po strani">
        <Link to="/">Domov</Link>
        <span aria-hidden="true">/</span>
        <Link to="/storitve">Ponudba storitev</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">
          {storitev ? storitev.naziv : `Storitev #${id}`}
        </span>
      </nav>

      {nalaganje ? (
        <LoadingState sporocilo="Nalaganje podrobnosti storitve..." />
      ) : niNajdeno ? (
        <section className="stanje-okvir stanje-ni-najdeno" role="alert">
          <span className="stanje-ikona" aria-hidden="true">
            &#9992;&#65039;
          </span>
          <h2 className="stanje-naslov">Storitev z ID &quot;{id}&quot; ne obstaja</h2>
          <p className="stanje-besedilo">
            Storitev, ki ste jo iskali, je bila morda odstranjena ali pa je
            povezava neveljavna. Preverite našo aktualno ponudbo storitev.
          </p>
          <div className="stanje-akcije">
            <Link to="/storitve" className="gumb-primarni">
              Nazaj na ponudbo storitev
            </Link>
            <Link to="/" className="gumb-sekundarni">
              Na domačo stran
            </Link>
          </div>
        </section>
      ) : napaka ? (
        <ErrorState
          naslov="Napaka pri nalaganju podrobnosti storitve"
          sporocilo={napaka}
          onPonovi={ponovi}
        />
      ) : storitev ? (
        <article className="podrobnosti-kartica">
          <div className="podrobnosti-vrh">
            <figure className="podrobnosti-slika-ovoj">
              <img
                src={storitev.slika}
                alt={storitev.naziv}
                className="podrobnosti-slika"
              />
            </figure>

            <div className="podrobnosti-povzetek">
              <div className="podrobnosti-znacke">
                <ServiceBadge vrsta="kategorija">
                  {storitev.kategorija}
                </ServiceBadge>
                <ServiceBadge
                  vrsta={storitev.razpolozljivost ? 'na-voljo' : 'zasedeno'}
                >
                  {storitev.razpolozljivost
                    ? 'Razpoložljivo'
                    : 'Trenutno zasedeno'}
                </ServiceBadge>
                <ServiceBadge vrsta="tezavnost">
                  {storitev.tezavnost}
                </ServiceBadge>
              </div>

              <div className="podrobnosti-cena-blok">
                <span className="podrobnosti-cena-oznaka">Cena udeležbe</span>
                <span
                  className={`podrobnosti-cena${Number(storitev.cena) === 0 ? ' je-brezplacno' : ''}`}
                >
                  {formatirajCeno(storitev.cena)}
                </span>
              </div>

              <p className="podrobnosti-opis">{storitev.opis}</p>

              <div className="podrobnosti-akcije">
                <button
                  type="button"
                  className="gumb-primarni"
                  disabled={!storitev.razpolozljivost || rezervacijaVteku}
                  onClick={obRezervaciji}
                >
                  {rezervacijaVteku
                    ? 'Shranjevanje rezervacije...'
                    : storitev.razpolozljivost
                      ? `Rezerviraj mesto (${storitev.prostaMesta} prostih)`
                      : 'Vsa mesta so zasedena'}
                </button>
                <Link to="/kontakt" className="gumb-sekundarni">
                  Pošlji vprašanje
                </Link>
              </div>

              {sporociloRezervacije ? (
                <div
                  className={`podrobnosti-obvestilo obvestilo-${sporociloRezervacije.vrsta}`}
                  role={
                    sporociloRezervacije.vrsta === 'napaka' ? 'alert' : 'status'
                  }
                  aria-live="polite"
                >
                  {sporociloRezervacije.besedilo}
                </div>
              ) : null}
            </div>
          </div>

          <section className="podrobnosti-podatki-sekcija">
            <h2>Tehnični in organizacijski podatki</h2>
            <dl className="podrobnosti-mreza">
              <div className="podatek-okvir">
                <dt>ID storitve</dt>
                <dd>#{storitev.id}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Termin</dt>
                <dd>{storitev.termin}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Lokacija</dt>
                <dd>{storitev.lokacija}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Trajanje</dt>
                <dd>{storitev.trajanje}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Stopnja zahtevnosti</dt>
                <dd>{storitev.tezavnost}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Tip zrakoplova / opreme</dt>
                <dd>{storitev.tipZrakoplova}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Mentor / vodja</dt>
                <dd>{storitev.mentor}</dd>
              </div>
              <div className="podatek-okvir">
                <dt>Prosta mesta</dt>
                <dd>{storitev.prostaMesta}</dd>
              </div>
            </dl>
          </section>

          {Array.isArray(storitev.vkljuceno) && storitev.vkljuceno.length > 0 ? (
            <section className="podrobnosti-vkljuceno-sekcija">
              <h2>Kaj je vključeno v storitev?</h2>
              <ul className="podrobnosti-vkljuceno-seznam">
                {storitev.vkljuceno.map((postavka, indeks) => (
                  <li key={indeks}>{postavka}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="podrobnosti-nazaj-vrstica">
            <Link to="/storitve" className="gumb-sekundarni">
              &larr; Nazaj na vse storitve
            </Link>
          </div>
        </article>
      ) : null}
    </Layout>
  );
}
