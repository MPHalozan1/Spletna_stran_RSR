export function EmptyState({
  naslov = 'Ni najdenih rezultatov',
  sporocilo = 'Nobena storitev ne ustreza izbranim filtrom.',
  gumbBesedilo,
  onAkcija,
}) {
  return (
    <div className="stanje-okvir stanje-prazno" role="status" aria-live="polite">
      <span className="stanje-ikona" aria-hidden="true">
        &#128269;
      </span>
      <h3 className="stanje-naslov">{naslov}</h3>
      <p className="stanje-besedilo">{sporocilo}</p>
      {gumbBesedilo && typeof onAkcija === 'function' ? (
        <button type="button" className="gumb-sekundarni" onClick={onAkcija}>
          {gumbBesedilo}
        </button>
      ) : null}
    </div>
  );
}
