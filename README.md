# Rush 2 (inhaal): Boekenhoek

**GitHub:** https://github.com/TemoerziyevMomo/rush-02-inhaal-starter

Een leesclub wil leden hun reviews van boeken laten delen op een one-page minisite. Je krijgt enkel een screenshot van het desktopontwerp. De rest is aan jou.

![Desktopontwerp](design/desktop.png)

## Wat je meekrijgt

- `design/desktop.png`: het ontwerp, je enige bron
- `src/assets/`: een illustratie (`boeken.svg`) en wat voorbeeldreviews (`reviews.json`)
- Vue 3 en Vite, met lint en formatting
- Het lettertype DM Sans en de iconenbibliotheek [Lucide](https://lucide.dev/icons/)

## Opdracht

1. **Figma:** bouw het ontwerp na en ontwerp zelf de mobiele versie, een dark mode en de staten van het formulier.
2. **OpenSpec:** schrijf je specs voor je code schrijft.
3. **Vue:** bouw de pagina als werkende, nette Vue-app, volgens je specs.

De pagina moet:

- responsive zijn
- een dark mode hebben
- de invoer van het formulier valideren

## Opstarten

```sh
npm ci
npm run dev
```

Controleer voor je indient: `npm run lint` en `npm run build`.

## Inleveren

De code (zonder `node_modules`) met de `openspec/`-map, en je Figma-bestand, als zip of fig-bestand op Canvas. Zet ook de link naar je Figma-bestand onderaan deze README.

Lees alles kritisch: ook wat in de starter staat.

## Figma

https://www.figma.com/design/pkpP5GwqCouoeFlUqv2zzS/Rushopdracht-2--Boekenhoek

## Opmerking over het design

Het design toont 4,1 als gemiddelde score, maar de site berekent het gemiddelde uit reviews.json (47 / 12 = 3,9). Daarom toont de site 3,9. Ook de datums en de volgorde van de reviewkaarten in het design komen niet overeen met de data; de site volgt de data.
