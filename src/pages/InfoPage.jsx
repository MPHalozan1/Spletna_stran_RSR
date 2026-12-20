import { useEffect, useRef } from 'react';
import '../styles/informacije.css';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../routes/routesConfig.js';
import { initKalkulator } from '../lib/informacijeController.js';

export function InfoPage() {
  const r = ROUTES.informacije;
  const kalkulatorRef = useRef(null);

  useEffect(() => {
    return initKalkulator(kalkulatorRef.current);
  }, []);

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="informacije-glavni-naslov"
      headingText="Praktične informacije za člane in obiskovalce"
      subtitleId="informacije-podnaslov"
      subtitleText="Vse o terminih srečanj, lokaciji modelarske steze in pogojih vključitve v sekcijo."
      footerCtaTo="/kontakt"
      footerCtaText="Prijavite se prek kontaktnega obrazca →"
    >
      <section id="urnik">
        <h2 id="naslov-urnik">1. Tedenski urnik dejavnosti in letenja</h2>
        <p id="opis-urnik">
          Dejavnosti prilagajamo letnemu času in vremenskim razmeram (ob močnem
          vetru nad 10 m/s ali dežju zunanji treningi odpadejo).
        </p>

        <div id="ovoj-tabele-urnik" className="tabela-ovoj">
          <table id="tabela-urnik">
            <caption id="naslov-tabele-urnik">
              <strong>
                Pregled rednih tedenskih terminov modelarske sekcije v sezoni
                2026/2027
              </strong>
            </caption>
            <thead id="glava-tabele-urnik">
              <tr>
                <th scope="col">Dan</th>
                <th scope="col">Ura</th>
                <th scope="col">Dejavnost</th>
                <th scope="col">Lokacija</th>
                <th scope="col">Ciljna skupina</th>
              </tr>
            </thead>
            <tbody id="telo-tabele-urnik">
              <tr id="vrstica-sreda">
                <td>
                  <strong className="poudarjen-dan">Sreda</strong>
                </td>
                <td>
                  <span className="ura-znacka">17:00–19:30</span>
                </td>
                <td>Modelarska delavnica in gradnja</td>
                <td>Klubska delavnica Moškanjci</td>
                <td>Začetniki in mladi člani</td>
              </tr>
              <tr id="vrstica-petek">
                <td>
                  <strong className="poudarjen-dan">Petek</strong>
                </td>
                <td>
                  <span className="ura-znacka">16:00–19:00</span>
                </td>
                <td>Šola letenja (učitelj–učenec)</td>
                <td>Modelarska steza Moškanjci</td>
                <td>Tečajniki s šolskimi modeli</td>
              </tr>
              <tr id="vrstica-sobota">
                <td>
                  <strong className="poudarjen-dan">Sobota</strong>
                </td>
                <td>
                  <span className="ura-znacka">09:00–18:00</span>
                </td>
                <td>Prosto letenje in trening F5J</td>
                <td>Modelarska steza Moškanjci</td>
                <td>Vsi registrirani člani</td>
              </tr>
              <tr id="vrstica-nedelja">
                <td>
                  <strong className="poudarjen-dan">Nedelja</strong>
                </td>
                <td>
                  <span className="ura-znacka">09:00–13:00</span>
                </td>
                <td>Družabno letenje in predstavitve</td>
                <td>Modelarska steza Moškanjci</td>
                <td>Člani in obiskovalci (ogled)</td>
              </tr>
            </tbody>
            <tfoot id="noga-tabele-urnik">
              <tr>
                <td colSpan={5}>
                  <em>
                    Opomba: V zimskem času (november–februar) potekajo ob
                    sobotah med 10:00 in 13:00 delavnice simulatorja letenja.
                  </em>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section id="clanarina">
        <h2 id="naslov-clanarina">2. Način vključitve in letna članarina</h2>
        <p id="opis-clanarina">
          V društvo se lahko vpišete kadarkoli med letom. Letna članarina krije
          vzdrževanje travnate steze, uporabo polnilne postaje 12V/24V na
          letališču in osnovni material v delavnici.
        </p>

        <div id="ovoj-tabele-clanarina" className="tabela-ovoj">
          <table id="tabela-clanarina">
            <caption id="naslov-tabele-clanarina">
              <strong>Cenik letne članarine za leto 2026</strong>
            </caption>
            <thead id="glava-tabele-clanarina">
              <tr>
                <th scope="col">Status člana</th>
                <th scope="col">Letna članarina</th>
                <th scope="col">Kaj vključuje članarina</th>
              </tr>
            </thead>
            <tbody id="telo-tabele-clanarina">
              <tr id="clanarina-osnovnosolci">
                <td>Osnovnošolci</td>
                <td>
                  <strong id="cena-osnovnosolci" className="poudarjena-cena">
                    20,00 EUR
                  </strong>
                </td>
                <td>Vodenje v delavnici, les balza za prvi model, šola letenja</td>
              </tr>
              <tr id="clanarina-dijaki">
                <td>Dijaki in študenti</td>
                <td>
                  <strong id="cena-dijaki" className="poudarjena-cena">
                    35,00 EUR
                  </strong>
                </td>
                <td>Uporaba delavnice, mentorstvo in neomejena uporaba steze</td>
              </tr>
              <tr id="clanarina-zaposleni">
                <td>Polnoletni zaposleni člani</td>
                <td>
                  <strong id="cena-zaposleni" className="poudarjena-cena">
                    60,00 EUR
                  </strong>
                </td>
                <td>
                  Neomejena uporaba modelarske steze in klubske infrastrukture
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="lokacija">
        <h2 id="naslov-lokacija">3. Lokacija in navodila za obiskovalce</h2>
        <fieldset id="okvir-lokacija">
          <legend id="legenda-lokacija">
            <strong>Kje nas najdete?</strong>
          </legend>
          <p id="opis-lokacija">
            Modelarska steza se nahaja na južnem robu Športnega letališča Ptuj
            (Moškanjci), ločeno od glavne vzletno-pristajalne steze za športna
            letala.
          </p>
          <address id="naslov-letalisce">
            <strong>Naslov letališča:</strong>
            <br />
            Aeroklub Ptuj – Modelarska sekcija
            <br />
            Moškanjci 18a
            <br />
            2272 Gorišnica, Slovenija
          </address>
          <aside id="varnostno-opozorilo-okvir">
            <p id="varnostno-opozorilo-tekst">
              <strong>Varnostno opozorilo:</strong> Obiskovalce prosimo, da ob
              prihodu na letališče vozila parkirajo na označenem parkirišču ob
              hangarju in nikoli ne prečkajo aktivne vzletno-pristajalne steze
              brez spremstva člana sekcije.
            </p>
          </aside>
        </fieldset>
      </section>

      <section id="kalkulator-doleta">
        <h2 id="naslov-kalkulator">4. Kalkulator jadralnega doleta</h2>
        <p id="uvod-kalkulator">
          Izračunajte teoretični in varni jadralni dolet ter ocenjeni čas leta v
          mirnem zraku glede na začetno višino in fineso zrakoplova.
        </p>
        <div id="kalkulator-vsebnik" ref={kalkulatorRef} />
      </section>
    </Layout>
  );
}
