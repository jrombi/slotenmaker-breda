# Slotenmaker Breda e.o. — website

Statische website voor **Slotenmaker Breda e.o.** (onderdeel van Woonst Sloten Service).
Gegenereerd uit één databron met een klein Node-script — geen dependencies.

## Ontwikkelen

```bash
node build.js      # genereert de site naar ./dist
npm run serve      # lokale preview op http://localhost:4321
```

Alle content en instellingen staan in **`src/data.js`**. Pas daar aan en draai
`node build.js` opnieuw.

## Structuur

```
build.js            generator → dist/
src/data.js         ⭐ alle content + bedrijfsgegevens (met // TODO placeholders)
src/templates.js    layout, header/nav, footer, SEO, secties
src/icons.js        inline SVG-iconen
src/assets/         styles.css, main.js, favicon.svg, og.svg
```

## Deploy (GitHub Pages)

Push naar `main` → de workflow in `.github/workflows/deploy.yml` bouwt en publiceert.

- **Project-page (standaard):** draait op `https://<gebruiker>.github.io/<repo>/`.
  De build zet automatisch `BASE_PATH=/<repo>` zodat alle links kloppen.
- **Eigen domein (www.woonst.nu):** zet in *Settings → Secrets and variables →
  Actions → Variables* een variabele `CUSTOM_DOMAIN = www.woonst.nu`. De volgende
  build draait dan op de domeinroot en schrijft een `CNAME`-bestand.
  Wijs daarna in je DNS `www` (CNAME) naar `<gebruiker>.github.io`.

## ⚠️ Vóór livegang controleren (zie `// TODO` in `src/data.js`)

- Echt **076-telefoonnummer** (`phoneDisplay` / `phoneTel`), daarna `phoneIsPlaceholder: false`
- **Echte reviews** i.p.v. voorbeelden, daarna `reviewsArePlaceholder: false`
- **Openingstijden** (`hoursLong`) bevestigen
- **BTW-nummer** verifiëren
- **Foto's** plaatsen op de `<!-- FOTO-SLOT -->`-plekken
- **Privacybeleid & disclaimer** juridisch laten checken
- Eventueel een **PNG-versie** van `og.svg` voor social sharing
