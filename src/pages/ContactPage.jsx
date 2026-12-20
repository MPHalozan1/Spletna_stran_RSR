import { useEffect, useRef } from 'react';
import '../styles/kontakt.css';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../routes/routesConfig.js';
import { initKontaktniObrazec } from '../lib/kontaktController.js';

export function ContactPage() {
  const r = ROUTES.kontakt;
  const obrazecRef = useRef(null);
  const povratnaRef = useRef(null);

  useEffect(() => {
    return initKontaktniObrazec(obrazecRef.current, povratnaRef.current);
  }, []);

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="kontakt-glavni-naslov"
      headingText="Kontakt in prijava na preizkusni polet"
      subtitleId="kontakt-podnaslov"
      subtitleText="Stopite v stik z vodjo modelarske sekcije ali nam pošljite povpraševanje prek spodnjega obrazca."
      mainId="kontakt-glavna-mreza"
      footerCtaTo="/"
      footerCtaText="← Nazaj na domačo stran"
    >
      <section id="kontaktni-podatki">
        <h2 id="naslov-kontaktni-podatki">
          1. Javni kontaktni podatki organizatorja
        </h2>
        <fieldset id="okvir-uradni-podatki">
          <legend id="legenda-uradni-podatki">
            <strong>Uradni podatki društva</strong>
          </legend>
          <address id="naslov-organizatorja">
            <ul id="seznam-kontaktov">
              <li id="kontakt-vrstica-org">
                <strong>Organizacija:</strong> Aeroklub Ptuj – Modelarska
                sekcija
              </li>
              <li id="kontakt-vrstica-lok">
                <strong>Lokacija srečanj:</strong> Letališče Moškanjci
                (Moškanjci 18a, 2272 Gorišnica)
              </li>
              <li id="kontakt-vrstica-mail">
                <strong>E-pošta sekcije:</strong>{' '}
                <a
                  href="mailto:modelarji@letalisce-ptuj.si"
                  id="povezava-mailto"
                >
                  modelarji@letalisce-ptuj.si
                </a>
              </li>
              <li id="kontakt-vrstica-tel">
                <strong>Telefon tajništva:</strong>{' '}
                <a href="tel:+38627493650" id="povezava-tel">
                  +386 (0)2 749 36 50
                </a>{' '}
                (dosegljivi ob sobotah dopoldne)
              </li>
            </ul>
          </address>
        </fieldset>
      </section>

      <section id="obrazec-stik">
        <h2 id="naslov-obrazec">2. Kontaktni obrazec</h2>
        <p id="navodilo-zvezdica">
          Polja, označena z zvezdico (<strong>*</strong>), so obvezna za oddajo
          obrazca.
        </p>
        <div
          id="obrazec-povratna"
          ref={povratnaRef}
          className="obrazec-povratna"
          aria-live="polite"
          hidden
        />

        <form
          id="glavni-kontaktni-obrazec"
          ref={obrazecRef}
          action="#"
          method="post"
        >
          <fieldset id="sklop-osebni-podatki">
            <legend id="legenda-osebni-podatki">
              <strong>Osebni podatki pošiljatelja</strong>
            </legend>
            <table id="tabela-osebni-podatki">
              <tbody>
                <tr id="vrstica-ime">
                  <td id="celica-labela-ime">
                    <label htmlFor="ime-priimek">
                      <strong>Ime in priimek: *</strong>
                    </label>
                  </td>
                  <td id="celica-vnos-ime">
                    <input
                      type="text"
                      id="ime-priimek"
                      name="ime_priimek"
                      size={35}
                      required
                      minLength={3}
                      maxLength={60}
                      autoComplete="name"
                      placeholder="npr. Janez Novak"
                    />
                  </td>
                </tr>
                <tr id="vrstica-eposta">
                  <td id="celica-labela-eposta">
                    <label htmlFor="eposta">
                      <strong>E-poštni naslov: *</strong>
                    </label>
                  </td>
                  <td id="celica-vnos-eposta">
                    <input
                      type="email"
                      id="eposta"
                      name="eposta"
                      size={35}
                      required
                      autoComplete="email"
                      placeholder="ime.priimek@primer.si"
                    />
                  </td>
                </tr>
                <tr id="vrstica-telefon">
                  <td id="celica-labela-telefon">
                    <label htmlFor="telefon">
                      <strong>Telefonska številka:</strong>
                    </label>
                  </td>
                  <td id="celica-vnos-telefon">
                    <input
                      type="tel"
                      id="telefon"
                      name="telefon"
                      size={35}
                      pattern="[0-9+\s\-]{8,15}"
                      autoComplete="tel"
                      placeholder="041 123 456 (neobvezno)"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </fieldset>

          <fieldset id="sklop-podrobnosti-povprasevanja">
            <legend id="legenda-podrobnosti">
              <strong>Podrobnosti vašega povpraševanja</strong>
            </legend>

            <p id="odstavek-razlog">
              <label htmlFor="razlog-stika" id="labela-razlog">
                <strong>Razlog za stik: *</strong>
              </label>
              <select
                id="razlog-stika"
                name="razlog_stika"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  -- Izberite razlog za stik --
                </option>
                <option value="vpis_v_sekcijo">Vpis v modelarsko sekcijo</option>
                <option value="preizkusni_polet">
                  Prijava na preizkusni polet z mentorjem
                </option>
                <option value="tehnicna_pomoc">
                  Tehnično vprašanje glede gradnje RC letala
                </option>
                <option value="obisk_dogodka">
                  Najava skupinskega ogleda na letališču
                </option>
                <option value="drugo">Drugo</option>
              </select>
            </p>

            <div id="odstavek-izkusnje">
              <p id="naslov-izkusnje">
                <strong>Vaše dosedanje izkušnje z RC letali:</strong>
              </p>
              <label htmlFor="izkusnje-brez" className="izbira-vrstica">
                <input
                  type="radio"
                  id="izkusnje-brez"
                  name="izkusnje"
                  value="zacetnik"
                  defaultChecked
                />
                <span>Popoln začetnik (brez izkušenj)</span>
              </label>

              <label htmlFor="izkusnje-srednje" className="izbira-vrstica">
                <input
                  type="radio"
                  id="izkusnje-srednje"
                  name="izkusnje"
                  value="osnovno"
                />
                <span>Letim na simulatorju ali z manjšimi modeli</span>
              </label>

              <label htmlFor="izkusnje-izkusen" className="izbira-vrstica">
                <input
                  type="radio"
                  id="izkusnje-izkusen"
                  name="izkusnje"
                  value="izkusen"
                />
                <span>Samostojen pilot z lastnim modelom</span>
              </label>
            </div>

            <p id="odstavek-sporocilo">
              <label htmlFor="sporocilo" id="labela-sporocilo">
                <strong>Vaše sporočilo ali vprašanje: *</strong>
              </label>
              <textarea
                id="sporocilo"
                name="sporocilo"
                rows={6}
                cols={60}
                required
                minLength={15}
                maxLength={1000}
                placeholder="Napišite vaše vprašanje, želeni termin obiska ali tip modela, ki vas zanima..."
              />
            </p>

            <p id="odstavek-soglasje">
              <label htmlFor="soglasje" className="izbira-vrstica">
                <input
                  type="checkbox"
                  id="soglasje"
                  name="soglasje_kontakt"
                  value="da"
                  required
                />
                <span>
                  Soglašam z uporabo vpisanih podatkov izključno za namen
                  odgovora na moje sporočilo. *
                </span>
              </label>
            </p>
          </fieldset>

          <p id="sklop-gumbov-obrazca">
            <button type="submit" id="gumb-oddaj" className="gumb-primarni">
              <strong>Pošlji sporočilo</strong>
            </button>
            <button type="reset" id="gumb-pocisti" className="gumb-sekundarni">
              Počisti vnosna polja
            </button>
          </p>
        </form>
      </section>
    </Layout>
  );
}
