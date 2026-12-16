# announcement-banner Specification

## Purpose

Toont bovenaan de pagina een korte aankondiging van de leesavond die de bezoeker kan wegklikken.

## Requirements

### Requirement: Banner met aankondiging
Bovenaan de pagina, boven de header, MUST een banner de tekst "Leesavond: elke eerste donderdag om 19:30 in de bibliotheek. Schrijf je gratis in!" tonen, met rechts een sluitknop (Lucide X-icoon) met toegankelijke naam "Banner sluiten".

#### Scenario: Banner zichtbaar bij laden
- **WHEN** de pagina laadt
- **THEN** staat de banner bovenaan met de aankondigingstekst en een sluitknop

#### Scenario: Lange tekst op mobiel
- **WHEN** de viewport 320px breed is
- **THEN** loopt de tekst door over meerdere regels en blijft de sluitknop zichtbaar en klikbaar

### Requirement: Banner sluiten
Klikken op de sluitknop MUST de banner verbergen voor de rest van het bezoek. De gesloten staat wordt niet bewaard: na herladen MUST de banner opnieuw zichtbaar zijn.

#### Scenario: Banner sluiten
- **WHEN** de bezoeker op de sluitknop klikt (of hem met Enter/Spatie activeert)
- **THEN** verdwijnt de banner en schuift de rest van de pagina omhoog

#### Scenario: Na herladen terug
- **WHEN** de bezoeker de banner sloot en de pagina herlaadt
- **THEN** is de banner weer zichtbaar
