import { useEffect, useRef } from 'react';
import '../styles/dejavnost.css';
import rcPlaneImg from '../assets/rc-plane.webp';
import { Layout } from '../components/Layout.jsx';
import { ROUTES } from '../context/routerContext.js';
import { initDejavnosti } from '../lib/dejavnostController.js';

const ALT_TEHNICNA_SKICA = ` [ Propeler in brezkrtačni motor ]
                                       |
                                     __|__
               Krilo (nagib) -------/  |  \\------- Krilo (nagib)
                ===================[ TRUP ]===================
                                       |
                                       |--- Trup (baterija LiPo + sprejemnik)
                                       |
                              ---------+--------- Višinsko krmilo
                                       |
                                  Smerno krmilo`;

export function ActivityPage() {
  const r = ROUTES.dejavnost;
  const vsebnikRef = useRef(null);

  useEffect(() => {
    return initDejavnosti(vsebnikRef.current);
  }, []);

  return (
    <Layout
      badgeLabel={r.badgeLabel}
      headingId="dejavnost-glavni-naslov"
      headingText="Podrobnosti o dejavnosti: Od načrta do poleta"
      subtitleId="dejavnost-podnaslov"
      subtitleText="Spoznajte tehnični in praktični del radijsko vodenega letalskega modelarstva."
      footerCtaTo="/informacije"
      footerCtaText="Nadaljuj na praktične informacije →"
    >
      <section id="delavnica">
        <h2 id="naslov-delavnica">1. Zimska gradnja in tehnične delavnice</h2>

        <div id="delavnica-slika-besedilo">
          <div id="delavnica-opisni-del">
            <p id="odstavek-delavnica">
              Ko vremenske razmere v jesenskih in zimskih mesecih ne dopuščajo
              rednega letenja na prostem, se naše delo preseli v klubsko
              delavnico. Tam člani gradimo nove modele iz balze in kompozitov,
              popravljamo poškodbe ter nastavljamo radijske postaje in
              krmilnike obratov (ESC).
            </p>
          </div>

          <figure id="delavnica-fotografija">
            <img
              id="slika-delavnica"
              src={rcPlaneImg}
              alt={ALT_TEHNICNA_SKICA}
            />
            <figcaption id="opis-slike-delavnica">
              Tehnični izris konstrukcije krila iz balze in namestitve
              pogonskega sklopa v delavnici.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="kategorije-modelov">
        <h2 id="naslov-kategorije">2. Kategorije RC letal v naši sekciji</h2>
        <p id="uvod-kategorije">
          Člani našega društva letijo z različnimi vrstami letalskih modelov
          glede na namen in pogon:
        </p>
        <ul id="seznam-kategorij">
          <li id="kategorija-trainer">
            <strong>Šolski visokokrilni modeli (Trainerji):</strong> Stabilna
            letala iz penastih materialov (EPO/EPP) ali lesa, namenjena učenju
            osnov vzletanja in pristajanja.
          </li>
          <li id="kategorija-f5j">
            <strong>Električni jadralni modeli (kategorija F5J):</strong> Lahki
            modeli z električnim motorjem za dvig na višino in dolgim jadranjem
            v termičnih stebrih.
          </li>
          <li id="kategorija-3d">
            <strong>Akrobatska letala (3D in F3A):</strong> Zmogljivi modeli z
            velikimi odkloni krmilnih površin za izvajanje zahtevnih manevrov.
          </li>
          <li id="kategorija-scale">
            <strong>Makete pravih letal (Scale):</strong> Natančne pomanjšane
            kopije zgodovinskih in sodobnih letal na električni ali bencinski
            pogon.
          </li>
        </ul>
      </section>

      <section id="sola-letenja">
        <h2 id="naslov-sola">3. Kako poteka učenje letenja za nove člane?</h2>
        <p id="uvod-sola">
          Vsak novinec gre skozi preizkušen petstopenjski program usposabljanja
          pod vodstvom mentorja:
        </p>
        <ol id="koraki-ucenja">
          <li id="korak-1">
            Spoznanje aerodinamike in delovanja krmilnih površin (višina, smer,
            nagib in plin).
          </li>
          <li id="korak-2">
            Vadba na računalniškem RC simulatorju za pridobitev osnovne
            orientacije, ko letalo leti proti pilotu.
          </li>
          <li id="korak-3">
            Tehnični pregled modela pred poletom (preverjanje težišča – CG,
            delovanja servomotorjev in napetosti LiPo baterije).
          </li>
          <li id="korak-4">
            Letenje z mentorjem prek povezanih oddajnikov (sistem
            učitelj–učenec), kjer mentor ob nevarnosti prevzame nadzor.
          </li>
          <li id="korak-5">
            Prvi samostojni vzlet, šolski krog in varen pristanek na stezi.
          </li>
        </ol>
      </section>

      <section id="zakonodaja">
        <h2 id="naslov-zakonodaja">
          4. Varnost in evropska pravila za brezpilotne zrakoplove
        </h2>
        <p id="uvod-zakonodaja">
          Vsi piloti RC modelov z maso nad 250 gramov morajo v skladu z evropsko
          uredbo opraviti spletno usposabljanje in označiti svoje modele z
          registrsko številko operatorja.
        </p>
        <details id="varnostna-harmonika">
          <summary id="varnostni-povzetek">
            <strong>
              Kliknite za prikaz osnovnih varnostnih pravil na stezi Moškanjci
            </strong>
          </summary>
          <ul id="seznam-varnostnih-pravil">
            <li id="pravilo-1">
              Najvišja dovoljena višina letenja v coni letališča je 120 metrov
              nad terenom.
            </li>
            <li id="pravilo-2">
              Prepovedano je letenje nad parkiriščem, hangarji in skupinami
              ljudi.
            </li>
            <li id="pravilo-3">
              Pred vklopom oddajnika in priklopom pogonske baterije mora pilot
              preveriti prostost vzletne steze.
            </li>
          </ul>
        </details>
        <p id="caa-povezava-odstavek">
          Več uradnih informacij o registraciji in pravilih letenja najdete na
          uradni spletni strani{' '}
          <a
            href="https://www.caa.si/brezpilotni-zrakoplovi.html"
            id="zunanja-povezava-caa"
            target="_blank"
            rel="noopener noreferrer"
          >
            Javne agencije za civilno letalstvo Republike Slovenije (CAA)
          </a>
          .
        </p>
      </section>

      <section id="aktualne-dejavnosti">
        <h2 id="naslov-aktualne-dejavnosti">
          5. Aktualni dogodki, delavnice in prosti termini
        </h2>
        <p id="uvod-aktualne-dejavnosti">
          Oglejte si prihajajoče delavnice, šolske termine in letalske dogodke
          Aerokluba Ptuj ter rezervirajte svoje mesto.
        </p>
        <div id="dejavnosti-vsebnik" ref={vsebnikRef} />
      </section>
    </Layout>
  );
}
