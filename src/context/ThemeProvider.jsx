import { useCallback, useEffect, useState } from 'react';
import {
  KLJUC_TEME,
  ThemeContext,
  preberiShranjenoTemo,
  validirajTemo,
} from './themeContext.js';

function pridobiZacetnoTemo() {
  if (typeof document !== 'undefined') {
    const atribut = document.documentElement.getAttribute('data-theme');
    if (atribut === 'light' || atribut === 'dark') {
      return atribut;
    }
  }
  return preberiShranjenoTemo();
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(pridobiZacetnoTemo);

  const nastaviTemo = useCallback((novaTema) => {
    const veljavnaTema = validirajTemo(novaTema);
    document.documentElement.setAttribute('data-theme', veljavnaTema);

    try {
      window.localStorage.setItem(KLJUC_TEME, veljavnaTema);
    } catch {
      // Zasebni način ali omejen dostop do shrambe ne ustavi delovanja
    }

    setTema(veljavnaTema);

    window.dispatchEvent(
      new CustomEvent('tema-spremenjena', {
        detail: { tema: veljavnaTema },
      })
    );

    return veljavnaTema;
  }, []);

  const preklopiTemo = useCallback(() => {
    return nastaviTemo(tema === 'light' ? 'dark' : 'light');
  }, [tema, nastaviTemo]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);

    window.AkPtujTema = {
      pridobiTemo: () => {
        const atribut = document.documentElement.getAttribute('data-theme');
        if (atribut === 'light' || atribut === 'dark') {
          return atribut;
        }
        return preberiShranjenoTemo();
      },
      nastaviTemo,
    };

    return () => {
      if (window.AkPtujTema) {
        delete window.AkPtujTema;
      }
    };
  }, [tema, nastaviTemo]);

  return (
    <ThemeContext.Provider value={{ tema, nastaviTemo, preklopiTemo }}>
      {children}
    </ThemeContext.Provider>
  );
}
