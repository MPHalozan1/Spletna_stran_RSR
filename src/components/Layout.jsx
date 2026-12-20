import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/themeContext.js';
import { NAV_ROUTES } from '../routes/routesConfig.js';

export function Layout({
  badgeLabel,
  pageTitle,
  pageDescription,
  headingId,
  headingText,
  subtitleId,
  subtitleText,
  mainId = 'glavna-vsebina',
  footerCtaTo = '/kontakt',
  footerCtaText = 'Stopite v stik z nami',
  children,
}) {
  const { tema, nastaviTemo } = useTheme();
  const [meniOdprt, setMeniOdprt] = useState(false);
  const mainRef = useRef(null);
  const meniStikaloRef = useRef(null);

  useEffect(() => {
    if (pageTitle) {
      document.title = pageTitle;
    }
    if (pageDescription) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', pageDescription);
      }
    }
  }, [pageTitle, pageDescription]);

  useEffect(() => {
    if (!meniOdprt) {
      return undefined;
    }

    const handleKeyDown = (dogodek) => {
      if (dogodek.key === 'Escape') {
        setMeniOdprt(false);
        meniStikaloRef.current?.focus();
      }
    };

    const handleDocumentClick = (dogodek) => {
      if (
        dogodek.target instanceof Element &&
        !dogodek.target.closest('.pripeta-vrstica')
      ) {
        setMeniOdprt(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [meniOdprt]);

  return (
    <>
      <a
        className="preskoci-na-vsebino"
        href={`#${mainId}`}
        onClick={() => {
          mainRef.current?.focus({ preventScroll: false });
        }}
      >
        Preskoči na glavno vsebino
      </a>

      <nav className="pripeta-vrstica" aria-label="Glavna navigacija">
        <div className="vsebnik pripeta-notranjost">
          <span className="znacka-sekcije">
            {'\u2708'} Stran: <strong>{badgeLabel}</strong>
          </span>

          <div className="pripeta-kontrole">
            <input
              ref={meniStikaloRef}
              type="checkbox"
              id="meni-ddl-stikalo"
              className="skrit-checkbox"
              aria-label="Odpri navigacijski meni"
              checked={meniOdprt}
              onChange={(e) => setMeniOdprt(e.target.checked)}
            />
            <label htmlFor="meni-ddl-stikalo" className="meni-ddl-gumb">
              <span className="ddl-tekst">Meni</span>
              <span className="ddl-puscica" aria-hidden="true">
                {'\u25BE'}
              </span>
            </label>

            <div className="tema-preklopnik">
              <input
                type="checkbox"
                id="tema-stikalo"
                className="skrit-checkbox"
                aria-label="Preklopi med temnim in svetlim načinom"
                checked={tema === 'light'}
                onChange={(e) => nastaviTemo(e.target.checked ? 'light' : 'dark')}
              />
              <label
                htmlFor="tema-stikalo"
                className="tema-oznaka"
                title="Preklopi svetli / temni način"
              >
                <span className="tema-ikona" aria-hidden="true">
                  {'\u{1F319}'}
                </span>
                <span className="tema-ikona" aria-hidden="true">
                  {'\u2600\uFE0F'}
                </span>
                <span className="tema-kroglica" />
              </label>
            </div>
          </div>

          <ul className="nav-seznam">
            {NAV_ROUTES.map((r) => (
              <li key={r.key}>
                <NavLink
                  to={r.path}
                  end={Boolean(r.end)}
                  className={({ isActive }) => (isActive ? 'aktiven' : undefined)}
                  onClick={() => setMeniOdprt(false)}
                >
                  {r.navLabel}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <header className="glava-strani">
        <div className="vsebnik glava-vrstica">
          <div className="glava-naslovni-del">
            <h1 id={headingId}>
              {'\u2708'} {headingText}
            </h1>
            <p id={subtitleId} className="glava-podnaslov">
              <em>{subtitleText}</em>
            </p>
          </div>
        </div>
      </header>

      <main ref={mainRef} className="vsebnik" id={mainId} tabIndex={-1}>
        {children}
      </main>

      <footer className="noga-strani">
        <div className="vsebnik noga-notranjost">
          <nav className="noga-navigacija" aria-label="Spodnja navigacija">
            <ul className="noga-seznam">
              {NAV_ROUTES.map((r) => (
                <li key={r.key}>
                  <NavLink
                    to={r.path}
                    end={Boolean(r.end)}
                    className={({ isActive }) =>
                      isActive ? 'aktiven' : undefined
                    }
                  >
                    {r.navLabel}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className="noga-avtorske">
            <small>
              &copy; 2026 Modelarska sekcija Aerokluba Ptuj | Avtor: Miha
              Plajnšek | <Link to={footerCtaTo}>{footerCtaText}</Link>
            </small>
          </p>
        </div>
      </footer>
    </>
  );
}
