# Key Family – Sävellajien Sointuperheet / Chord Families - maitkon

SUOMI / FINNISH


# Key Family – Sävellajien Sointuperheet
> Interaktiivinen ja tyylikäs web-sovellus musiikin sävellykseen ja musiikkiteorian opiskeluun.

**Key Family** näyttää valitun sävellajin koko perheen – rinnakkais- ja sukulaissävellajit – sekä mahdollistaa sujuvan "Gear Change" -modulaation teoreettisesti oikein.

### Ominaisuudet
- **33 sävellajia**: 16 duuria ja 17 mollia, mukaan lukien enharmoniset ja teoreettiset sävellajit.
- **Täysi sointuperhe**: 7 sointua asteineen ja sävelineen jokaiselle sävellajille.
- **Rinnakkaissävellaji** (sama perussävel, eri moodi) ja **sukulaissävellaji** (samat sävelet, eri perussävel).
- **Harmoninen molli**: valinta muuttaa mollin v-astteen duuri-V:ksi (dominantiksi).
- **"Gear Change" -modulaatio**: puoliaskel (0.5) tai kokosävelaskel (1) ylöspäin, siltasointu ja paluusointu.
- **Etumerkistö SVG:nä**: 0–9 etumerkkiä, kaksoisylennykset (x) ja kaksoisalennukset (bb).
- **Tulostusoptimointi**: A4 pysty- ja vaakatulostus, yhdelle sivulle, taustagrafiikka.
- **Responsiivinen**: PC, tablet ja Android/iOS; etumerkit skaalautuvat mobiilissa.
- **Ei JavaScript-riippuvuuksia eikä build-vaihetta**: pelkkä HTML, CSS ja JavaScript.

### Sävellajit
- **Duurit (16)**: C, G, D, A, E, B, F#, Gb, Db, Ab, Eb, Bb, F, C#, G#, D#
- **Mollit (17)**: C, G, D, A, E, B, F#, Gb, Db, Ab, Eb, Bb, F, C#, G#, D#, A#
- Teoreettiset/enharmoniset sävellajit käyttävät kaksoisylennys- tai kaksoisalennusmerkkejä. Esimerkiksi:
  - G# Major: Fx
  - D# Major: Fx, Cx
  - Gb Minor: Bbb, Ebb
  - Db Minor: Bbb
- Nämä ovat enharmonisesti samoja kuin yksinkertaisemmat sävellajit (esim. G# Major = Ab Major, Gb Minor = F# Minor), mutta ne on säilytetty opetuksellisista syistä.

### Käyttöohje
1. Avaa `index.html` selaimessa tai käynnistä paikallinen staattinen palvelin.
2. Valitse sävellaji avattavasta valikosta.
3. Valitse tarvittaessa:
   - **Käytä harmonista mollia** – muuttaa mollin v-astteen duuri-V:ksi.
   - **Näytä "Gear Change" modulaatio** – näyttää modulaatiokortin ja modulaatio-osion.
4. Valitse modulaation askel: **puoliaskel (0.5)** tai **kokosävelaskel (1)**.
5. Tulosta tai tallenna PDF:nä.

### Modulaation logiikka
- **Siirtymä**: lähtösävellaji → uuden sävellajin dominantti (siltasointu) → uusi sävellaji.
- **Paluu**: uusi sävellaji → alkuperäisen sävellajin dominantti (paluusointu) → alkuperäinen sävellaji.
- Mollisävellajissa käytetään harmonisen mollin duuri-V:tä, jotta siltasointu toimii uskottavana dominanttina.
- Modulaatiot lasketaan `modulationMapHalf`- ja `modulationMapWhole`-objekteista.

### Tulostus
- **PC**: Tulosta → A4 + suunta + Taustagrafiikka päälle.
- **Mobiili**: Jaa → Tulosta.
- Tulostusnäkymä piilottaa valinnat ja painikkeet sekä asettelee kortit yhdelle A4-sivulle. Pysty- ja vaakatulostukselle on omat asettelunsa.

### Teknologiat
- HTML5
- CSS3: Grid, Flexbox, media queries ja `@media print`
- Vanilla JavaScript (ES6)
- SVG etumerkistön piirtämiseen
- Google Fonts: Inter ja Playfair Display (ladataan CDN:stä; ilman verkkoyhteyttä käytetään järjestelmäfontteja)

### Tiedostorakenne
```text
Key-Family-App/
├── index.html          # Käyttöliittymä ja korttien rakenne
├── css/
│   └── styles.css      # Ulkoasu, responsiivisuus ja tulostustyylit
├── js/
│   └── app.js          # Sävellajidata, soinnut, etumerkistö ja modulaatiot
└── README.md
```

### Kehittäjän ohje
- Projektissa ei ole asennettavia riippuvuuksia eikä build-vaihetta.
- Avaa projektikansio VS Codessa ja käynnistä Live Server (Go Live) tai avaa `index.html` suoraan selaimessa.
- Sävellajit ja soinnut: `musicData` (`js/app.js`).
- Etumerkistöt: `KEY_SIGNATURES` (`js/app.js`).
- Modulaatiot: `modulationMapHalf` ja `modulationMapWhole` (`js/app.js`).
- Ulkoasu ja tulostus: `css/styles.css`.

### Lisenssi
MIT License

ENGLISH


# Key Family – Chord Families of Musical Keys
> An interactive and elegant web app for music composition and theory.

**Key Family** displays the entire family of a selected key – parallel and relative keys – and enables smooth, theoretically correct "Gear Change" modulation.

### Features
- **33 keys**: 16 major and 17 minor, including enharmonic and theoretical keys.
- **Full chord family**: 7 chords with degrees and notes for every key.
- **Parallel key** (same tonic, different mode) and **relative key** (same notes, different tonic).
- **Harmonic minor**: toggles the minor v chord to a major V (dominant).
- **"Gear Change" modulation**: half-step (0.5) or whole-step (1) up, with pivot and return chords.
- **SVG key signatures**: 0–9 accidentals, double sharps (x) and double flats (bb).
- **Print optimization**: A4 portrait and landscape, single page, background graphics.
- **Responsive**: desktop, tablet and Android/iOS; key signatures scale on mobile.
- **No JavaScript dependencies or build step**: plain HTML, CSS and JavaScript.

### Keys
- **Major (16)**: C, G, D, A, E, B, F#, Gb, Db, Ab, Eb, Bb, F, C#, G#, D#
- **Minor (17)**: C, G, D, A, E, B, F#, Gb, Db, Ab, Eb, Bb, F, C#, G#, D#, A#
- Theoretical/enharmonic keys use double sharps or double flats. For example:
  - G# Major: Fx
  - D# Major: Fx, Cx
  - Gb Minor: Bbb, Ebb
  - Db Minor: Bbb
- These are enharmonically equivalent to simpler keys (e.g. G# Major = Ab Major, Gb Minor = F# Minor) but are kept for educational purposes.

### How to Use
1. Open `index.html` in a browser or run a local static server.
2. Select a key from the dropdown.
3. Optionally enable:
   - **Use harmonic minor** – changes the minor v chord to a major V.
   - **Show "Gear Change" modulation** – shows the modulation card and section.
4. Choose the modulation step: **half-step (0.5)** or **whole-step (1)**.
5. Print or save as PDF.

### Modulation Logic
- **Change**: source key → dominant of the new key (pivot chord) → new key.
- **Return**: new key → dominant of the original key (return chord) → original key.
- Minor keys use the harmonic minor major V so the pivot chord works as a convincing dominant.
- Modulations are calculated from the `modulationMapHalf` and `modulationMapWhole` objects.

### Printing
- **PC**: Print → A4 + orientation + Background graphics ON.
- **Mobile**: Share → Print.
- The print view hides controls and buttons and lays out the cards on a single A4 page. Portrait and landscape have separate layouts.

### Tech Stack
- HTML5
- CSS3: Grid, Flexbox, media queries and `@media print`
- Vanilla JavaScript (ES6)
- SVG for key signatures
- Google Fonts: Inter and Playfair Display (loaded from CDN; system fonts are used as a fallback without a network connection)

### File Structure
```text
Key-Family-App/
├── index.html          # UI and card structure
├── css/
│   └── styles.css      # Layout, responsiveness and print styles
├── js/
│   └── app.js          # Key data, chords, key signatures and modulations
└── README.md
```

### Developer Guide
- No dependencies or build step.
- Open the project folder in VS Code and start Live Server (Go Live), or open `index.html` directly in a browser.
- Keys and chords: `musicData` (`js/app.js`).
- Key signatures: `KEY_SIGNATURES` (`js/app.js`).
- Modulations: `modulationMapHalf` and `modulationMapWhole` (`js/app.js`).
- Layout and print: `css/styles.css`.

### License
MIT License

Made with love for music 🎹
