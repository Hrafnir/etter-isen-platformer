# Stammen etter Isen

Et komplett, lite platformspill i ren **HTML + CSS + JavaScript**.  
Tema: mesolittisk stammejeger som jakter rein og andre dyr, samler ressurser og vender tilbake til leiren.

Spillet er laget for å kunne lastes direkte opp på GitHub Pages uten byggesteg, npm eller eksterne biblioteker.

## Innhold

- To spillbare brett:
  - **Brett 1: Elvebredden**
  - **Brett 2: Ravinedalen**
- Kamp mot byttedyr og farlige dyr:
  - hare
  - rein
  - villsvin
  - ulv
  - storhjort
- Full game loop:
  - startskjerm
  - spill
  - brettmål
  - resultat etter brett
  - leir mellom brett med oppgraderinger
  - game over
  - sluttresultat
  - restart
- Ressurser:
  - kjøtt
  - skinn
  - bein
  - urter
  - trofé
- Oppgraderinger i leiren mellom brett:
  - høyere hopp og bedre mobilitet
  - mer helse og pust
  - sterkere spyd
- Primitive trommer som bakgrunnsmusikk.
- Lydeffekter for hopp, spyd, treff og pickups.
- Pixelart-stemningsbilde på startskjermen.
- Lokal beste poengsum lagres i `localStorage`.

## Kontroller

| Handling | Tast |
|---|---|
| Gå/løp | A/D eller piltaster |
| Hopp / dobbelthopp | W, pil opp eller Space |
| Snik | Shift |
| Spydstøt | J |
| Kast spyd | K |
| Pause | P |
| Lyd av/på | M |
| Oppgraderinger i leiren | 1 / 2 / 3 |
| Gå videre/restart | Enter |

## Hvordan spille

1. Trykk **Start jakt**.
2. Finn og fell dyr.
3. Samle nok kjøtt/skinn/trofé i henhold til målet for brettet.
4. Gå til leirbålet/bålplassen.
5. Bruk ressursene i leiren på oppgraderinger.
6. Trykk **Enter** for neste brett eller ny jakt.

Dyrene reagerer på avstand, lyd og skade. Sniking gjør deg roligere, mens hopping, løping og angrep lager mer uro. Rein kan få panikk eller angripe. Villsvin og ulv er mer direkte farlige.

## Filstruktur

```text
stammen-etter-isen/
├── index.html
├── style.css
├── README.md
├── data/
│   └── levels.json
├── src/
│   └── game.js
└── assets/
    ├── audio/
    │   ├── primitive_drums_loop.wav
    │   ├── hit.wav
    │   ├── jump.wav
    │   ├── pickup.wav
    │   └── spear.wav
    └── images/
        ├── favicon.png
        └── title_scene.png
```

## Laste opp på GitHub

1. Lag et nytt repository på GitHub, for eksempel `stammen-etter-isen`.
2. Pakk ut zip-filen.
3. Last opp alle filene og mappene til roten av repoet.
4. Gå til **Settings → Pages**.
5. Under **Build and deployment**, velg:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Trykk **Save**.
7. Etter litt tid får du en GitHub Pages-lenke.

## Kjøre lokalt

Du kan åpne `index.html` direkte i nettleseren.  
For best test lokalt kan du også bruke en enkel lokal server, for eksempel VS Code-utvidelsen **Live Server**.

Spillet har innebygget fallback for brettdata hvis nettleseren blokkerer lasting av `data/levels.json` fra lokal fil.
På GitHub Pages lastes `levels.json` normalt.

## Endre brettene

Brettene ligger i:

```text
data/levels.json
```

Der kan du justere:
- hvor lange brettene er
- plattformer
- fallgruver/elv
- dyr
- pickups
- mål for kjøtt/skinn/trofé

Husk at spillet også har en innebygget fallback-versjon av brettene i `src/game.js`. På GitHub Pages brukes JSON-filen. Ved lokal filåpning kan fallback-data brukes.

## Videreutvikling

Gode neste steg:
- flere spritesheets med animasjoner
- bedre dyre-AI med lukt/vindretning
- flere våpen og verktøy
- ressursfordeling i leiren mellom brett
- flere historier basert på hvordan jakten gikk
- mobilkontroller
