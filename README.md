# Livstips

En mobilvennlig app med daglige livstips, egne tips, favoritter og historikk. Temaene er relasjoner, egenomsorg, læring og utvikling, glede og balanse og hverdagsvaner.

## Åpne appen

Bruk GitHub Pages med **Settings → Pages → Deploy from a branch → main → /(root)**. Åpne Pages-adressen på iPhone i Safari. Velg Del → Legg til på hjemskjermen.

## Bruk

- **I dag** viser tre tips som skifter etter lokal dato.
- **Utforsk** lar deg søke, velge tema og legge til egne tips.
- **Lagret** viser bokmerkene dine.
- **Historikk** viser handlinger du har markert som gjort.

Favoritter, egne tips og historikk lagres lokalt i nettleseren. De synkroniseres ikke mellom enheter. Sletting av nettstedsdata kan fjerne dem. Appen kan brukes uten nett etter at filene er bufret av service workeren. Ved oppdatering av appen bør cacheversjonen i sw.js økes.

## Filer

- index.html – appens struktur
- styles.css – design og mobiltilpasning
- app.js – tips og funksjoner
- manifest.webmanifest og ikoner – hjemskjerm
- sw.js – frakoblet bruk

Ingen tradingkonto, API-nøkkel eller ekstern tjeneste er nødvendig.
