# club-info Specification

## Purpose

Informeert bezoekers in één sectie over de drie vaste activiteiten van de leesclub: het maandboek, de leesavond en de boekenruil.

## Requirements

### Requirement: Infosectie met kop
De infosectie (`#info`) MUST letterlijk het bovenschrift "Wat je moet weten" (in hoofdletters weergegeven) en de titel (`h2`) "Alles voor je de eerste pagina omslaat" tonen, gecentreerd.

#### Scenario: Kop zichtbaar
- **WHEN** de bezoeker naar de infosectie scrollt
- **THEN** ziet die het bovenschrift en de titel boven de kaarten

### Requirement: Drie infokaarten
De sectie MUST drie kaarten tonen (Maandboek, Leesavond, Boekenruil), elk met een decoratief Lucide-icoon in een lichtteal cirkel, een titel (`h3`) en een tekst die letterlijk uit het ontwerp komt.

#### Scenario: Kaart Maandboek
- **WHEN** de infosectie getoond wordt
- **THEN** heeft de kaart Maandboek het anker `#maandboek`, een open-boek-icoon en de tekst "Elke maand kiezen we samen een boek. Lees mee en deel je mening in de reviews hieronder."

#### Scenario: Kaart Leesavond
- **WHEN** de infosectie getoond wordt
- **THEN** heeft de kaart Leesavond het anker `#leesavond`, een kalendericoon en de tekst "Elke eerste donderdag om 19:30 in de bibliotheek. Koffie en thee zijn voorzien."

#### Scenario: Kaart Boekenruil
- **WHEN** de infosectie getoond wordt
- **THEN** heeft de kaart Boekenruil een icoon met wisselpijlen en de tekst "Breng een boek mee dat je uit hebt en ruil het voor een nieuw leesavontuur."

#### Scenario: Kaarten op desktop
- **WHEN** de viewport desktopbreed is
- **THEN** staan de drie kaarten naast elkaar in de volgorde Maandboek, Leesavond, Boekenruil

#### Scenario: Kaarten op mobiel
- **WHEN** de viewport 320px breed is
- **THEN** staan de kaarten onder elkaar en loopt de tekst binnen de kaart door

#### Scenario: Iconen decoratief
- **WHEN** een screenreader een kaart voorleest
- **THEN** wordt het icoon overgeslagen (`aria-hidden`) en worden titel en tekst voorgelezen
