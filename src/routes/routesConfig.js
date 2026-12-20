export const ROUTES = {
  domov: {
    key: 'domov',
    path: '/',
    end: true,
    navLabel: 'Domov',
    badgeLabel: 'Domov',
    title: 'RC Modelarstvo Ptuj – Predstavitev',
    description:
      'Predstavitev Modelarske sekcije Aerokluba Ptuj. Gradnja in letenje z radijsko vodenimi (RC) letali na letališču Moškanjci.',
  },
  storitve: {
    key: 'storitve',
    path: '/storitve',
    end: false,
    navLabel: 'Ponudba storitev',
    badgeLabel: 'Ponudba storitev',
    title: 'RC Modelarstvo Ptuj – Ponudba storitev',
    description:
      'Preglejte ponudbo tečajev, delavnic, informativnih poletov, dogodkov in tekmovanj Modelarske sekcije Aerokluba Ptuj.',
  },
  dejavnost: {
    key: 'dejavnost',
    path: '/dejavnost',
    end: false,
    navLabel: 'Dejavnost',
    badgeLabel: 'Dejavnost',
    title: 'RC Modelarstvo Ptuj – Podrobnosti o dejavnosti',
    description:
      'Podrobna predstavitev dejavnosti RC modelarstva: kategorije letal, potek delavnic in varnostna pravila letenja.',
  },
  oKlubu: {
    key: 'oKlubu',
    path: '/o-klubu',
    end: false,
    navLabel: 'O klubu',
    badgeLabel: 'O klubu',
    title: 'RC Modelarstvo Ptuj – O klubu',
    description:
      'Zgodovina, klubska flota, delavnica in mentorji Modelarske sekcije Aerokluba Ptuj na letališču Moškanjci.',
  },
  informacije: {
    key: 'informacije',
    path: '/informacije',
    end: false,
    navLabel: 'Informacije',
    badgeLabel: 'Informacije in urnik',
    title: 'RC Modelarstvo Ptuj – Praktične informacije',
    description:
      'Urnik treningov in delavnic, cenik članarine ter lokacija modelarske steze na letališču Moškanjci pri Ptuju.',
  },
  simulator: {
    key: 'simulator',
    path: '/simulator',
    end: false,
    navLabel: 'Simulator',
    badgeLabel: 'Simulator',
    title: 'RC Modelarstvo Ptuj – Simulator jadralnega letenja',
    description:
      'Interaktivni simulator jadralnega letenja in vzleta z vitlom na letališču Moškanjci pri Ptuju.',
  },
  kontakt: {
    key: 'kontakt',
    path: '/kontakt',
    end: false,
    navLabel: 'Kontakt',
    badgeLabel: 'Kontakt in vpis',
    title: 'RC Modelarstvo Ptuj – Kontakt',
    description:
      'Kontaktni podatki in obrazec za vpis ali vprašanja glede RC modelarstva na Ptuju.',
  },
  podrobnostiStoritve: {
    key: 'podrobnostiStoritve',
    path: '/storitve/:id',
    badgeLabel: 'Podrobnosti storitve',
    title: 'RC Modelarstvo Ptuj – Podrobnosti storitve',
    description:
      'Podroben opis izbrane storitve ali aktivnosti Modelarske sekcije Aerokluba Ptuj.',
  },
  niNajdeno: {
    key: 'niNajdeno',
    path: '*',
    badgeLabel: 'Stran ni najdena (404)',
    title: '404 – Stran ni najdena | RC Modelarstvo Ptuj',
    description: 'Zahtevana stran ne obstaja v spletni aplikaciji.',
  },
};

export const NAV_ROUTES = [
  ROUTES.domov,
  ROUTES.storitve,
  ROUTES.dejavnost,
  ROUTES.oKlubu,
  ROUTES.informacije,
  ROUTES.simulator,
  ROUTES.kontakt,
];
