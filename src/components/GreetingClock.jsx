import { useEffect, useState } from 'react';

const DNEVI_V_TEDNU = [
  'Nedelja',
  'Ponedeljek',
  'Torek',
  'Sreda',
  'Četrtek',
  'Petek',
  'Sobota',
];

const MESECI = [
  'januar',
  'februar',
  'marec',
  'april',
  'maj',
  'junij',
  'julij',
  'avgust',
  'september',
  'oktober',
  'november',
  'december',
];

function dolociObdobjeDneva(ura) {
  if (ura < 12) {
    return {
      obdobje: 'jutro',
      pozdrav: 'Dobro jutro',
      razred: 'pozdrav-jutro',
    };
  }
  if (ura < 18) {
    return {
      obdobje: 'dan',
      pozdrav: 'Dober dan',
      razred: 'pozdrav-dan',
    };
  }
  return {
    obdobje: 'vecer',
    pozdrav: 'Dober večer',
    razred: 'pozdrav-vecer',
  };
}

function formatirajCas(datum) {
  const ure = String(datum.getHours()).padStart(2, '0');
  const minute = String(datum.getMinutes()).padStart(2, '0');
  const sekunde = String(datum.getSeconds()).padStart(2, '0');
  return `${ure}:${minute}:${sekunde}`;
}

function formatirajSlovenskiDatum(datum) {
  const danVTednu = DNEVI_V_TEDNU[datum.getDay()];
  const dan = datum.getDate();
  const mesec = MESECI[datum.getMonth()];
  const leto = datum.getFullYear();
  return `${danVTednu}, ${dan}. ${mesec} ${leto}`;
}

function IkonaObdobja({ obdobje }) {
  if (obdobje === 'jutro') {
    return (
      <svg
        className="pozdrav-ikona-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 4v4" />
        <path d="M5.6 9.6l1.8 1.8" />
        <path d="M18.4 9.6l-1.8 1.8" />
        <path d="M7 17a5 5 0 0 1 10 0" />
        <path d="M3 17h18" />
        <path d="M6 20.5h12" />
      </svg>
    );
  }
  if (obdobje === 'dan') {
    return (
      <svg
        className="pozdrav-ikona-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2.5v2.2" />
        <path d="M12 19.3v2.2" />
        <path d="M2.5 12h2.2" />
        <path d="M19.3 12h2.2" />
        <path d="M5.28 5.28l1.56 1.56" />
        <path d="M17.16 17.16l1.56 1.56" />
        <path d="M5.28 18.72l1.56-1.56" />
        <path d="M17.16 6.84l1.56-1.56" />
      </svg>
    );
  }
  return (
    <svg
      className="pozdrav-ikona-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.35 15.35A8.5 8.5 0 0 1 8.65 3.65a8.5 8.5 0 1 0 11.7 11.7z" />
      <path d="M18 4.5v2.5" />
      <path d="M16.75 5.75h2.5" />
    </svg>
  );
}

function ustvariStanjeUre(prejsnje) {
  const zdaj = new Date();
  const podatki = dolociObdobjeDneva(zdaj.getHours());
  let prehodRazred = prejsnje ? prejsnje.prehodRazred : '';

  if (prejsnje && podatki.obdobje !== prejsnje.obdobje) {
    prehodRazred =
      prejsnje.prehodRazred === 'pozdrav-prehod-a'
        ? 'pozdrav-prehod-b'
        : 'pozdrav-prehod-a';
  }

  return {
    obdobje: podatki.obdobje,
    pozdrav: podatki.pozdrav,
    razred: podatki.razred,
    casNiz: formatirajCas(zdaj),
    datumNiz: formatirajSlovenskiDatum(zdaj),
    utripPreklop: prejsnje ? !prejsnje.utripPreklop : true,
    prehodRazred,
  };
}

export function GreetingClock() {
  const [stanje, setStanje] = useState(() => ustvariStanjeUre(null));

  useEffect(() => {
    const id = window.setInterval(() => {
      setStanje((prejsnje) => ustvariStanjeUre(prejsnje));
    }, 1000);

    return () => {
      window.clearInterval(id);
    };
  }, []);

  const sklopRazredi = [stanje.razred, stanje.prehodRazred]
    .filter(Boolean)
    .join(' ');
  const uraRazred = stanje.utripPreklop ? 'pozdrav-ura tik-a' : 'pozdrav-ura tik-b';

  return (
    <section
      id="pozdrav-ura-sklop"
      className={sklopRazredi}
      aria-label="Pozdrav in trenutni čas"
    >
      <div className="pozdrav-kartica">
        <div className="pozdrav-levo">
          <div className="pozdrav-ikona-okvir" aria-hidden="true">
            <IkonaObdobja obdobje={stanje.obdobje} />
          </div>
          <div className="pozdrav-vsebina">
            <span className="pozdrav-nadnaslov">
              Trenutni čas na modelarskem letališču
            </span>
            <p id="pozdrav-ura-izpis" className="pozdrav-glavni-niz">
              <span className="pozdrav-besedilo">{stanje.pozdrav}</span>
              <span className="pozdrav-locilo"> - </span>
              <time
                className={uraRazred}
                dateTime={stanje.casNiz}
                aria-live="off"
              >
                {stanje.casNiz}
              </time>
            </p>
            <p id="pozdrav-datum" className="pozdrav-datum">
              {stanje.datumNiz}
            </p>
          </div>
        </div>
        <div className="pozdrav-desno">
          <span className="pozdrav-status-znacka">
            <span className="pozdrav-utrip-pika" aria-hidden="true" />
            <span>Letališče Moškanjci</span>
          </span>
        </div>
      </div>
    </section>
  );
}
