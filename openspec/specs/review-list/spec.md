# review-list Specification

## Purpose

Toont de reviews van leden als kaarten die de bezoeker kan filteren op genre, sorteren en stapsgewijs laden, met altijd uit de data berekende aantallen.

## Requirements

### Requirement: Intro van de reviews-sectie
De reviews-sectie (`#reviews`) MUST letterlijk het bovenschrift "Reviews" (in hoofdletters weergegeven), de titel (`h2`) "Laat een review achter voor de volgende lezer" en de zin "X reviews van leden uit onze leesclub." tonen, waarbij X het berekende totaal aantal reviews is.

#### Scenario: Intro met startdata
- **WHEN** de pagina laadt met de 12 reviews uit de data
- **THEN** staat er "12 reviews van leden uit onze leesclub."

#### Scenario: Intro na nieuwe review
- **WHEN** de bezoeker een review plaatst
- **THEN** staat er "13 reviews van leden uit onze leesclub."

### Requirement: Reviewkaart
Elke review MUST als kaart getoond worden met: een ronde avatar met de beginletter van de naam in hoofdletter, de naam, de datum als dag plus afgekorte Nederlandse maand (bv. "28 nov"), vijf sterren waarvan het aantal gevulde gelijk is aan de beoordeling, de boektitel, een genrelabel en de reviewtekst. Avatar en sterren zijn decoratief; de beoordeling MUST voor schermlezers als "N van 5 sterren" beschikbaar zijn.

#### Scenario: Kaart van Lena
- **WHEN** de review van Lena (Mistborn: The Final Empire, Fantasy, 5, 2026-11-28) getoond wordt
- **THEN** toont de kaart avatar "L", "Lena", "28 nov", vijf gevulde sterren, "Mistborn: The Final Empire", label "Fantasy" en de reviewtekst

#### Scenario: Toegankelijke sterren
- **WHEN** een screenreader de kaart van Emma (beoordeling 3) voorleest
- **THEN** hoort de bezoeker "3 van 5 sterren" en niet vijf losse sterren

#### Scenario: Kleine letter als beginletter
- **WHEN** een review van "sam" toegevoegd wordt
- **THEN** toont de avatar "S"

### Requirement: Datums uit de data
Datum en volgorde van de kaarten MUST uit de data komen; de datums en volgorde in het ontwerp zijn geen bron.

#### Scenario: Nieuwste bovenaan bij laden
- **WHEN** de pagina laadt met sortering "Nieuwste"
- **THEN** is de eerste kaart die van Lena (28 nov) en de tweede die van Bram (25 nov)

### Requirement: Genrefilter
Boven de lijst MUST een groep filterknoppen staan: "Alle" gevolgd door elk uniek genre uit de reviews, in volgorde van eerste voorkomen in de data. Precies één filter is actief (standaard "Alle"), visueel gemarkeerd en doorgegeven met `aria-pressed`.

#### Scenario: Filters uit de data
- **WHEN** de pagina laadt
- **THEN** zijn de filters "Alle", "Fantasy", "Sci-fi", "Thriller", "Romance", "Non-fictie"

#### Scenario: Filter op genre
- **WHEN** de bezoeker op "Sci-fi" klikt
- **THEN** toont de lijst enkel de 3 Sci-fi-reviews en is "Sci-fi" gemarkeerd als actief

### Requirement: Sorteren
Rechtsboven de lijst MUST een select met label "Sorteren:" staan met de opties "Nieuwste" (standaard), "Oudste" en "Hoogste score". Bij gelijke datum gaat de laatst toegevoegde review voor; bij "Hoogste score" worden gelijke scores op nieuwste eerst gesorteerd. De uitklaplijst MUST in beide thema's leesbaar zijn: opties krijgen de kaartkleur als achtergrond en de tekstkleur als voorgrond, de gekozen optie de lichtteal kleur, en de lijst wordt getekend in het actieve thema van de site.

#### Scenario: Sorteerlijst in dark mode
- **WHEN** dark mode actief is en de bezoeker de sorteerselect opent
- **THEN** staan de opties in lichte tekst op de donkere kaartkleur

#### Scenario: Oudste eerst
- **WHEN** de bezoeker "Oudste" kiest
- **THEN** is de eerste kaart die van Lotte (2 nov)

#### Scenario: Hoogste score
- **WHEN** de bezoeker "Hoogste score" kiest
- **THEN** komen eerst de 5-sterrenreviews, nieuwste eerst: Lena, Seppe, Yassin, Lotte

### Requirement: Per 6 laden
De lijst MUST maximaal 6 kaarten tegelijk tonen. Zolang er meer resultaten zijn MUST een knop "Meer reviews laden" de volgende 6 tonen; zijn alle resultaten zichtbaar, dan verdwijnt de knop. Wijzigen van filter of sortering MUST het aantal zichtbare kaarten terugzetten naar 6.

#### Scenario: Eerste lading
- **WHEN** de pagina laadt met 12 reviews
- **THEN** zijn 6 kaarten zichtbaar en staat de knop "Meer reviews laden" eronder

#### Scenario: Meer laden
- **WHEN** de bezoeker op "Meer reviews laden" klikt
- **THEN** zijn 12 kaarten zichtbaar en verdwijnt de knop

#### Scenario: Reset bij filteren
- **WHEN** de bezoeker eerst alles laadde en daarna een ander filter of andere sortering kiest
- **THEN** zijn opnieuw hoogstens 6 kaarten zichtbaar

### Requirement: Teller van zichtbare reviews
Boven de kaarten MUST een teller "Showing X of Y reviews" staan, met X het aantal zichtbare kaarten en Y het aantal reviews dat aan het filter voldoet. De tekst komt precies uit het ontwerp ("Showing 12 of 12 reviews") en blijft Engels, als enige uitzondering op de Nederlandse sitetaal. Wijzigingen MUST aan schermlezers aangekondigd worden (`aria-live="polite"`).

#### Scenario: Teller bij laden
- **WHEN** de pagina laadt met 12 reviews
- **THEN** staat er "Showing 6 of 12 reviews"

#### Scenario: Teller met filter
- **WHEN** de bezoeker "Romance" kiest
- **THEN** staat er "Showing 2 of 2 reviews"

### Requirement: Lege staat
Als er geen reviews aan het actieve filter voldoen, MUST de lijst in plaats van kaarten de melding "Er zijn nog geen reviews in dit genre." tonen, en geen knop "Meer reviews laden".

#### Scenario: Geen resultaten
- **WHEN** er geen enkele review is die aan het actieve filter voldoet
- **THEN** toont de lijst "Er zijn nog geen reviews in dit genre.", de teller "Showing 0 of 0 reviews" en geen laadknop

### Requirement: Grid van kaarten
De kaarten MUST op desktop in twee kolommen staan en onder het tablet-breakpoint in één kolom.

#### Scenario: Eén kolom op mobiel
- **WHEN** de viewport 320px breed is
- **THEN** staan de kaarten onder elkaar op volle breedte, staat de sorteerselect op een eigen rij over de volle breedte en staan de filterknoppen op één rij die zelf horizontaal scrollt, zonder dat de pagina horizontaal scrollt
