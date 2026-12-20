export function ErrorState({
  naslov = 'Prišlo je do napake pri nalaganju podatkov',
  sporocilo = 'Povezave do lokalnega API strežnika ni bilo mogoče vzpostaviti.',
  namig = 'Preverite, ali teče JSON Server (ukaz: npm run api na vratih 3001), nato poskusite znova.',
  onPonovi,
}) {
  return (
    <div className="stanje-okvir stanje-napaka" role="alert">
      <span className="stanje-ikona" aria-hidden="true">
        &#9888;&#65039;
      </span>
      <h3 className="stanje-naslov">{naslov}</h3>
      <p className="stanje-besedilo">{sporocilo}</p>
      {namig ? <p className="stanje-namig">{namig}</p> : null}
      {typeof onPonovi === 'function' ? (
        <button type="button" className="gumb-primarni" onClick={onPonovi}>
          Poskusi znova
        </button>
      ) : null}
    </div>
  );
}
