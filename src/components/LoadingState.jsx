export function LoadingState({ sporocilo = 'Nalaganje podatkov...' }) {
  return (
    <div className="stanje-okvir stanje-nalaganje" role="status" aria-live="polite">
      <div className="nalaganje-spinner" aria-hidden="true" />
      <p className="stanje-besedilo">{sporocilo}</p>
    </div>
  );
}
