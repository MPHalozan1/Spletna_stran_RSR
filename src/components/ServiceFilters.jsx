export function ServiceFilters({
  iskanje,
  onIskanjeChange,
  kategorije,
  izbranaKategorija,
  onKategorijaChange,
  cenovniRazred,
  onCenovniRazredChange,
  razpolozljivost,
  onRazpolozljivostChange,
  razvrscanje,
  onRazvrscanjeChange,
  steviloNajdenih,
  skupnoStevilo,
  imaAktivneFiltre,
  onPonastavi,
}) {
  return (
    <section className="filtri-plosca" aria-label="Iskanje, filtriranje in razvrščanje storitev">
      <div className="filtri-mreza">
        <div className="filter-polje filter-polje-siroko">
          <label htmlFor="filter-iskanje" className="filter-oznaka">
            Iskanje po nazivu
          </label>
          <div className="iskanje-ovoj">
            <input
              id="filter-iskanje"
              type="search"
              className="filter-vnos"
              placeholder="npr. F5J, delavnica, tandem..."
              value={iskanje}
              onChange={(e) => onIskanjeChange(e.target.value)}
            />
            {iskanje ? (
              <button
                type="button"
                className="iskanje-pocisti"
                aria-label="Počisti iskalni niz"
                onClick={() => onIskanjeChange('')}
              >
                &times;
              </button>
            ) : null}
          </div>
        </div>

        <div className="filter-polje">
          <label htmlFor="filter-kategorija" className="filter-oznaka">
            Kategorija
          </label>
          <select
            id="filter-kategorija"
            className="filter-izbira"
            value={izbranaKategorija}
            onChange={(e) => onKategorijaChange(e.target.value)}
          >
            <option value="Vse">Vse kategorije</option>
            {kategorije.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-polje">
          <label htmlFor="filter-cena" className="filter-oznaka">
            Cenovni razred
          </label>
          <select
            id="filter-cena"
            className="filter-izbira"
            value={cenovniRazred}
            onChange={(e) => onCenovniRazredChange(e.target.value)}
          >
            <option value="vse">Vse cene</option>
            <option value="brezplacno">Brezplačno (0 €)</option>
            <option value="do-30">Do 30 €</option>
            <option value="31-80">Od 31 € do 80 €</option>
            <option value="nad-80">Nad 80 €</option>
          </select>
        </div>

        <div className="filter-polje">
          <label htmlFor="filter-razpolozljivost" className="filter-oznaka">
            Razpoložljivost
          </label>
          <select
            id="filter-razpolozljivost"
            className="filter-izbira"
            value={razpolozljivost}
            onChange={(e) => onRazpolozljivostChange(e.target.value)}
          >
            <option value="vse">Vse storitve</option>
            <option value="na-voljo">Samo razpoložljive</option>
            <option value="zasedeno">Trenutno zasedene</option>
          </select>
        </div>

        <div className="filter-polje">
          <label htmlFor="filter-razvrscanje" className="filter-oznaka">
            Razvrsti po
          </label>
          <select
            id="filter-razvrscanje"
            className="filter-izbira"
            value={razvrscanje}
            onChange={(e) => onRazvrscanjeChange(e.target.value)}
          >
            <option value="privzeto">Privzeti vrstni red</option>
            <option value="naziv-asc">Naziv (A–Ž)</option>
            <option value="naziv-desc">Naziv (Ž–A)</option>
            <option value="cena-asc">Cena (od najnižje)</option>
            <option value="cena-desc">Cena (od najvišje)</option>
          </select>
        </div>
      </div>

      <div className="filtri-kategorije-vrstica" role="group" aria-label="Hitra izbira kategorije">
        {['Vse', ...kategorije].map((kat) => {
          const aktivna = izbranaKategorija === kat;
          return (
            <button
              key={kat}
              type="button"
              className={`filter-cip${aktivna ? ' aktiven' : ''}`}
              aria-pressed={aktivna}
              onClick={() => onKategorijaChange(kat)}
            >
              {kat === 'Vse' ? 'Vse kategorije' : kat}
            </button>
          );
        })}
      </div>

      <div className="filtri-spodnja-vrstica">
        <p className="filtri-stevec" aria-live="polite">
          Najdenih storitev: <strong>{steviloNajdenih}</strong> od{' '}
          <strong>{skupnoStevilo}</strong>
        </p>

        <button
          type="button"
          className="gumb-ponastavi-filtre"
          disabled={!imaAktivneFiltre}
          onClick={onPonastavi}
        >
          Ponastavi filtre
        </button>
      </div>
    </section>
  );
}
