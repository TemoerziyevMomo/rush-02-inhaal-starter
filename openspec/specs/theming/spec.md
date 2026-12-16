# theming Specification

## Purpose

Legt de visuele basis van de site vast: één centrale set design tokens voor licht en donker thema, het lettertype, en een dark mode die het systeem volgt en door de bezoeker te overschrijven is.

## Requirements

### Requirement: Design tokens als CSS-variabelen
De site MUST alle kleuren en het lettertype definiëren als CSS-variabelen in `src/assets/variables.css`. Componenten MUST enkel deze variabelen gebruiken en geen losse kleurwaarden. De lichte tokens SHALL zijn: achtergrond `#FBF7F0`, sectie `#F3EDE1`, kaart `#FFFFFF`, tekst `#1B2340`, primair `#1F6F6B`, accent `#E8A33D`, lichtteal `#E3EFEE`, lettertype "DM Sans".

#### Scenario: Lichte tokens aanwezig
- **WHEN** `src/assets/variables.css` wordt bekeken
- **THEN** bevat het variabelen met exact de waarden `#FBF7F0`, `#F3EDE1`, `#FFFFFF`, `#1B2340`, `#1F6F6B`, `#E8A33D`, `#E3EFEE` en het lettertype "DM Sans"

#### Scenario: Geen hardgecodeerde kleuren in componenten
- **WHEN** de styles van de componenten in `src/components/` worden doorzocht op hex-, rgb- of hsl-kleurwaarden
- **THEN** worden er geen gevonden; alle kleuren verwijzen naar een `var(--...)` uit `variables.css`

### Requirement: Donkere varianten van de tokens
Voor elke kleurtoken MUST er een donkere variant bestaan die actief is in dark mode. Tekst en interactieve elementen MUST in beide thema's een contrast van minstens 4,5:1 (normale tekst) halen tegen hun achtergrond.

#### Scenario: Dark mode wisselt tokens
- **WHEN** dark mode actief is
- **THEN** gebruiken achtergrond, sectie, kaart, tekst, primair, accent en lichtteal hun donkere waarden en blijft alle tekst leesbaar

#### Scenario: Bovenschrift leesbaar in licht thema
- **WHEN** het lichte thema actief is
- **THEN** heeft het bovenschrift (`#9A5B14`) minstens 4,5:1 contrast op zowel de achtergrond als de sectiekleur

### Requirement: Native form controls volgen het thema
Selects MUST hun uitklaplijst tekenen in het actieve thema van de site (niet dat van het besturingssysteem), zodat de lijst ook leesbaar is als de bezoeker het thema met de toggle anders zet dan het systeem.

#### Scenario: Site donker, systeem licht
- **WHEN** het systeem op licht staat, de bezoeker de site op donker zet en een select opent
- **THEN** wordt de lijst donker getekend met lichte tekst

### Requirement: Dark mode volgt het systeem
Zonder opgeslagen keuze MUST de site het thema volgen van de systeeminstelling (`prefers-color-scheme`), ook als die instelling verandert terwijl de pagina open staat.

#### Scenario: Systeem staat op donker
- **WHEN** er geen opgeslagen themakeuze is en het systeem op donker staat
- **THEN** laadt de site in dark mode

#### Scenario: Systeem wijzigt tijdens bezoek
- **WHEN** er geen opgeslagen themakeuze is en de systeeminstelling wisselt van licht naar donker
- **THEN** schakelt de site mee naar dark mode zonder herladen

### Requirement: Themakeuze wordt onthouden
Wanneer de bezoeker het thema met de toggle wijzigt, MUST de site die keuze opslaan in `localStorage` en bij volgende bezoeken gebruiken in plaats van de systeeminstelling.

#### Scenario: Keuze blijft na herladen
- **WHEN** de bezoeker dark mode inschakelt via de toggle en de pagina herlaadt
- **THEN** laadt de site meteen in dark mode, ongeacht de systeeminstelling

#### Scenario: Geen flits van verkeerd thema
- **WHEN** de pagina laadt met een opgeslagen keuze "donker"
- **THEN** wordt de pagina niet eerst zichtbaar in het lichte thema
