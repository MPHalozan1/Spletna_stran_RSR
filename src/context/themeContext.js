import { createContext, useContext } from 'react';

export const KLJUC_TEME = 'ak_ptuj_tema';

export function validirajTemo(vrednost) {
  return vrednost === 'light' ? 'light' : 'dark';
}

export function preberiShranjenoTemo() {
  try {
    const shranjena = window.localStorage.getItem(KLJUC_TEME);
    return validirajTemo(shranjena);
  } catch {
    return 'dark';
  }
}

export const ThemeContext = createContext({
  tema: 'dark',
  nastaviTemo: () => 'dark',
  preklopiTemo: () => 'dark',
});

export function useTheme() {
  return useContext(ThemeContext);
}
