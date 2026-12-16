# Proposal

## Why

De leesclub Boekenhoek wil dat leden reviews van boeken kunnen lezen en delen op een one-page minisite. De starter bevat alleen een lege `App.vue`; het desktopontwerp (`design/desktop.png`) en de voorbeelddata (`src/assets/reviews.json`) moeten een werkende, toegankelijke en responsive Vue 3-app worden, met dark mode en formuliervalidatie.

## What Changes

- Nieuwe one-page site in Vue 3 (`<script setup>`, Composition API), opgebouwd uit één component per bestand in `src/components/`.
- Sluitbare aankondigingsbanner bovenaan.
- Header met logo, ankerlinks (Reviews, Maandboek, Leesavond), knop "Word lid", dark mode toggle en een hamburgermenu op smalle schermen.
- Hero met vaste teksten uit het ontwerp, twee knoppen en drie cijfers die uit de data berekend worden (aantal reviews, aantal genres, gemiddelde score met 1 decimaal en komma).
- Drie infokaarten (Maandboek, Leesavond, Boekenruil) met Lucide-iconen uit `lucide-vue-next`.
- Reviews-sectie met berekende intro, een gevalideerd formulier "Schrijf een review" en een reviewlijst met genrefilter, sortering, paginering per 6, teller en lege staat.
- Footer met naam, adres en copyright.
- Design tokens (licht en donker) in `src/assets/variables.css`; dark mode volgt het systeem, met toggle die de keuze onthoudt in `localStorage`.
- Responsive van 320px tot desktop zonder horizontaal scrollen.
- Alle cijfers en datums komen uit `reviews.json`, niet uit het ontwerp (het ontwerp toont o.a. 4,1 en andere datums/volgorde; de data geeft 3,9).

## Capabilities

### New Capabilities
- `theming`: design tokens (licht/donker), lettertype, dark mode die het systeem volgt met toggle en opslag van de keuze.
- `page-layout`: opbouw van de pagina in secties met ankers, footer en responsive gedrag van 320px tot desktop.
- `announcement-banner`: sluitbare banner bovenaan met de leesavond-aankondiging.
- `site-header`: logo, ankernavigatie, "Word lid"-knop, dark mode toggle en hamburgermenu op mobiel.
- `hero`: hero-teksten, actieknoppen en de uit de data berekende cijfers.
- `club-info`: de sectie met de drie infokaarten Maandboek, Leesavond en Boekenruil.
- `review-form`: formulier om een review te schrijven, met validatie, toegankelijke foutmeldingen, succesmelding en toevoegen van de review bovenaan de lijst.
- `review-list`: berekende intro, reviewkaarten, genrefilter, sortering, "Meer reviews laden", teller en lege staat.

### Modified Capabilities
<!-- Geen: er bestaan nog geen specs in openspec/specs/. -->

## Impact

- Code: `src/App.vue`, `src/main.js`, nieuwe componenten in `src/components/`, nieuw `src/assets/variables.css`. `index.html` krijgt mogelijk een klein inline script om een flits van het verkeerde thema te vermijden.
- Data: `src/assets/reviews.json` wordt alleen gelezen; de app werkt op een kopie. Nieuwe reviews leven enkel in het geheugen (weg na herladen).
- Dependencies: `@lucide/vue` wordt vervangen door `lucide-vue-next` (rubric van de opdracht); verder geen nieuwe. DM Sans (Google Fonts in `index.html`) is al aanwezig.
- Opslag: `localStorage` alleen voor de themakeuze.
