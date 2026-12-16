# Design

## Context

De starter heeft een lege `src/App.vue`, `src/main.js` zonder globale CSS, een lege `src/components/`, `src/assets/boeken.svg` (hero-illustratie) en `src/assets/reviews.json` (12 reviews, 5 genres, 12 unieke boeken, datums 2026-11-02 t/m 2026-11-28). `index.html` heeft al `lang="nl"` en laadt DM Sans via Google Fonts (nu 400/500/600/700; 600 is toegevoegd voor knoppen, labels en genrelabels). `lucide-vue-next` is geïnstalleerd (vervangt `@lucide/vue`, volgens de rubric van de opdracht). Er is geen router en geen store-library, en er komen er geen bij (AGENTS.md: geen extra libraries zonder te vragen). AGENTS.md legt ook codeconventies op (zie "Codeconventies" hieronder). Zie proposal.md voor het waarom en de specs voor het gedrag.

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
| `BooksIllustration` | geen | — |

`InfoCard` krijgt `anchorId` in plaats van `id`, zodat het niet botst met het automatisch doorgegeven `id`-attribuut.

### Componentboom en state
`App.vue` bezit de state en compositie:
- `reviews = ref(reviewsData.map(r => ({ ...r })))`: een kopie, de import wordt nooit gemuteerd.
- `computed`: `totalReviews`, `genres` (uniek, volgorde van eerste voorkomen), `averageRating` (getal), `books` (uniek, alfabetisch met `localeCompare('nl')`), `genreByBook` (map boek → genre uit de data).
- `activeGenre` (`'all'` of een genre) en `sortOrder` (`'newest' | 'oldest' | 'rating'`) staan in App en gaan via `v-model:genre` en `v-model:sort` naar `ReviewList`, zodat App ze na een nieuwe review kan resetten naar "Alle"/"Nieuwste".
- `const addReview = function (payload) { ... }` voegt `{ id: max(id)+1, ...payload, genre: genreByBook[book], date: todayIso() }` vooraan toe met `unshift` op de kopie.

Componenten (één per bestand in `src/components/`, props zie tabel hierboven): `AnnouncementBanner`, `SiteHeader`, `ThemeToggle`, `HeroSection`, `InfoSection`, `InfoCard`, `ReviewForm`, `ReviewList` (bezit `visibleCount`), `GenreFilter`, `ReviewCard`, `StarRating`, `SiteFooter`, `BooksIllustration` (inline hero-illustratie).
Alternatief: een gedeelde composable/store voor reviews. Verworpen: props/emits volstaan voor één pagina en zijn wat AGENTS.md vraagt.

### Helpers
`src/utils/format.js` met pure functies, geschreven als function expressions (`export const formatAverage = function (value) { ... }`):
- `formatAverage(n)` → `n.toFixed(1).replace('.', ',')`; bij 0 reviews `"0,0"`.
- `formatShortDate('2026-11-28')` → `"28 nov"`. Datum wordt zelf geparst (split op `-`) en de maand komt uit een vaste lijst `jan feb mrt apr mei jun jul aug sep okt nov dec`. Alternatief `Intl.DateTimeFormat('nl', { month: 'short' })` verworpen: CLDR geeft in sommige omgevingen "nov." met punt, en `new Date('2026-11-28')` is UTC, wat in negatieve tijdzones een dag verschuift.
- `todayIso()` → lokale datum als `YYYY-MM-DD` (niet `toISOString()`, dat is UTC).

### Sorteren en pagineren
`ReviewList` berekent `filtered` → `sorted` (op een kopie met `toSorted`/`[...].sort`) → `visible = sorted.slice(0, visibleCount)`. Sorteersleutel nieuwste: datum desc, dan id desc (nieuw toegevoegd wint bij gelijke datum). Hoogste score: rating desc, dan dezelfde nieuwste-sleutel. Een `watch` op genre en sortering zet `visibleCount` terug op 6.

### Formulier en validatie
Eigen validatie, geen library. `ReviewForm` houdt `form` (reactive), `touched` per veld en een `computed` `errors` met de regels/teksten uit de spec. Het boek is pas geldig als `props.books.includes(form.book)`, zodat ook een waarde buiten de lijst (bv. via DevTools) "Kies een boek." geeft. Een fout wordt getoond als `touched[veld] && errors[veld]`. `@blur` zet touched (voor de radiogroep: `focusout` op de fieldset als focus de groep verlaat). Handlers zijn function expressions (`const handleBlur = function (field) { ... }`, `const handleSubmit = function () { ... }`). Bij submit: alle velden touched; bij fouten `nextTick` en focus op het eerste foute veld via template refs (`nameInput`, `bookSelect`, `ratingInputs[0]` uit een ref-array, `reviewTextarea`), nooit via `querySelector`. Textarea krijgt `maxlength="200"`; de teller telt `form.review.length`. `novalidate` op het formulier zodat de eigen meldingen gebruikt worden. Foutmelding heeft id `<veld>-error`, veld krijgt `aria-describedby` en `aria-invalid`. Succesmelding in een altijd aanwezige `role="status"`-container zodat de aankondiging betrouwbaar werkt. Een fout veld krijgt een rand in `--color-error` en achtergrond `--color-error-bg`. De beoordeling wordt getoond als vijf ronde radiobolletjes met het cijfer ernaast (bolletje 22px op desktop, 28px op mobiel; 1px rand in `--color-border`; 6px tussen bolletje en cijfer, 18px tussen de opties, op één rij). Onder elk label zit een echte radio (visueel verborgen met `.visually-hidden`), zodat fieldset, pijltjestoetsen en focus via de ref-array blijven werken; de focus-visible rand staat op het bolletje. Het gekozen bolletje is gevuld met `--color-primary`. In de fout-staat krijgen de bolletjes een rand in `--color-error`.

### Thema
- `src/assets/variables.css`: `:root` met lichte tokens en `:root[data-theme="dark"]` met donkere tokens. Alle waarden komen uit het Figma-ontwerp en staan in rem waar het kan; componenten gebruiken enkel deze variabelen, nooit losse px. Mobile-first: `:root` bevat de mobiele waarden, een `@media (min-width: 48rem)`-blok in hetzelfde bestand overschrijft de maten die op desktop groter zijn.
- Kleuren (licht / donker):

  | Token | Licht | Donker |
  |---|---|---|
  | `--color-background` | `#FBF7F0` | `#121729` |
  | `--color-section` | `#F3EDE1` | `#1A2038` |
  | `--color-card` | `#FFFFFF` | `#222A45` |
  | `--color-text` | `#1B2340` | `#F3EDE1` |
  | `--color-text-muted` | `#5D6275` | `#B9BCC9` |
  | `--color-placeholder` | `#8A8FA3` | `#7E849B` |
  | `--color-primary` | `#1F6F6B` | `#4FB3AD` |
  | `--color-on-primary` | `#FFFFFF` | `#121729` |
  | `--color-accent` | `#E8A33D` | `#F0B457` |
  | `--color-eyebrow` | `#9A5B14` | `#F0B457` |
  | `--color-light-teal` | `#E3EFEE` | `#1E3A3F` |
  | `--color-border` | `#E5DED1` | `#353E5E` |
  | `--color-star-empty` | `#D9D2C3` | `#4A5272` |
  | `--color-dark-blue` | `#1B2340` | `#0B0F1D` |
  | `--color-on-dark-blue` | `#FFFFFF` | `#F3EDE1` |
  | `--color-on-dark-blue-muted` | `#B9BED0` | `#B9BCC9` |
  | `--color-error` | `#B3261E` | `#FF8A80` |
  | `--color-error-bg` | `#FDECEA` | `#3A1714` |
  | `--color-success` | `#1F6F6B` | `#4FB3AD` |
  | `--color-illustration-sky` | `#E3EFEE` | `#22304F` |
  | `--color-illustration-sun` | `#E8A33D` | `#EDE6D3` (maan) |
  | `--color-illustration-shelf` | `#C9B79C` | `#5E5444` |

  Daarnaast blijven de hulptokens `--color-primary-hover`, `--color-on-accent`, `--color-focus` en `--color-overlay-light`. De boekkleuren van de illustratie (`--color-illustration-book-teal`, `-navy`, `-amber`, `-red`, `-stripe`) staan enkel in `:root` en zijn dus in beide thema's gelijk.
- `--color-scheme` (`light` / `dark`) volgt het thema van de site. De selects zetten `color-scheme: var(--color-scheme)`, zodat de browser hun uitklaplijst in het site-thema tekent. Alternatief `color-scheme: light dark` op de select. Verworpen: dan kiest de browser op basis van de systeeminstelling, en klopt de lijst niet meer als de bezoeker het thema met de toggle anders zet dan het systeem.
- De opties van beide selects krijgen een eigen BEM-klasse (`.review-list__option`, `.review-form__option`) met `--color-card` als achtergrond en `--color-text` als tekst; de gekozen optie krijgt `--color-light-teal`. Nodig omdat Chrome op Windows de lijst tekent met de achtergrond van de select, en die is bij de sorteerselect transparant (zou wit worden, met lichte tekst in dark mode). `appearance: base-select` wordt niet gebruikt.
- Radius: `--radius-sm` 10px (velden, sorteren), `--radius-card` 18px (reviewkaart), `--radius-lg` 20px (infokaart), `--radius-form` 22px (formulier), `--radius-illustration` 28px (hero-illustratie), `--radius-pill` 999px (knoppen, chips).
- Typografie (desktop / mobiel): H1 64/40px bold, lh 1.05, ls -0.02em; H2 40/30px bold, lh 1.15, ls -0.01em; lead 20/17px, lh 1.5; body lh 1.5; bovenschrift 13px bold, ls 0.12em, hoofdletters; kerncijfers 40/32px bold; nav 16px medium; knop 16px semibold; infokaart-titel 22px bold, -tekst 16px lh 24px; reviewkaart-titel 17px bold, -tekst 15px lh 1.5; formulierlabel 14px semibold; invoer 15/16px (16px op mobiel voorkomt zoomen in iOS); foutmelding 13px medium; genrelabel 12px semibold.
- Maten: infokaart padding 28px (mobiel 20px), gap 16px, icooncirkel 48px; reviewkaart padding 22px 24px, gap 12px, avatar 40px; sterren 14px met 4px tussenruimte, lege sterren enkel omlijnd in `--color-star-empty`; formulier 400px breed op desktop, padding 28px, titel 24px bold, 20px tussen de velden (label tot invoer 8px), invoervelden en select 48px hoog, tekstvak 120px hoog, knop "Plaats review" 54px hoog; reviewgrid 20px kolom- en 24px rij-afstand; banner 44px hoog.
- Klein inline script in `index.html` `<head>` zet `data-theme` vóór de eerste paint op basis van `localStorage['boekenhoek-theme']` of `matchMedia('(prefers-color-scheme: dark)')`. Alternatief: alleen in Vue zetten. Verworpen: geeft een flits van licht thema.
- `src/composables/useTheme.js` (`export const useTheme = function () { ... }`): geeft een `ref` `isDark` en een function expression `toggleTheme` terug. `toggleTheme` schrijft `data-theme` op `document.documentElement` en de keuze in `localStorage`. De composable luistert naar `matchMedia`-wijzigingen en past die alleen toe zolang er geen opgeslagen keuze is; de listener wordt opgeruimd in `onUnmounted`. `ThemeToggle` gebruikt de composable.

### Header en hamburgermenu
`SiteHeader` houdt `isMenuOpen` bij. Escape (`@keydown.esc` op de header) sluit het menu en zet de focus terug op de menuknop via de template ref `menuButton`. Een klik op een link in het menu sluit het via een handler; het scrollen zelf doet de `href`.

Volgorde op desktop: logo, nav met de drie links (gecentreerd), `ThemeToggle`, "Word lid", met 12px tussen toggle en knop. "Word lid" staat daarom niet in de `<nav>` maar ernaast (id `site-header-cta`). Op mobiel staat de toggle naast de menuknop en verschijnt "Word lid" onderaan het openklapmenu (modifier `.site-header__cta--open`); de menuknop verwijst met `aria-controls="site-navigation site-header-cta"` naar beide.

De toggle staat op twee plekken in de DOM (`.site-header__toggle--mobile` direct na de menuknop, `.site-header__toggle--desktop` tussen nav en "Word lid"); per breakpoint is er precies één zichtbaar, de andere staat op `display: none` en is dus niet focusbaar en niet in de toegankelijkheidsboom. Beide gebruiken `useTheme`, waarvan `isDark` op moduleniveau gedeeld wordt, dus ze blijven altijd gelijk. De DOM-volgorde is zo op elk breakpoint gelijk aan de visuele volgorde, zonder CSS `order`. Reden: met één toggle sprong de focus op mobiel met open menu van de links terug omhoog naar de toggle en dan weer omlaag naar "Word lid" (gevonden bij de toetsenbordcontrole, taak 7.2). Alternatief `display: contents` op de nav verworpen: kan de nav-landmark in sommige browsers uit de toegankelijkheidsboom halen.

De toggle is 44px rond (`--theme-toggle-size`), met een rand in `--color-border`, achtergrond `--color-card` en een icoon van 20px in `--color-text`. `color-scheme` staat op `:root` per thema, zodat scrollbalken en form controls meekleuren.

### Illustratie
`BooksIllustration.vue` bevat de vormen van `boeken.svg` als inline SVG, met `role="img"` en `aria-label="Illustratie van boeken op een plank"`. Lucht, zon/maan en plank krijgen een BEM-klasse met `fill: var(--color-illustration-...)`, zodat ze meewisselen met het thema; de boeken gebruiken vaste illustratievariabelen. De hoeken worden afgerond met `--radius-illustration` (28px) en `overflow: hidden`. Alternatief: `<img src="boeken.svg">`. Verworpen: een extern SVG-bestand kan geen CSS-variabelen van de pagina gebruiken. `src/assets/boeken.svg` blijft in de starter staan maar wordt niet meer geladen.

### Globale CSS
`src/assets/base.css` (geïmporteerd in `main.js` samen met `variables.css`) bevat enkel reset en basis: `box-sizing`, body-achtergrond/tekst/lettertype via tokens, `scroll-behavior: smooth` (uit bij `prefers-reduced-motion`), `.visually-hidden`, `:focus-visible`-stijl, `img { max-width: 100% }`. Al het overige zit in scoped styles per component met BEM-klassen (zie Codeconventies). Knopstijlen worden niet globaal gedeeld: elk component stijlt zijn eigen knoppen als BEM-element (bv. `.hero__button--primary`) met dezelfde tokens. Alternatief: een `BaseButton`-component. Verworpen voor nu: er zijn maar een paar knopvarianten en de spec vraagt er geen.

### Responsive
Mobile-first met twee breakpoints, als `min-width`-media queries (CSS-variabelen werken niet in media queries, dus als vaste waarden gedocumenteerd): `48rem` (768px) en `64rem` (1024px). Container max 1200px (75rem) met `padding-inline` van min. 1rem. Lange woorden (`overflow-wrap: anywhere`) in kaarten om overflow op 320px te voorkomen.

Mobiel (standaard, tot 48rem):
- Hero-knoppen onder elkaar, volle breedte.
- Infokaarten compact: icoon links naast titel en tekst, padding 20px.
- Genrefilter: één rij die horizontaal scrollt (geen wrap).
- Sorteren op een eigen rij, volle breedte.
- Beoordelingsbolletjes 28px i.p.v. 22px.
- Reviewkaarten in één kolom; "Meer reviews laden" volle breedte.

Vanaf `48rem`: volledige nav i.p.v. hamburgermenu, hero-knoppen naast elkaar, infokaarten naast elkaar met icoon boven de titel (padding 28px), genrechips lopen door op meerdere rijen, sorteren naast de titel, reviewkaarten in twee kolommen, "Meer reviews laden" gecentreerd, footer naast elkaar, desktop-typografie.
Vanaf `64rem`: hero in twee kolommen, formulier (400px) links naast de reviewlijst.

### Iconen
Uit `lucide-vue-next`: `BookOpen` (logo, Maandboek), `Calendar` (Leesavond), `Repeat` (Boekenruil), `X` (banner, menu dicht), `Menu`, `Sun`, `Moon`, `Star` (gevuld met `fill="currentColor"` voor gevulde sterren), `ChevronDown` (select). Alle decoratief met `aria-hidden="true"`.

## Risks / Trade-offs

- [Ontwerp en data spreken elkaar tegen (4,1 vs 3,9; datums en volgorde)] → Specs leggen vast dat de data leidend is; scenario's gebruiken de echte waarden.
- [Engelse teller "Showing 12 of 12 reviews" in het ontwerp] → Overgenomen als "Showing X of Y reviews", precies zoals in het ontwerp (rubric van de opdracht). Dit is de enige Engelse tekst op de verder Nederlandse site.
- [Ontwerp toont beoordeling 4 geselecteerd] → Geïnterpreteerd als voorbeeldstaat; het veld is verplicht en start leeg.
- [Lege staat is met de startdata niet bereikbaar, omdat genres uit de reviews zelf komen] → Toch gebouwd; handmatig testen door tijdelijk een lege lijst te geven.
- [Teksten voor fouten, succes, lege staat en aria-labels staan niet in het ontwerp] → Voorgesteld in de specs; makkelijk aan te passen.
- [Bovenschrift `#E8A33D` uit het ontwerp haalt op de lichte achtergrond maar ca. 2,2:1] → Opgelost: in licht `#9A5B14` (5,07:1 op achtergrond, 4,64:1 op sectie); in donker blijft `#F0B457`.
- [Placeholders halen geen 4,5:1 (licht `#8A8FA3` op wit 3,21:1, op `--color-error-bg` 2,81:1; donker `#7E849B` 3,81:1 op kaart)] → Overgenomen uit Figma. Placeholders zijn voorbeeldtekst en elk veld heeft een zichtbaar label, maar dit is een open punt voor het ontwerp.
- [Gevulde sterren `#E8A33D` op wit halen 2,16:1, onder de 3:1 voor niet-tekst] → Overgenomen uit Figma. De score staat ook als tekst in het `aria-label` van `StarRating`, maar is visueel niet als tekst zichtbaar; open punt voor het ontwerp.
- [Nieuwe reviews verdwijnen na herladen] → Bewuste keuze van de gebruiker.
