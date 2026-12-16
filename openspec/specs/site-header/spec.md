# site-header Specification

## Purpose

Geeft de bezoeker vanuit de header toegang tot de belangrijkste secties, het formulier en de themakeuze, op desktop en op mobiel.

## Requirements

### Requirement: Logo
De header MUST links het logo tonen: een rond accentkleurig icoon met een open boek (Lucide) en de tekst "Boekenhoek". Het logo MUST naar de bovenkant van de pagina linken.

#### Scenario: Logo aanklikken
- **WHEN** de bezoeker op het logo klikt
- **THEN** scrollt de pagina naar boven

### Requirement: Ankernavigatie
De header MUST een `nav` bevatten met de links "Reviews" (naar `#reviews`), "Maandboek" (naar `#maandboek`) en "Leesavond" (naar `#leesavond`).

#### Scenario: Navigeren naar Maandboek
- **WHEN** de bezoeker op "Maandboek" klikt
- **THEN** scrollt de pagina naar de infokaart Maandboek

#### Scenario: Navigeren naar Reviews
- **WHEN** de bezoeker op "Reviews" klikt
- **THEN** scrollt de pagina naar de reviews-sectie

### Requirement: Knop Word lid
De header MUST rechts een primaire knop "Word lid" tonen die naar het formulier `#review-form` leidt.

#### Scenario: Word lid
- **WHEN** de bezoeker op "Word lid" klikt
- **THEN** scrollt de pagina naar het formulier "Schrijf een review"

### Requirement: Dark mode toggle
De header MUST een knop bevatten om tussen licht en donker thema te wisselen. De knop MUST een toegankelijke naam hebben en zijn staat doorgeven met `aria-pressed`, en een icoon tonen dat bij het thema past (Lucide Moon in het lichte thema, Sun in het donkere). Op desktop staat de toggle links van "Word lid"; op mobiel staat hij naast de menuknop.

#### Scenario: Plaats van de toggle op desktop
- **WHEN** de viewport breder is dan het mobiele breakpoint
- **THEN** staat de toggle rechts van de navigatielinks en direct links van "Word lid"

#### Scenario: Thema wisselen
- **WHEN** de bezoeker in het lichte thema op de toggle klikt
- **THEN** schakelt de site naar dark mode, toont de knop het zon-icoon en is `aria-pressed="true"`

### Requirement: Hamburgermenu op smalle schermen
Onder het mobiele breakpoint MUST de navigatie (links en "Word lid") verborgen zitten achter een menuknop met toegankelijke naam en `aria-expanded`. Logo, menuknop en dark mode toggle MUST altijd zichtbaar blijven.

#### Scenario: Menu openen
- **WHEN** de bezoeker op een smal scherm op de menuknop klikt
- **THEN** klapt het menu open met de drie links en "Word lid", wordt het icoon een X en is `aria-expanded="true"`

#### Scenario: Menu sluit na keuze
- **WHEN** het menu open is en de bezoeker op een link klikt
- **THEN** scrollt de pagina naar de sectie en sluit het menu

#### Scenario: Menu sluiten met Escape
- **WHEN** het menu open is en de bezoeker op Escape drukt
- **THEN** sluit het menu en krijgt de menuknop weer focus

#### Scenario: Desktop zonder menuknop
- **WHEN** de viewport breder is dan het mobiele breakpoint
- **THEN** zijn de links en "Word lid" rechtstreeks zichtbaar en is er geen menuknop
