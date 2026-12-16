# Design

## Context

De starter heeft een lege `src/App.vue`, `src/main.js` zonder globale CSS, een lege `src/components/`, `src/assets/boeken.svg` (hero-illustratie) en `src/assets/reviews.json` (12 reviews, 5 genres, 12 unieke boeken, datums 2026-11-02 t/m 2026-11-28). `index.html` heeft al `lang="nl"` en laadt DM Sans (400/500/700) via Google Fonts. `lucide-vue-next` is geïnstalleerd (vervangt `@lucide/vue`, volgens de rubric van de opdracht). Er is geen router en geen store-library, en er komen er geen bij (AGENTS.md: geen extra libraries zonder te vragen). AGENTS.md legt ook codeconventies op (zie "Codeconventies" hieronder). Zie proposal.md voor het waarom en de specs voor het gedrag.

## Goals / Non-Goals

**Goals:**
- Een kleine, leesbare componentboom met één bron van waarheid voor de reviews, zodat hero, intro, filters en lijst automatisch meebewegen met een nieuwe review.
- Thema zonder flits bij laden.
- Alle afgeleide waarden via `computed`.

**Non-Goals:**
- Geen backend of opslag van reviews (enkel in geheugen, bevestigd door de gebruiker).
- Geen sticky header, geen animaties buiten smooth scroll.
- Geen tests-framework (er is er geen in de starter; verificatie via lint, build en handmatige checks).

## Decisions

### Codeconventies (uit AGENTS.md)
- **`<script setup>` + Composition API** in elk component, in JavaScript.
- **Props altijd met object-syntax**: elke prop heeft een `type` en ofwel `required: true` ofwel een `default` (voor `Array`/`Object` een factory). Array-syntax (`defineProps(['x'])`) wordt niet gebruikt. Ook `defineModel` krijgt een `type` en `required`/`default`.
- **Functies als function expression**: `const addReview = function (payload) { ... }`, ook voor event handlers, helpers in `src/utils/` en functies in composables. Geen `function naam() {}`-declaraties. Arrow functions alleen inline als callback (bv. in `map`, `filter`, `sort`, `computed(() => ...)`).
- **Composables** staan in `src/composables/` en beginnen met `use`. In deze change: `useTheme`. Pure functies zonder reactieve state (formatteren van datum en gemiddelde) zijn geen composable en blijven in `src/utils/format.js`.
- **Geen `document.querySelector`/`getElementById`**: elementen worden aangesproken met template refs (`ref="nameInput"` + `const nameInput = ref(null)`; voor de radio's een ref-array via `ref` in `v-for`). Ankernavigatie gebeurt met gewone `href="#..."`-links, niet met JavaScript. Het thema wordt gezet op `document.documentElement`; dat is geen element-selectie in een component en blijft beperkt tot `useTheme` en het inline script in `index.html`.
- **BEM in scoped styles**: elk component heeft één block met de kebab-case naam van het component (`.review-card`), elementen als `.review-card__avatar` en modifiers als `.genre-filter__chip--active` of `.button--outline`. Geen element-selectoren voor opmaak binnen componenten (behalve resets in `base.css`). De enige globale klasse is de utility `.visually-hidden` in `base.css`.
- **Geen extra libraries**: validatie, datumformattering en thema zijn eigen code.

### Props per component
| Component | Props | Models / emits |
|---|---|---|
| `AnnouncementBanner` | geen | eigen state `isVisible` |
| `SiteHeader` | geen | eigen state `isMenuOpen` |
| `ThemeToggle` | geen | gebruikt `useTheme` |
| `HeroSection` | `reviewCount: { type: Number, required: true }`, `genreCount: { type: Number, required: true }`, `averageRating: { type: Number, required: true }` | — |
| `InfoSection` | geen | — |
| `InfoCard` | `title: { type: String, required: true }`, `text: { type: String, required: true }`, `anchorId: { type: String, default: null }` | slot `icon` |
| `ReviewForm` | `books: { type: Array, required: true }` | emit `submit` (`{ author, book, rating, review }`) |
| `ReviewList` | `reviews: { type: Array, required: true }`, `genres: { type: Array, required: true }` | `defineModel('genre', { type: String, required: true })`, `defineModel('sort', { type: String, required: true })` |
| `GenreFilter` | `genres: { type: Array, required: true }` | `defineModel({ type: String, required: true })` |
| `ReviewCard` | `review: { type: Object, required: true }` | — |
| `StarRating` | `rating: { type: Number, required: true }`, `max: { type: Number, default: 5 }` | — |
| `SiteFooter` | geen | — |

`InfoCard` krijgt `anchorId` in plaats van `id`, zodat het niet botst met het automatisch doorgegeven `id`-attribuut.

### Componentboom en state
`App.vue` bezit de state en compositie:
- `reviews = ref(reviewsData.map(r => ({ ...r })))`: een kopie, de import wordt nooit gemuteerd.
- `computed`: `totalReviews`, `genres` (uniek, volgorde van eerste voorkomen), `averageRating` (getal), `books` (uniek, alfabetisch met `localeCompare('nl')`), `genreByBook` (map boek → genre uit de data).
- `activeGenre` (`'all'` of een genre) en `sortOrder` (`'newest' | 'oldest' | 'rating'`) staan in App en gaan via `v-model:genre` en `v-model:sort` naar `ReviewList`, zodat App ze na een nieuwe review kan resetten naar "Alle"/"Nieuwste".
- `const addReview = function (payload) { ... }` voegt `{ id: max(id)+1, ...payload, genre: genreByBook[book], date: todayIso() }` vooraan toe met `unshift` op de kopie.

Componenten (één per bestand in `src/components/`, props zie tabel hierboven): `AnnouncementBanner`, `SiteHeader`, `ThemeToggle`, `HeroSection`, `InfoSection`, `InfoCard`, `ReviewForm`, `ReviewList` (bezit `visibleCount`), `GenreFilter`, `ReviewCard`, `StarRating`, `SiteFooter`.
Alternatief: een gedeelde composable/store voor reviews. Verworpen: props/emits volstaan voor één pagina en zijn wat AGENTS.md vraagt.

### Helpers
`src/utils/format.js` met pure functies, geschreven als function expressions (`export const formatAverage = function (value) { ... }`):
- `formatAverage(n)` → `n.toFixed(1).replace('.', ',')`; bij 0 reviews `"0,0"`.
- `formatShortDate('2026-11-28')` → `"28 nov"`. Datum wordt zelf geparst (split op `-`) en de maand komt uit een vaste lijst `jan feb mrt apr mei jun jul aug sep okt nov dec`. Alternatief `Intl.DateTimeFormat('nl', { month: 'short' })` verworpen: CLDR geeft in sommige omgevingen "nov." met punt, en `new Date('2026-11-28')` is UTC, wat in negatieve tijdzones een dag verschuift.
- `todayIso()` → lokale datum als `YYYY-MM-DD` (niet `toISOString()`, dat is UTC).

### Sorteren en pagineren
`ReviewList` berekent `filtered` → `sorted` (op een kopie met `toSorted`/`[...].sort`) → `visible = sorted.slice(0, visibleCount)`. Sorteersleutel nieuwste: datum desc, dan id desc (nieuw toegevoegd wint bij gelijke datum). Hoogste score: rating desc, dan dezelfde nieuwste-sleutel. Een `watch` op genre en sortering zet `visibleCount` terug op 6.

### Formulier en validatie
Eigen validatie, geen library. `ReviewForm` houdt `form` (reactive), `touched` per veld en een `computed` `errors` met de regels/teksten uit de spec. Een fout wordt getoond als `touched[veld] && errors[veld]`. `@blur` zet touched (voor de radiogroep: `focusout` op de fieldset als focus de groep verlaat). Handlers zijn function expressions (`const handleBlur = function (field) { ... }`, `const handleSubmit = function () { ... }`). Bij submit: alle velden touched; bij fouten `nextTick` en focus op het eerste foute veld via template refs (`nameInput`, `bookSelect`, `ratingInputs[0]` uit een ref-array, `reviewTextarea`), nooit via `querySelector`. Textarea krijgt `maxlength="200"`; de teller telt `form.review.length`. `novalidate` op het formulier zodat de eigen meldingen gebruikt worden. Foutmelding heeft id `<veld>-error`, veld krijgt `aria-describedby` en `aria-invalid`. Succesmelding in een altijd aanwezige `role="status"`-container zodat de aankondiging betrouwbaar werkt.

### Thema
- `src/assets/variables.css`: `:root` met lichte tokens en `:root[data-theme="dark"]` met donkere tokens. Naast de zeven gevraagde tokens ook afgeleide tokens (gedempte tekst, rand, tekst op primair, donkerblauw voor banner/footer, focuskleur, radius, schaduw), zodat componenten nooit losse waarden nodig hebben.
- Voorgestelde donkere waarden (te checken op contrast in tasks): achtergrond `#121729`, sectie `#1A2038`, kaart `#222A45`, tekst `#F3EDE1`, primair `#4FB3AD`, accent `#F0B457`, lichtteal `#1E3A3F`. Tekst op primaire knoppen wordt in dark mode donker (`#121729`) voor voldoende contrast.
- Klein inline script in `index.html` `<head>` zet `data-theme` vóór de eerste paint op basis van `localStorage['boekenhoek-theme']` of `matchMedia('(prefers-color-scheme: dark)')`. Alternatief: alleen in Vue zetten. Verworpen: geeft een flits van licht thema.
- `src/composables/useTheme.js` (`export const useTheme = function () { ... }`): geeft een `ref` `isDark` en een function expression `toggleTheme` terug. `toggleTheme` schrijft `data-theme` op `document.documentElement` en de keuze in `localStorage`. De composable luistert naar `matchMedia`-wijzigingen en past die alleen toe zolang er geen opgeslagen keuze is; de listener wordt opgeruimd in `onUnmounted`. `ThemeToggle` gebruikt de composable.

### Hamburgermenu
`SiteHeader` houdt `isMenuOpen` bij. Escape (`@keydown.esc` op de header) sluit het menu en zet de focus terug op de menuknop via de template ref `menuButton`. Een klik op een link in het menu sluit het via een handler; het scrollen zelf doet de `href`.
- `color-scheme: light dark` volgens thema zodat native form controls en scrollbalken meekleuren.

### Globale CSS
`src/assets/base.css` (geïmporteerd in `main.js` samen met `variables.css`) bevat enkel reset en basis: `box-sizing`, body-achtergrond/tekst/lettertype via tokens, `scroll-behavior: smooth` (uit bij `prefers-reduced-motion`), `.visually-hidden`, `:focus-visible`-stijl, `img { max-width: 100% }`. Al het overige zit in scoped styles per component met BEM-klassen (zie Codeconventies). Knopstijlen worden niet globaal gedeeld: elk component stijlt zijn eigen knoppen als BEM-element (bv. `.hero__button--primary`) met dezelfde tokens. Alternatief: een `BaseButton`-component. Verworpen voor nu: er zijn maar een paar knopvarianten en de spec vraagt er geen.

### Responsive
Mobile-first met twee breakpoints (CSS-variabelen werken niet in media queries, dus als vaste waarden gedocumenteerd): `48rem` (768px: hamburgermenu ↔ volledige nav, infokaarten naast elkaar, footer naast elkaar) en `64rem` (1024px: hero twee kolommen, formulier naast lijst, kaarten in twee kolommen). Container max 1200px met `padding-inline` van min. 1rem. Lange woorden (`overflow-wrap: anywhere`) in kaarten om overflow op 320px te voorkomen.

### Iconen
Uit `lucide-vue-next`: `BookOpen` (logo, Maandboek), `Calendar` (Leesavond), `Repeat` (Boekenruil), `X` (banner, menu dicht), `Menu`, `Sun`, `Moon`, `Star` (gevuld met `fill="currentColor"` voor gevulde sterren), `ChevronDown` (select). Alle decoratief met `aria-hidden="true"`.

## Risks / Trade-offs

- [Ontwerp en data spreken elkaar tegen (4,1 vs 3,9; datums en volgorde)] → Specs leggen vast dat de data leidend is; scenario's gebruiken de echte waarden.
- [Engelse teller "Showing 12 of 12 reviews" in het ontwerp] → Overgenomen als "Showing X of Y reviews", precies zoals in het ontwerp (rubric van de opdracht). Dit is de enige Engelse tekst op de verder Nederlandse site.
- [Ontwerp toont beoordeling 4 geselecteerd] → Geïnterpreteerd als voorbeeldstaat; het veld is verplicht en start leeg.
- [Lege staat is met de startdata niet bereikbaar, omdat genres uit de reviews zelf komen] → Toch gebouwd; handmatig testen door tijdelijk een lege lijst te geven.
- [Teksten voor fouten, succes, lege staat en aria-labels staan niet in het ontwerp] → Voorgesteld in de specs; makkelijk aan te passen.
- [Donkere kleuren zijn niet ontworpen] → Voorstel in variables.css; contrast checken bij implementatie en afstemmen met Figma.
- [Nieuwe reviews verdwijnen na herladen] → Bewuste keuze van de gebruiker.
