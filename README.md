# Modelarska sekcija Aerokluba Ptuj – React aplikacija

Interaktivna spletna aplikacija **Modelarske sekcije Aerokluba Ptuj**, nadgrajena v sodobno **React + Vite** aplikacijo z uporabo **React Router**, **Axios**, **React Hooks** (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`) ter lokalnega **REST API-ja** prek **JSON Server** (`db.json`).

---

## Glavne funkcionalnosti

- **Večstranska navigacija (React Router)**: preklapljanje med stranmi brez ponovnega nalaganja strani, preusmeritve starih `.html` povezav in lovljenje vseh nedefiniranih poti s stranjo **404**.
- **Lasten REST API (`db.json` + JSON Server)**: 18 storitev in aktivnosti v 5 kategorijah (`Šola letenja`, `Delavnice`, `Informativni poleti`, `Letalski dogodki`, `Tekmovanja`), vsaka z ID-jem, nazivom, opisom, kategorijo, ceno, sliko, razpoložljivostjo ter dodatnimi letalskimi podatki (`prostaMesta`, `trajanje`, `tezavnost`, `tipZrakoplova`, `termin`, `lokacija`, `mentor`, `vkljuceno`).
- **Asinhrono pridobivanje podatkov (Axios)**: vsi podatki o storitvah se pridobivajo prek HTTP zahtev (`async/await`, `try/catch/finally`, preklic z `AbortController`), z jasnim prikazom nalaganja, uspešnega prikaza, napak in praznih rezultatov. Podatki niso zapisani v React komponentah.
- **Iskanje, filtriranje in razvrščanje**: iskanje po nazivu, filtriranje po kategoriji, cenovnem razredu in razpoložljivosti ter razvrščanje po nazivu (A–Ž / Ž–A) in ceni (naraščajoče / padajoče). Vsi filtri delujejo v kombinaciji, ob prikazu števila najdenih rezultatov in možnosti ponastavitve filtrov.
- **Dinamična stran s podrobnostmi (`/storitve/:id`)**: pridobivanje ID-ja z `useParams`, namenski API klic `GET /storitve/:id`, prikaz vseh podatkov, rezervacija prostega mesta prek `PATCH /storitve/:id` ter ustrezna obravnava neobstoječe storitve (HTTP 404).
- **2D simulator jadralnega letenja**: vzlet z vitlom, termika, instrumentna plošča (HUD) in opcijski zvok variometra.
- **Temni in svetli način**: shranjen v `localStorage` pod ključem `ak_ptuj_tema`.

---

## Struktura poti (React Router)

| Pot | Stran | Opis |
| :--- | :--- | :--- |
| `/` | `HomePage` | Vstopna stran s pozdravom, uro v živo in hitrimi povezavami |
| `/storitve` | `ServicesPage` | Celoten katalog storitev z iskanjem, filtri in razvrščanjem |
| `/storitve/:id` | `ServiceDetailPage` | Dinamični prikaz podrobnosti izbrane storitve in rezervacija |
| `/dejavnost` | `ActivityPage` | Predstavitev delavnice, kategorij modelov, šole letenja in izbora aktualnih aktivnosti iz API-ja |
| `/o-klubu` | `AboutClubPage` | Zgodovina, klubska flota, oprema delavnice in mentorji |
| `/informacije` | `InfoPage` | Tedenski urnik, članarina, lokacija in kalkulator jadralnega doleta |
| `/simulator` | `SimulatorPage` | 2D simulator jadralnega letenja in vzleta z vitlom |
| `/kontakt` | `ContactPage` | Javni kontaktni podatki in validiran kontaktni obrazec |
| `*` | `NotFoundPage` | Stran **404** za vse nedefinirane poti |

---

## Struktura projekta

```text
Spletna_stran_RSR/
├── db.json                        # Podatkovna baza JSON Server (18 storitev, 5 kategorij)
├── index.html                     # Korenska HTML datoteka Vite
├── package.json                   # Odvisnosti in skripte (dev, api, dev:full, build, lint)
├── vite.config.js                 # Konfiguracija Vite
├── public/
│   ├── favicon.svg
│   └── images/                    # Lokalne fotografije in vektorske ilustracije storitev
└── src/
    ├── main.jsx                   # Vstopna točka (ThemeProvider + BrowserRouter)
    ├── App.jsx                    # Definicija poti (React Router Routes)
    ├── api/
    │   └── servicesApi.js         # Axios odjemalec in API klici (/storitve, /storitve/:id)
    ├── routes/
    │   └── routesConfig.js        # Metapodatki in navigacijske poti
    ├── components/
    │   ├── Layout.jsx             # Skupna postavitev, navigacija (NavLink), tema in noga
    │   ├── ScrollToTop.jsx        # Pomik na vrh ob spremembi poti
    │   ├── GreetingClock.jsx      # Dinamičen pozdrav in ura v živo
    │   ├── ServiceCard.jsx        # Ponovno uporabna kartica storitve
    │   ├── ServiceFilters.jsx     # Iskanje, filtri, razvrščanje in števec rezultatov
    │   ├── ServiceBadge.jsx       # Značke kategorije, razpoložljivosti in zahtevnosti
    │   ├── LoadingState.jsx       # Prikaz stanja nalaganja
    │   ├── ErrorState.jsx         # Prikaz napake z gumbom za ponovni poskus
    │   └── EmptyState.jsx         # Prikaz praznih rezultatov
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── ServicesPage.jsx
    │   ├── ServiceDetailPage.jsx
    │   ├── ActivityPage.jsx
    │   ├── AboutClubPage.jsx
    │   ├── InfoPage.jsx
    │   ├── ContactPage.jsx
    │   ├── SimulatorPage.jsx
    │   └── NotFoundPage.jsx
    ├── context/
    │   ├── themeContext.js
    │   └── ThemeProvider.jsx
    ├── lib/
    │   ├── informacijeController.js
    │   ├── kontaktController.js
    │   └── simulatorController.js
    └── styles/
        ├── style.css
        ├── storitve.css
        ├── index.css
        ├── dejavnost.css
        ├── informacije.css
        ├── kontakt.css
        └── simulator.css
```

---

## Lokalni zagon

### 1. Namestitev odvisnosti

```bash
npm install
```

### 2. Zagon API strežnika in React aplikacije hkrati

```bash
npm run dev:full
```

Ali v dveh ločenih terminalih:

```bash
# Terminal 1 – JSON Server REST API (http://localhost:3001/storitve)
npm run api

# Terminal 2 – Vite razvojni strežnik (http://localhost:5173)
npm run dev
```

### 3. Ostali ukazi

```bash
npm run lint     # Preverjanje kode z oxlint
npm run build    # Produkcijska gradnja v mapo dist/
npm run preview  # Predogled produkcijske gradnje
```

---

## Primeri API končnih točk

- `GET http://localhost:3001/storitve` – seznam vseh 18 storitev
- `GET http://localhost:3001/storitve/1` – podrobnosti posamezne storitve
- `GET http://localhost:3001/storitve/999` – vrne HTTP `404` za neobstoječo storitev
- `PATCH http://localhost:3001/storitve/1` – posodobitev števila prostih mest ob rezervaciji
