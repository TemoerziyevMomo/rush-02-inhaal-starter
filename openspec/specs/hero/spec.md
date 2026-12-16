# hero Specification

## Purpose

Verwelkomt de bezoeker met de kernboodschap van de leesclub, leidt naar de belangrijkste acties en toont kerncijfers die altijd uit de reviewdata berekend zijn.

## Requirements

### Requirement: Hero-teksten
De hero MUST letterlijk tonen: bovenschrift "Leesclub voor elke lezer" (weergegeven in hoofdletters), titel (`h1`) "Lees mee. Laat je mening achter." en de tekst "Ontdek wat andere leden lezen, geef je eigen score en vertel waarom een boek de moeite waard is. Geen account nodig." Rechts (desktop) of eronder (mobiel) staat de illustratie van boeken op een plank, als inline SVG (dezelfde vormen als `boeken.svg`) met `role="img"` en `aria-label="Illustratie van boeken op een plank"` en afgeronde hoeken. Lucht, zon en plank volgen het thema via CSS-variabelen; in dark mode wordt de lucht donkerblauw, de zon een maan en de plank donkerder. De boeken houden in beide thema's hun kleuren.

#### Scenario: Hero bij laden
- **WHEN** de pagina laadt
- **THEN** toont de hero het bovenschrift, de titel, de introtekst en de illustratie

#### Scenario: Illustratie in dark mode
- **WHEN** dark mode actief is
- **THEN** toont de illustratie een donkerblauwe lucht, een lichte maan in plaats van de oranje zon en een donkere plank, terwijl de boeken dezelfde kleuren houden

### Requirement: Hero-knoppen
De hero MUST twee knoppen tonen: primair "Schrijf een review" die naar het formulier `#review-form` leidt, en secundair (omlijnd) "Bekijk het maandboek" die naar de infosectie `#info` leidt.

#### Scenario: Schrijf een review
- **WHEN** de bezoeker op "Schrijf een review" klikt
- **THEN** scrollt de pagina naar het formulier

#### Scenario: Bekijk het maandboek
- **WHEN** de bezoeker op "Bekijk het maandboek" klikt
- **THEN** scrollt de pagina naar de infokaarten

### Requirement: Berekende kerncijfers
De hero MUST drie cijfers tonen, berekend uit de actuele lijst reviews (data plus in dit bezoek toegevoegde reviews), nooit hardgecodeerd: aantal reviews (label "reviews"), aantal unieke genres (label "genres") en gemiddelde beoordeling afgerond op 1 decimaal met een komma als decimaalteken (label "gemiddelde score"). De cijfers in het ontwerp (o.a. 4,1) zijn geen bron.

#### Scenario: Cijfers uit de startdata
- **WHEN** de pagina laadt met de 12 reviews uit `reviews.json`
- **THEN** toont de hero "12" reviews, "5" genres en "3,9" gemiddelde score (47 / 12 = 3,916…)

#### Scenario: Cijfers na nieuwe review
- **WHEN** de bezoeker een geldige review met 5 sterren plaatst
- **THEN** wordt het aantal reviews 13 en de gemiddelde score "4,0" (52 / 13 = 4,0)

#### Scenario: Altijd één decimaal
- **WHEN** het gemiddelde precies een geheel getal is
- **THEN** wordt het toch met één decimaal getoond, bv. "4,0"
