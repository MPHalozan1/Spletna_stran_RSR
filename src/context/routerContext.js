import { createContext, useContext } from 'react';

export const ROUTES = {
  domov: {
    key: 'domov',
    path: '/',
    aliases: ['/', '/index.html'],
    navLabel: 'Domov',
    badgeLabel: 'Domov',
    title: 'RC Modelarstvo Ptuj - Predstavitev',
    description:
      'Predstavitev Modelarske sekcije Aerokluba Ptuj. Gradnja in letenje z radijsko vodenimi (RC) letali na letališču Moškanjci.',
  },
  dejavnost: {
    key: 'dejavnost',
    path: '/dejavnost',
    aliases: ['/dejavnost', '/dejavnost.html'],
    navLabel: 'Podrobnosti o dejavnosti',
    badgeLabel: 'Podrobnosti o dejavnosti',
    title: 'RC Modelarstvo Ptuj – Podrobnosti o dejavnosti',
    description:
      'Podrobna predstavitev dejavnosti RC modelarstva: kategorije letal, potek delavnic in varnostna pravila letenja.',
  },
  informacije: {
    key: 'informacije',
    path: '/informacije',
    aliases: ['/informacije', '/informacije.html'],
    navLabel: 'Praktične informacije in urnik',
    badgeLabel: 'Informacije in urnik',
    title: 'RC Modelarstvo Ptuj – Praktične informacije',
    description:
      'Urnik treningov in delavnic, cenik članarine ter lokacija modelarske steze na letališču Moškanjci pri Ptuju.',
  },
  kontakt: {
    key: 'kontakt',
    path: '/kontakt',
    aliases: ['/kontakt', '/kontakt.html'],
    navLabel: 'Kontakt in vpis',
    badgeLabel: 'Kontakt in vpis',
    title: 'RC Modelarstvo Ptuj – Kontakt',
    description:
      'Kontaktni podatki in obrazec za vpis ali vprašanja glede RC modelarstva na Ptuju.',
  },
  simulator: {
    key: 'simulator',
    path: '/simulator',
    aliases: ['/simulator', '/simulator.html'],
    navLabel: 'Simulator',
    badgeLabel: 'Simulator',
    title: 'RC Modelarstvo Ptuj – Simulator jadralnega letenja',
    description:
      'Interaktivni simulator jadralnega letenja in vzleta z vitlom na letališču Moškanjci pri Ptuju.',
  },
};

export const ROUTE_LIST = [
  ROUTES.domov,
  ROUTES.dejavnost,
  ROUTES.informacije,
  ROUTES.kontakt,
  ROUTES.simulator,
];

export function resolveRoute(pathname) {
  const normalized =
    pathname && pathname.length > 1
      ? pathname.replace(/\/+$/, '')
      : pathname || '/';

  for (const route of ROUTE_LIST) {
    if (route.aliases.includes(normalized)) {
      return route;
    }
  }
  return ROUTES.domov;
}

export const RouterContext = createContext({
  route: ROUTES.domov,
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}
