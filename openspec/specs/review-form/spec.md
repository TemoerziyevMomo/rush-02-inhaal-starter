# review-form Specification

## Purpose

Laat bezoekers zonder account een review schrijven via een toegankelijk, gevalideerd formulier, en voegt een geldige review meteen bovenaan de reviewlijst toe.

## Requirements

### Requirement: Formuliervelden
Het formulier (`#review-form`, titel `h3` "Schrijf een review") MUST de velden "Je naam" (tekstveld), "Boek" (select), "Beoordeling" (vijf radioknoppen 1 t/m 5 in een `fieldset` met `legend`) en "Je review" (textarea) hebben, elk met zichtbaar gekoppeld label, en een knop "Plaats review". Labels en placeholders komen letterlijk uit het ontwerp.

De beoordeling MUST getoond worden als vijf ronde bolletjes met het cijfer ernaast, op één rij. Onder elk bolletje zit een echte radio-input (visueel verborgen), zodat toetsenbord en screenreader de radiogroep gewoon kunnen gebruiken; de focusrand staat op het bolletje. Het gekozen bolletje is gevuld in de primaire kleur.

De uitklaplijst van de select "Boek" MUST in beide thema's leesbaar zijn: opties krijgen de kaartkleur als achtergrond en de tekstkleur als voorgrond, en de lijst wordt getekend in het actieve thema van de site.

#### Scenario: Labels en placeholders
- **WHEN** het formulier getoond wordt
- **THEN** heeft "Je naam" placeholder "Bv. Lotte", toont "Boek" als eerste optie "Kies een boek" (geen geldige waarde), heeft "Je review" placeholder "Wat vond je van het boek?" en staat onderaan de knop "Plaats review"

#### Scenario: Boekenlijst uit de data
- **WHEN** de bezoeker de select "Boek" opent
- **THEN** ziet die "Kies een boek" en daarna elk boek uit `reviews.json` precies één keer, alfabetisch

#### Scenario: Geen standaardbeoordeling
- **WHEN** het formulier voor het eerst getoond wordt
- **THEN** is geen enkele beoordeling geselecteerd

#### Scenario: Beoordeling kiezen
- **WHEN** de bezoeker op het bolletje of het cijfer 4 klikt, of met de pijltjestoetsen naar 4 gaat
- **THEN** is het bolletje van 4 gevuld in de primaire kleur en is de radio met waarde 4 geselecteerd

#### Scenario: Boekenlijst in dark mode
- **WHEN** dark mode actief is en de bezoeker de select "Boek" opent
- **THEN** staan de opties in lichte tekst op de donkere kaartkleur

### Requirement: Tekenteller review
Onder de textarea MUST een teller het aantal ingevoerde tekens tonen als "N / 200". Er kunnen niet meer dan 200 tekens ingevoerd worden.

#### Scenario: Teller bij start
- **WHEN** de textarea leeg is
- **THEN** toont de teller "0 / 200"

#### Scenario: Teller tijdens typen
- **WHEN** de bezoeker 42 tekens typt
- **THEN** toont de teller "42 / 200"

#### Scenario: Maximum bereikt
- **WHEN** de bezoeker probeert een 201e teken te typen of te plakken
- **THEN** blijft de inhoud op 200 tekens en toont de teller "200 / 200"

### Requirement: Validatieregels
Het formulier MUST deze regels afdwingen (naam en review na trimmen van spaties):
- naam: verplicht, 2–50 tekens. Fout: "Vul je naam in." (leeg) of "Je naam moet tussen 2 en 50 tekens lang zijn."
- boek: verplicht en MUST voorkomen in de lijst boeken uit de data. Fout: "Kies een boek."
- beoordeling: verplicht, 1–5. Fout: "Kies een beoordeling van 1 tot 5."
- review: verplicht, 10–200 tekens. Fout: "Schrijf een review van minstens 10 tekens." of "Je review mag maximaal 200 tekens lang zijn."

#### Scenario: Naam te kort
- **WHEN** de bezoeker "A" als naam invult en het veld verlaat
- **THEN** verschijnt onder het veld "Je naam moet tussen 2 en 50 tekens lang zijn."

#### Scenario: Alleen spaties
- **WHEN** de bezoeker enkel spaties als naam invult en het veld verlaat
- **THEN** verschijnt "Vul je naam in."

#### Scenario: Boek staat niet in de lijst
- **WHEN** het boek niet in de lijst staat
- **THEN** verschijnt "Kies een boek."

#### Scenario: Review te kort
- **WHEN** de review "Goed boek" (9 tekens) bevat en het veld wordt verlaten
- **THEN** verschijnt "Schrijf een review van minstens 10 tekens."

### Requirement: Foutmelding per veld bij verlaten
Een veld MUST pas gevalideerd worden wanneer de bezoeker het verlaat (blur) of bij verzenden. Daarna MUST de foutmelding tijdens het typen bijwerken en verdwijnen zodra het veld geldig is. Een fout veld MUST `aria-invalid="true"` krijgen en via `aria-describedby` aan zijn foutmelding gekoppeld zijn.

#### Scenario: Geen fout tijdens eerste invoer
- **WHEN** de bezoeker voor het eerst in "Je naam" typt en het veld nog niet verlaten heeft
- **THEN** wordt er geen foutmelding getoond

#### Scenario: Fout bij verlaten
- **WHEN** de bezoeker "Je naam" leeg verlaat
- **THEN** toont het veld "Vul je naam in.", krijgt het `aria-invalid="true"` en leest een screenreader de melding bij het veld voor

#### Scenario: Fout verdwijnt na correctie
- **WHEN** een veld een fout toont en de bezoeker het geldig maakt
- **THEN** verdwijnt de melding en wordt `aria-invalid` verwijderd of `false`

### Requirement: Validatie bij verzenden
Bij verzenden MUST het formulier alle velden valideren, bij elke fout de melding tonen en de focus naar het eerste foute veld (in formuliervolgorde) zetten. Er wordt dan niets toegevoegd.

#### Scenario: Leeg formulier verzenden
- **WHEN** de bezoeker op "Plaats review" klikt zonder iets in te vullen
- **THEN** tonen alle vier de velden hun foutmelding, krijgt "Je naam" de focus en wordt geen review toegevoegd

#### Scenario: Alleen beoordeling ontbreekt
- **WHEN** naam, boek en review geldig zijn maar geen beoordeling gekozen is en de bezoeker verzendt
- **THEN** toont alleen "Beoordeling" een fout, krijgen de bolletjes een rand in de foutkleur en krijgt de eerste radioknop de focus

### Requirement: Review toevoegen en succesmelding
Bij een geldig formulier MUST de review bovenaan de reviewlijst verschijnen met de ingevulde naam, boek, beoordeling en tekst, de datum van vandaag en het genre van het gekozen boek uit de data. Daarna MUST het formulier leeg gemaakt worden en een succesmelding "Bedankt! Je review is geplaatst." verschijnen die aan schermlezers aangekondigd wordt (`role="status"`). De originele data wordt niet gewijzigd en de review is weg na herladen.

#### Scenario: Geldige review plaatsen
- **WHEN** de bezoeker op 16 december 2026 naam "Sam", boek "Dune", beoordeling 5 en een geldige review invult en verzendt
- **THEN** staat bovenaan de lijst een kaart van Sam met "16 dec", 5 sterren, "Dune" en genrelabel "Sci-fi", toont de teller in de lijst en de hero een review meer en verschijnt de succesmelding

#### Scenario: Formulier na succes
- **WHEN** een review geplaatst is
- **THEN** zijn alle velden leeg, staat de teller op "0 / 200" en worden geen foutmeldingen getoond

#### Scenario: Nieuwe review zichtbaar ondanks filter
- **WHEN** in de lijst het filter "Thriller" actief is en de bezoeker een review voor een Fantasy-boek plaatst
- **THEN** springt het filter naar "Alle" en de sortering naar "Nieuwste", zodat de nieuwe review bovenaan zichtbaar is

#### Scenario: Succesmelding verdwijnt bij nieuwe invoer
- **WHEN** de succesmelding zichtbaar is en de bezoeker opnieuw begint te typen in het formulier
- **THEN** verdwijnt de succesmelding
