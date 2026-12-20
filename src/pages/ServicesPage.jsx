import { useCallback, useEffect, useMemo, useState } from 'react';
import { jeNapakaPreklica, pridobiStoritve } from '../api/servicesApi.js';
import { EmptyState } from '../components/EmptyState.jsx';
import { ErrorState } from '../components/ErrorState.jsx';
import { Layout } from '../components/Layout.jsx';
import { LoadingState } from '../components/LoadingState.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import { ServiceFilters } from '../components/ServiceFilters.jsx';
import { ROUTES } from '../routes/routesConfig.js';

export function ServicesPage() {
  const r = ROUTES.storitve;

  const [storitve, setStoritve] = useState([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState('');
  const [ponovniPoskus, setPonovniPoskus] = useState(0);

  const [iskanje, setIskanje] = useState('');
  const [izbranaKategorija, setIzbranaKategorija] = useState('Vse');
  const [cenovniRazred, setCenovniRazred] = useState('vse');
  const [razpolozljivost, setRazpolozljivost] = useState('vse');
  const [razvrscanje, setRazvrscanje] = useState('privzeto');

  useEffect(() => {
    const controller = new AbortController();

    async function naloziStoritve() {
      setNalaganje(true);
      setNapaka('');
      try {
        const podatki = await pridobiStoritve(controller.signal);
        setStoritve(podatki);
      } catch (err) {
        if (jeNapakaPreklica(err)) {
          return;
        }
        setNapaka(
          err?.response?.status
            ? `Strežnik je vrnil napako (HTTP ${err.response.status}).`
            : 'Ni mogoče vzpostaviti povezave z lokalnim REST API strežnikom (http://localhost:3001).'
        );
      } finally {
        if (!controller.signal.aborted) {
          setNalaganje(false);
        }
      }
    }

    naloziStoritve();

    return () => {
      controller.abort();
    };
  }, [ponovniPoskus]);

  const kategorije = useMemo(() => {
    const mnozica = new Set();
    storitve.forEach((s) => {
      if (s.kategorija) {
        mnozica.add(s.kategorija);
      }
    });
    return Array.from(mnozica).sort((a, b) => a.localeCompare(b, 'sl'));
  }, [storitve]);

  const filtriraneStoritve = useMemo(() => {
    const iskalniNiz = iskanje.trim().toLowerCase();

    const rezultat = storitve.filter((s) => {
      if (
        iskalniNiz &&
        !String(s.naziv || '')
          .toLowerCase()
          .includes(iskalniNiz)
      ) {
        return false;
      }

      if (izbranaKategorija !== 'Vse' && s.kategorija !== izbranaKategorija) {
        return false;
      }

      const cena = Number(s.cena) || 0;
      if (cenovniRazred === 'brezplacno' && cena !== 0) {
        return false;
      }
      if (cenovniRazred === 'do-30' && (cena <= 0 || cena > 30)) {
        return false;
      }
      if (cenovniRazred === '31-80' && (cena <= 30 || cena > 80)) {
        return false;
      }
      if (cenovniRazred === 'nad-80' && cena <= 80) {
        return false;
      }

      if (razpolozljivost === 'na-voljo' && !s.razpolozljivost) {
        return false;
      }
      if (razpolozljivost === 'zasedeno' && Boolean(s.razpolozljivost)) {
        return false;
      }

      return true;
    });

    if (razvrscanje === 'naziv-asc') {
      return [...rezultat].sort((a, b) =>
        String(a.naziv || '').localeCompare(String(b.naziv || ''), 'sl')
      );
    }
    if (razvrscanje === 'naziv-desc') {
      return [...rezultat].sort((a, b) =>
        String(b.naziv || '').localeCompare(String(a.naziv || ''), 'sl')
      );
    }
    if (razvrscanje === 'cena-asc') {
      return [...rezultat].sort(
        (a, b) => (Number(a.cena) || 0) - (Number(b.cena) || 0)
      );
    }
    if (razvrscanje === 'cena-desc') {
      return [...rezultat].sort(
        (a, b) => (Number(b.cena) || 0) - (Number(a.cena) || 0)
      );
    }

    return rezultat;
  }, [
    storitve,
    iskanje,
    izbranaKategorija,
    cenovniRazred,
    razpolozljivost,
    razvrscanje,
  ]);

  const imaAktivneFiltre =
    iskanje.trim() !== '' ||
    izbranaKategorija !== 'Vse' ||
    cenovniRazred !== 'vse' ||
    razpolozljivost !== 'vse' ||
    razvrscanje !== 'privzeto';

  const ponastaviFiltre = useCallback(() => {
    setIskanje('');
    setIzbranaKategorija('Vse');
    setCenovniRazred('vse');
    setRazpolozljivost('vse');
    setRazvrscanje('privzeto');
  }, []);

  const ponoviNalaganje = useCallback(() => {
    setPonovniPoskus((n) => n + 1);
  }, []);

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="storitve-glavni-naslov"
      headingText="Ponudba storitev in aktivnosti"
      subtitleId="storitve-podnaslov"
      subtitleText="Poiščite tečaj letenja, modelarsko delavnico, informativni polet ali klubsko tekmovanje na letališču Moškanjci."
      footerCtaTo="/kontakt"
      footerCtaText="Imate vprašanje? Pišite nam →"
    >
      <section id="katalog-storitev" aria-labelledby="naslov-katalog">
        <div className="katalog-uvod">
          <h2 id="naslov-katalog">Katalog aktivnosti Modelarske sekcije</h2>
          <p>
            Vse storitve se pridobivajo v živo iz lokalnega REST API-ja (JSON
            Server). Uporabite iskanje, filtre in razvrščanje — vsi filtri
            delujejo tudi v poljubni kombinaciji.
          </p>
        </div>

        <ServiceFilters
          iskanje={iskanje}
          onIskanjeChange={setIskanje}
          kategorije={kategorije}
          izbranaKategorija={izbranaKategorija}
          onKategorijaChange={setIzbranaKategorija}
          cenovniRazred={cenovniRazred}
          onCenovniRazredChange={setCenovniRazred}
          razpolozljivost={razpolozljivost}
          onRazpolozljivostChange={setRazpolozljivost}
          razvrscanje={razvrscanje}
          onRazvrscanjeChange={setRazvrscanje}
          steviloNajdenih={filtriraneStoritve.length}
          skupnoStevilo={storitve.length}
          imaAktivneFiltre={imaAktivneFiltre}
          onPonastavi={ponastaviFiltre}
        />

        {nalaganje ? (
          <LoadingState sporocilo="Nalaganje storitev in aktivnosti iz API strežnika..." />
        ) : napaka ? (
          <ErrorState
            naslov="Napaka pri pridobivanju storitev"
            sporocilo={napaka}
            onPonovi={ponoviNalaganje}
          />
        ) : storitve.length === 0 ? (
          <EmptyState
            naslov="V bazi trenutno ni storitev"
            sporocilo="REST API ni vrnil nobene aktivnosti. Preverite vsebino datoteke db.json."
          />
        ) : filtriraneStoritve.length === 0 ? (
          <EmptyState
            naslov="Nobena storitev ne ustreza vašim filtrom"
            sporocilo="Poskusite spremeniti iskalni niz, kategorijo, cenovni razred ali filter razpoložljivosti."
            gumbBesedilo="Ponastavi vse filtre"
            onAkcija={ponastaviFiltre}
          />
        ) : (
          <div className="storitve-mreza" aria-live="polite">
            {filtriraneStoritve.map((storitev) => (
              <ServiceCard key={storitev.id} storitev={storitev} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
