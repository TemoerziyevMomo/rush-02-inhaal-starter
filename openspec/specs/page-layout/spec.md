# page-layout Specification

## Purpose

Beschrijft de opbouw van de one-page site: de volgorde van de secties, hun ankers voor navigatie, de footer, de taal en het responsive gedrag van 320px tot desktop.

## Requirements

### Requirement: Sectievolgorde en ankers
De pagina MUST van boven naar onder bestaan uit: banner, header, hero, infosectie, reviews-sectie, footer. De infosectie MUST het anker `#info` hebben, de kaarten Maandboek en Leesavond de ankers `#maandboek` en `#leesavond`, de reviews-sectie `#reviews` en het formulier `#review-form`.

#### Scenario: Anker opent juiste plek
- **WHEN** de bezoeker naar `/#reviews` navigeert
- **THEN** scrollt de pagina naar de reviews-sectie en wordt die niet verborgen achter de header

### Requirement: Taal en semantiek
De site MUST in het Nederlands zijn (`lang="nl"`), met als enige uitzondering de teller "Showing X of Y reviews" uit het ontwerp (zie review-list), en semantische landmarks gebruiken: `header`, `nav`, `main` en `footer`, met één `h1` (de hero-titel) en een logische koppenstructuur.

#### Scenario: Koppenstructuur
- **WHEN** de pagina met een screenreader wordt doorlopen
- **THEN** is er precies één `h1` en volgen sectietitels als `h2` en kaart-/blocktitels als `h3` zonder niveaus over te slaan

### Requirement: Footer
De footer MUST de teksten "Boekenhoek", "Bibliotheek Noord, Leesstraat 12" en "© 2026 Boekenhoek. Een fictieve leesclub." tonen.

#### Scenario: Footerinhoud
- **WHEN** de bezoeker naar onderaan scrollt
- **THEN** toont de footer links "Boekenhoek" met eronder "Bibliotheek Noord, Leesstraat 12" en rechts "© 2026 Boekenhoek. Een fictieve leesclub."

#### Scenario: Footer op mobiel
- **WHEN** de viewport smaller is dan het tablet-breakpoint
- **THEN** staan de footerblokken onder elkaar

### Requirement: Responsive zonder horizontaal scrollen
De pagina MUST bruikbaar zijn op elke viewportbreedte vanaf 320px tot desktop, zonder horizontale scrollbalk en zonder overlappende of afgeknipte inhoud.

#### Scenario: Smalste viewport
- **WHEN** de pagina bekeken wordt op 320px breed
- **THEN** is er geen horizontale scroll, staan hero-tekst en illustratie onder elkaar, staan infokaarten onder elkaar, staat het formulier boven de reviewlijst en is de reviewlijst één kolom

#### Scenario: Desktop
- **WHEN** de pagina bekeken wordt op 1440px breed
- **THEN** komt de lay-out overeen met `design/desktop.png`: hero in twee kolommen, drie infokaarten naast elkaar, formulier links naast een reviewlijst van twee kolommen

### Requirement: Toetsenbordtoegankelijkheid
Alle interactieve elementen MUST met het toetsenbord bereikbaar zijn en een zichtbare focusstijl hebben in beide thema's.

#### Scenario: Tabben door de pagina
- **WHEN** de bezoeker met Tab door de pagina gaat
- **THEN** krijgt elk interactief element in visuele volgorde focus met een duidelijk zichtbare focusrand
