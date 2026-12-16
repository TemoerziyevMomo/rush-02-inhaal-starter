# Tasks

Conventies voor elke taak (AGENTS.md, zie design.md "Codeconventies"): `<script setup>`, props en models met `type` + `required`/`default`, functies als function expression, template refs in plaats van `querySelector`, scoped styles met BEM-klassen en alleen tokens uit `variables.css`, geen extra libraries.

## 1. Thema en basis

- [x] 1.1 Maak `src/assets/variables.css` met lichte tokens (`#FBF7F0`, `#F3EDE1`, `#FFFFFF`, `#1B2340`, `#1F6F6B`, `#E8A33D`, `#E3EFEE`, DM Sans), afgeleide tokens (gedempte tekst, rand, tekst-op-primair, donkerblauw, focus, radius, schaduw) en `:root[data-theme="dark"]`-varianten; verifieer dat elke kleurtoken een donkere variant heeft
- [x] 1.2 Controleer het contrast van tekst, gedempte tekst, knoppen, chips en genrelabels in beide thema's (≥ 4,5:1) met een contrastchecker en pas de donkere waarden aan waar nodig — Gedaan met een script (WCAG-formule) over alle tekstcombinaties in beide thema's: alles haalt ≥ 4,5:1 nadat het bovenschrift in licht `#9A5B14` werd. Buiten deze taak halen de placeholders en de gevulde sterren in licht de norm niet; zie design.md, Risks.
- [x] 1.3 Maak `src/assets/base.css` (reset, body via tokens, smooth scroll met reduced-motion-uitzondering, utility `.visually-hidden`, `:focus-visible`) en importeer beide CSS-bestanden in `src/main.js`; verifieer dat `npm run dev` de achtergrond `#FBF7F0` en DM Sans toont
- [x] 1.4 Voeg in `index.html` het inline themascript toe (localStorage `boekenhoek-theme`, anders `prefers-color-scheme`, function expressions, enkel `document.documentElement`); verifieer in DevTools dat `<html data-theme>` vóór de eerste paint klopt en er geen lichte flits is bij opgeslagen "dark"
- [x] 1.5 Maak `src/composables/useTheme.js` als `export const useTheme = function () { ... }` met `isDark`, `toggleTheme` (opslag in localStorage) en een `matchMedia`-listener die alleen werkt zonder opgeslagen keuze en in `onUnmounted` opgeruimd wordt; verifieer door de systeeminstelling te wisselen in DevTools (Rendering → prefers-color-scheme)

## 2. Data en helpers

- [x] 2.1 Maak `src/utils/format.js` met `formatAverage`, `formatShortDate` (vaste Nederlandse maandafkortingen, eigen parsing) en `todayIso` (lokale datum), elk als `export const ... = function () {}`; verifieer in de console: `formatAverage(47/12) === '3,9'`, `formatAverage(4) === '4,0'`, `formatShortDate('2026-11-28') === '28 nov'`
- [x] 2.2 Zet in `App.vue` de kopie van de reviews en de computeds `totalReviews`, `genres`, `averageRating`, `books`, `genreByBook`, plus `activeGenre`, `sortOrder` en `const addReview = function (payload) {}`; verifieer met Vue Devtools: 12 reviews, 5 genres in volgorde Fantasy/Sci-fi/Thriller/Romance/Non-fictie, 12 boeken alfabetisch, en dat `reviews.json` niet gemuteerd wordt

## 3. Banner, header en footer

- [x] 3.1 Bouw `AnnouncementBanner.vue` (block `.announcement-banner`) met letterlijke tekst en sluitknop (X, "Banner sluiten"), handler als function expression; verifieer: sluiten verbergt hem, herladen toont hem weer, op 320px loopt de tekst door
- [x] 3.2 Bouw `ThemeToggle.vue` (block `.theme-toggle`, Moon/Sun, toegankelijke naam, `aria-pressed`) op `useTheme`; verifieer: klikken wisselt thema en icoon, keuze blijft na herladen
- [x] 3.3 Bouw `SiteHeader.vue` (block `.site-header`) met logo (BookOpen in accentcirkel + "Boekenhoek", link naar boven), nav Reviews/Maandboek/Leesavond met `href`-ankers, "Word lid" naar `#review-form` en `ThemeToggle`; verifieer op desktop dat elke link naar het juiste anker scrollt
- [x] 3.4 Voeg het hamburgermenu toe onder 48rem (Menu/X, `aria-expanded`, modifier `.site-header__nav--open`, sluit na linkklik en met Escape met focus terug op de knop via template ref `menuButton`); verifieer op 320px en 767px met toetsenbord en muis
- [x] 3.5 Bouw `SiteFooter.vue` (block `.site-footer`) met de drie letterlijke teksten; verifieer naast elkaar op desktop en onder elkaar op mobiel

## 4. Hero en infosectie

- [x] 4.1 Bouw `HeroSection.vue` (block `.hero`) met letterlijke teksten, de illustratie (`BooksIllustration.vue`: inline SVG met `role="img"` en `aria-label`, lucht/zon/plank via CSS-variabelen), knoppen naar `#review-form` en `#info`, props `reviewCount`, `genreCount`, `averageRating` (alle `Number`, `required: true`) en het gemiddelde via `computed` met `formatAverage`; verifieer dat de hero "12", "5" en "3,9" toont, de knoppen naar de juiste plek scrollen en Vue geen prop-waarschuwingen geeft
- [x] 4.2 Bouw `InfoCard.vue` (block `.info-card`; props `title` en `text` `String` required, `anchorId` `String` default `null`; slot `icon`) en `InfoSection.vue` (block `.info-section`) met de drie letterlijke kaarten (BookOpen, Calendar, Repeat) en ankers `#info`, `#maandboek`, `#leesavond`; verifieer drie naast elkaar op desktop, onder elkaar op 320px, iconen met `aria-hidden`

## 5. Reviewlijst

- [x] 5.1 Bouw `StarRating.vue` (block `.star-rating`; `rating` `Number` required, `max` `Number` default 5; 5 Star-iconen, modifier `.star-rating__star--filled`, `role="img"` met label "N van 5 sterren"); verifieer met de accessibility-tree in DevTools
- [x] 5.2 Bouw `ReviewCard.vue` (block `.review-card`; `review` `Object` required; avatar met hoofdletter, naam, `formatShortDate`, sterren, boek, genrelabel, tekst); verifieer dat Lena's kaart "L", "28 nov", 5 sterren en "Fantasy" toont
- [x] 5.3 Bouw `GenreFilter.vue` (block `.genre-filter`; `genres` `Array` required; `defineModel({ type: String, required: true })`; Alle + genres, `aria-pressed`, modifier `--active`); verifieer dat "Sci-fi" 3 kaarten overlaat
- [x] 5.4 Bouw `ReviewList.vue` (block `.review-list`; `reviews` en `genres` `Array` required; `defineModel('genre')` en `defineModel('sort')` met `type: String, required: true`): titel "Alle reviews", sorteerselect (Nieuwste/Oudste/Hoogste score met tie-breaks), per 6 laden met "Meer reviews laden", reset naar 6 bij filter/sortering, teller "Showing X of Y reviews" (`aria-live`), lege staat, grid 2 → 1 kolom; verifieer: start "Showing 6 of 12 reviews" met Lena en Bram bovenaan, "Oudste" begint bij Lotte, "Hoogste score" geeft Lena/Seppe/Yassin/Lotte, laadknop verdwijnt na 12
- [x] 5.5 Verifieer de lege staat door tijdelijk een lege lijst door te geven: melding "Er zijn nog geen reviews in dit genre.", "Showing 0 of 0 reviews", geen laadknop; zet daarna terug
- [x] 5.6 Voeg in `App.vue` de reviews-sectie samen (`#reviews`, bovenschrift, titel, "X reviews van leden uit onze leesclub." berekend) met formulier en lijst (`v-model:genre`, `v-model:sort`); verifieer "12 reviews van leden uit onze leesclub." en de lay-out naast elkaar vanaf 64rem

## 6. Formulier

- [x] 6.1 Bouw de velden van `ReviewForm.vue` (block `.review-form`; `books` `Array` required; labels, placeholders, select met "Kies een boek" + `books`, radio's 1–5 in fieldset zonder standaard, textarea met `maxlength` en teller "N / 200", knop "Plaats review"); verifieer dat de teller "0 / 200" toont en meeloopt tot "200 / 200"
- [x] 6.2 Implementeer validatie met touched-state, foutteksten uit de spec, validatie bij blur en live bijwerken daarna, `aria-invalid`, `aria-describedby` en modifier `.review-form__field--invalid`; handlers als function expressions; verifieer de scenario's "A", alleen spaties en "Goed boek"
- [x] 6.3 Implementeer `const handleSubmit = function () {}`: alles valideren, focus naar het eerste foute veld via template refs (`nameInput`, `bookSelect`, ref-array `ratingInputs`, `reviewTextarea`), en bij succes `submit` emitten, formulier resetten (incl. touched) en succesmelding in `role="status"` die verdwijnt bij nieuwe invoer; verifieer leeg verzenden (4 fouten, focus op naam) en alleen-beoordeling-ontbreekt (focus op eerste radio)
- [x] 6.4 Koppel `submit` in `App.vue` aan `addReview` (genre uit data, datum `todayIso()`, id max+1, vooraan) en reset filter naar "Alle" en sortering naar "Nieuwste"; verifieer: nieuwe kaart bovenaan met datum van vandaag, hero en intro tonen 13, gemiddelde herberekend, ook als vooraf "Thriller" actief was

## 7. Integratiecontrole

- [x] 7.1 Controleer de pagina in DevTools op 320, 375, 768, 1024 en 1440px in licht en donker: geen horizontale scroll (`document.documentElement.scrollWidth <= innerWidth`), niets afgeknipt, desktop vergelijkbaar met `design/desktop.png`
- [x] 7.2 Loop de hele pagina met alleen het toetsenbord door (banner, menu, toggle, knoppen, filters, select, formulier) en verifieer zichtbare focus en logische volgorde; check met Lighthouse Accessibility op geen fouten in contrast/labels — Gedaan met headless Chrome (CDP) op 1440px licht en donker en 375px met open menu: elk focusbaar element heeft een zichtbare focusrand, de volgorde volgt de lay-out, Escape sluit het menu met focus terug op de menuknop. Daarbij gevonden en opgelost: op mobiel sprong de focus van de menulinks terug naar de toggle. Lighthouse zelf is niet gedraaid (zit niet in het project); in de plaats: contrast nagerekend (zie 1.2) en in de toegankelijkheidsboom van Chrome hebben alle 36 interactieve elementen en afbeeldingen een naam.
- [x] 7.3 Zoek in `src/components/` naar hardgecodeerde kleuren (`#`, `rgb(`, `hsl(` in styles) en hardgecodeerde cijfers (12, 5, 3,9/4,1); verifieer dat er geen zijn
- [x] 7.4 Controleer de AGENTS.md-conventies met zoekopdrachten in `src/`: geen `querySelector`/`getElementById`, geen `function naam(`-declaraties, geen `defineProps([`, elke prop heeft `type` en `required` of `default`, elk component heeft `<script setup>` en `<style scoped>` met BEM-klassen, `package.json` heeft geen nieuwe dependencies; verifieer dat alle zoekopdrachten leeg zijn
- [x] 7.5 Draai `npm run lint` en `npm run build` en verifieer dat beide zonder fouten slagen
