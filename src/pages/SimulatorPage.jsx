import { useEffect, useRef } from 'react';
import '../styles/simulator.css';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../routes/routesConfig.js';
import { initSimulator } from '../lib/simulatorController.js';

export function SimulatorPage() {
  const r = ROUTES.simulator;
  const simRootRef = useRef(null);

  useEffect(() => {
    return initSimulator(simRootRef.current);
  }, []);

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      pageTitle={r.title}
      pageDescription={r.description}
      headingId="simulator-glavni-naslov"
      headingText="Simulator jadralnega letenja – Moškanjci"
      subtitleId="simulator-podnaslov"
      subtitleText="Preizkusite vzlet z vitlom, jadranje v toplih termičnih tokovih nad Halozami in Ptujem ter mehak pristanek na domači stezi."
      mainId="simulator-vsebina"
      footerCtaTo="/kontakt"
      footerCtaText="Stopite v stik z nami"
    >
      <div ref={simRootRef} style={{ display: 'contents' }}>
        <section id="nastavitve-simulatorja" aria-label="Nastavitve simulatorja">
          <div id="nastavitve-mreza">
            <div className="nastavitev-skupina">
              <label htmlFor="izbira-letala" className="nastavitev-oznaka">
                Zrakoplov
              </label>
              <select
                id="izbira-letala"
                className="nastavitev-izbira"
                defaultValue="solsko"
              >
                <option value="solsko">Šolsko jadralno letalo</option>
                <option value="tekmovalno">Tekmovalno jadralno letalo</option>
                <option value="rc">RC jadralni model</option>
              </select>
            </div>

            <div className="nastavitev-skupina">
              <span className="nastavitev-oznaka" id="oznaka-vreme">
                Vremenske razmere
              </span>
              <div
                className="vreme-gumbi"
                role="group"
                aria-labelledby="oznaka-vreme"
              >
                <button
                  type="button"
                  className="vreme-gumb"
                  data-vreme="mirno"
                  aria-pressed="false"
                >
                  Mirno
                </button>
                <button
                  type="button"
                  className="vreme-gumb aktiven"
                  data-vreme="termicno"
                  aria-pressed="true"
                >
                  Termično
                </button>
                <button
                  type="button"
                  className="vreme-gumb"
                  data-vreme="zahtevno"
                  aria-pressed="false"
                >
                  Zahtevno
                </button>
              </div>
            </div>

            <div className="nastavitev-akcije">
              <button
                type="button"
                id="gumb-zvok-vario"
                className="gumb-sekundarni gumb-kompakten"
                aria-pressed="false"
              >
                Zvok variometra: Izključen
              </button>
              <button
                type="button"
                id="gumb-hitri-restart"
                className="gumb-primarni gumb-kompakten"
              >
                Nov vzlet
              </button>
            </div>
          </div>

          <div id="trim-sklop">
            <div className="trim-glava">
              <span className="nastavitev-oznaka" id="oznaka-trim">
                Izbor hitrosti (trim)
              </span>
              <span
                id="trim-rezim-oznaka"
                className="status-znacka trim-znacka"
              >
                Najboljši dolet
              </span>
            </div>

            <div className="trim-kontrole">
              <div id="trim-gumbi" role="group" aria-labelledby="oznaka-trim">
                <button
                  type="button"
                  className="trim-gumb"
                  data-rezim="min_spust"
                  aria-pressed="false"
                  title="Najmanjše spuščanje za kroženje v termiki (tipka 1)"
                >
                  1 · Min. spuščanje (68 km/h)
                </button>
                <button
                  type="button"
                  className="trim-gumb aktiven"
                  data-rezim="najboljsi_dolet"
                  aria-pressed="true"
                  title="Največja finesa za najboljši dolet (tipka 2)"
                >
                  2 · Najboljši dolet (90 km/h)
                </button>
                <button
                  type="button"
                  className="trim-gumb"
                  data-rezim="hitri_prelet"
                  aria-pressed="false"
                  title="Povečana hitrost za hiter prelet spusta (tipka 3)"
                >
                  3 · Hitri prelet (128 km/h)
                </button>
              </div>

              <div
                className="trim-fino-skupina"
                role="group"
                aria-label="Fina nastavitev ciljne hitrosti"
              >
                <button
                  type="button"
                  id="trim-minus"
                  className="trim-fino-gumb"
                  title="Trim -2 km/h (tipka - ali [)"
                  aria-label="Trim -2 km/h"
                >
                  -
                </button>
                <span
                  id="trim-cilj-vrednost"
                  className="trim-fino-vrednost"
                  aria-live="polite"
                >
                  90 km/h
                </span>
                <button
                  type="button"
                  id="trim-plus"
                  className="trim-fino-gumb"
                  title="Trim +2 km/h (tipka + ali ])"
                  aria-label="Trim +2 km/h"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          id="kokpit-sekcija"
          aria-label="Letalski instrumenti in prikaz poleta"
        >
          <div id="kokpit-hud" role="region" aria-label="Instrumentna plošča">
            <div className="hud-celica hud-celica-visina">
              <span className="hud-naslov">Višina</span>
              <strong id="hud-visina" className="hud-vrednost">
                0 m
              </strong>
            </div>

            <div className="hud-celica hud-celica-hitrost">
              <div className="hud-vario-glava">
                <span className="hud-naslov">Hitrost</span>
                <span id="hud-cilj-hitrost" className="hud-cilj-oznaka">
                  Cilj: 90 km/h
                </span>
              </div>
              <strong id="hud-hitrost" className="hud-vrednost">
                0 km/h
              </strong>
              <div
                id="hitrost-trak"
                role="img"
                aria-label="Merilnik hitrosti z območjem prevleka, mejami režimov, ciljem trima in trenutno hitrostjo"
              >
                <div id="hitrost-prevlek-cona" />
                <div id="hitrost-polnilo" />
                <span
                  id="hitrost-oznaka-min"
                  className="hitrost-meja hitrost-meja-min"
                  title="Min. spuščanje"
                />
                <span
                  id="hitrost-oznaka-best"
                  className="hitrost-meja hitrost-meja-best"
                  title="Najboljši dolet"
                />
                <span
                  id="hitrost-oznaka-hitri"
                  className="hitrost-meja hitrost-meja-hitri"
                  title="Hitri prelet"
                />
                <span
                  id="hitrost-cilj-oznaka"
                  title="Ciljna hitrost trima"
                />
                <span id="hitrost-trenutna-oznaka" title="Trenutna hitrost" />
              </div>
              <div id="hud-polara" className="hud-polara">
                Polara: 0,0 m/s · L/D —
              </div>
            </div>

            <div className="hud-celica hud-celica-vario">
              <div className="hud-vario-glava">
                <span className="hud-naslov">Variometer</span>
                <strong id="hud-vario" className="hud-vrednost">
                  0,0 m/s
                </strong>
              </div>
              <div id="vario-trak" aria-hidden="true">
                <div className="vario-polovica vario-polovica-leva">
                  <div id="vario-spust" />
                </div>
                <div className="vario-sredina" />
                <div className="vario-polovica vario-polovica-desna">
                  <div id="vario-dvig" />
                </div>
              </div>
            </div>

            <div className="hud-celica">
              <div className="hud-vario-glava">
                <span className="hud-naslov">Napetost zajle</span>
                <strong id="hud-zajla" className="hud-vrednost">
                  0 %
                </strong>
              </div>
              <div id="zajla-trak" aria-hidden="true">
                <div id="zajla-merilnik" />
              </div>
            </div>

            <div className="hud-celica">
              <span className="hud-naslov">Zračna masa</span>
              <span
                id="hud-zracna-masa"
                className="status-znacka zracna-miren"
              >
                Miren zrak
              </span>
            </div>

            <div className="hud-celica hud-celica-stanje">
              <span className="hud-naslov">Stanje leta</span>
              <div className="hud-stanje-znacke">
                <span id="hud-faza" className="status-znacka faza-znacka">
                  Na stezi
                </span>
                <span id="hud-zavore" className="status-znacka zavore-znacka">
                  Zračne zavore: Zaprte
                </span>
              </div>
            </div>
          </div>

          <div id="platno-ovoj">
            <canvas
              id="simulator-platno"
              aria-label="Interaktivni simulator jadralnega letenja na letališču Moškanjci"
            />

            <div
              id="opozorilo-prevlek"
              className="skrito"
              role="alert"
              aria-live="assertive"
            >
              POZOR: PREVLEČEN LET!
            </div>

            <div
              id="pasica-nasvet"
              className="skrito"
              role="status"
              aria-live="polite"
            />

            <div
              id="povzetek-pristanka"
              className="skrito"
              role="dialog"
              aria-labelledby="pristanek-naslov"
            >
              <div id="povzetek-kartica">
                <span className="povzetek-nadnaslov">
                  Zaključek poleta · Letališče Moškanjci
                </span>
                <h3 id="pristanek-naslov">Pristanek zaključen</h3>
                <p id="pristanek-ocena">Varen pristanek</p>

                <div id="povzetek-metrike">
                  <div className="metrika-element">
                    <span className="metrika-oznaka">Največja višina</span>
                    <strong id="rezultat-visina" className="metrika-stevilo">
                      0 m
                    </strong>
                  </div>
                  <div className="metrika-element">
                    <span className="metrika-oznaka">Čas leta</span>
                    <strong id="rezultat-cas" className="metrika-stevilo">
                      00:00
                    </strong>
                  </div>
                  <div className="metrika-element">
                    <span className="metrika-oznaka">Preletena razdalja</span>
                    <strong id="rezultat-razdalja" className="metrika-stevilo">
                      0,00 km
                    </strong>
                  </div>
                  <div className="metrika-element">
                    <span className="metrika-oznaka">Ujeti topli tokovi</span>
                    <strong id="rezultat-termike" className="metrika-stevilo">
                      0
                    </strong>
                  </div>
                </div>

                <p id="rezultat-podrobnosti" />

                <button
                  type="button"
                  id="gumb-overlay-restart"
                  className="gumb-primarni"
                >
                  Nov vzlet
                </button>
              </div>
            </div>
          </div>

          <div
            id="nadzorna-plosca"
            role="group"
            aria-label="Gumbi za upravljanje letala"
          >
            <button
              type="button"
              id="ctrl-vitel"
              className="ctrl-gumb ctrl-vitel"
            >
              Vzlet z vitlom (Preslednica)
            </button>
            <button type="button" id="ctrl-gor" className="ctrl-gumb">
              Nos gor (W / ↑)
            </button>
            <button type="button" id="ctrl-dol" className="ctrl-gumb">
              Nos dol (S / ↓)
            </button>
            <button type="button" id="ctrl-odpni" className="ctrl-gumb">
              Odpni zajlo (R)
            </button>
            <button
              type="button"
              id="ctrl-zavore"
              className="ctrl-gumb ctrl-preklop"
              aria-pressed="false"
            >
              Zračne zavore (B)
            </button>
            <button
              type="button"
              id="ctrl-restart"
              className="ctrl-gumb ctrl-restart"
            >
              Nov vzlet
            </button>
          </div>
        </section>

        <section id="legenda-simulatorja" aria-labelledby="naslov-legenda">
          <h2 id="naslov-legenda">Navodila in legenda letalskih pojavov</h2>
          <div id="legenda-mreza">
            <article className="legenda-kartica">
              <h3>Upravljanje in tipke</h3>
              <p>
                Za zagon vleke držite <strong>Preslednico</strong> ali gumb{' '}
                <em>Vzlet z vitlom</em>. Nagib letala upravljate z{' '}
                <strong>W / ↑</strong> (nos gor) in <strong>S / ↓</strong> (nos
                dol). Zajlo odpnete s tipko <strong>R</strong>, zračne zavore
                preklopite s tipko <strong>B</strong>, hitrost trima pa
                nastavljate s <strong>1 / 2 / 3</strong> ter{' '}
                <strong>- / +</strong> (ali <strong>[ / ]</strong>).
              </p>
            </article>

            <article className="legenda-kartica">
              <h3>Vzlet z vitlom</h3>
              <p>
                Jeklena zajla povezuje letalo in vlečni vitel na koncu steze.
                Med vzpenjanjem uravnavajte nagib in hitrost: prestrmo dviganje
                poviša napetost nad 85 %, pri 100 % pa se sproži varnostni
                odklop. Ob odklopu zajla s svetlo oranžnim zavornim padalcem
                varno pade na travnik.
              </p>
            </article>

            <article className="legenda-kartica legenda-toplo">
              <h3>Topli tokovi (termika)</h3>
              <p>
                Zlato-oranžni dvigajoči se zračni stebri pod belimi kumulusnimi
                oblaki. Ob vletu se variometer obrne v pozitivno smer (
                <strong>m/s ↑</strong>), zračna masa se obarva v{' '}
                <strong>Topli tok ↑</strong>, jadralno letalo pa brez motorja
                pridobiva višino.
              </p>
            </article>

            <article className="legenda-kartica legenda-hladno">
              <h3>Hladni tokovi (spustni tokovi)</h3>
              <p>
                Hladnejši modrikasti zračni tokovi pod senčnimi oblaki vlečejo
                letalo navzdol (<strong>Hladni tok ↓</strong>). Takrat izberite
                režim <strong>Hitri prelet (3)</strong> ali rahlo potisnite nos
                navzdol (<strong>S / ↓</strong>), da območje spuščanja čim
                hitreje preletite.
              </p>
            </article>

            <article className="legenda-kartica legenda-trim">
              <h3>Izbor hitrosti (trim) in izmenjava energije</h3>
              <p>
                Jadralno letalo brez motorja nenehno izmenjuje višino in hitrost:
                potisk nosu navzdol (<strong>S / ↓</strong>) pretvori višino v
                pospešek, dvig nosu (<strong>W / ↑</strong>) pa hitrost pretvori
                v pridobitev višine do meje prevleka. Ko palico spustite,
                vzdolžni trim samodejno uravna letalo na izbrano ciljno hitrost:
              </p>
              <ul className="legenda-seznam-trim">
                <li>
                  <strong>1 · Min. spuščanje:</strong> Najmanjše lastno
                  spuščanje za čim večji izkoristek toplih termičnih tokov.
                </li>
                <li>
                  <strong>2 · Najboljši dolet:</strong> Hitrost največje finese (
                  <strong>L/D</strong>) za najdaljši prelet v mirnem zraku.
                </li>
                <li>
                  <strong>3 · Hitri prelet:</strong> Višja potovalna hitrost za
                  hiter prehod skozi hladne spustne tokove.
                </li>
                <li>
                  <strong>Ročni trim (- / +):</strong> Fino prilagajanje ciljne
                  hitrosti po <strong>2 km/h</strong> z živim prikazom polare in
                  finese.
                </li>
              </ul>
            </article>
          </div>
        </section>
      </div>
    </Layout>
  );
}
