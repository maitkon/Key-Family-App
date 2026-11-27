/* =========================================================
   KEY FAMILY - Sävellajien sointuperheet
   ========================================================= */

// Etumerkkien paikat viivastolla (G-avain). 0 = alin viiva (E4), 8 = ylin viiva (F5).
const SHARP_POS = [8, 5, 9, 6, 3, 7, 4];   // F C G D A E B
const FLAT_POS  = [4, 7, 3, 6, 2, 5, 1];   // B E A D G C F

const KEY_SIGNATURES = {
    'C Major':  { type: 'none',  count: 0 },
    'G Major':  { type: 'sharp', count: 1 },
    'D Major':  { type: 'sharp', count: 2 },
    'A Major':  { type: 'sharp', count: 3 },
    'E Major':  { type: 'sharp', count: 4 },
    'B Major':  { type: 'sharp', count: 5 },
    'F# Major': { type: 'sharp', count: 6 },
    'C# Major': { type: 'sharp', count: 7 },
    'F Major':  { type: 'flat',  count: 1 },
    'Bb Major': { type: 'flat',  count: 2 },
    'Eb Major': { type: 'flat',  count: 3 },
    'Ab Major': { type: 'flat',  count: 4 },
    'Db Major': { type: 'flat',  count: 5 },
    'Gb Major': { type: 'flat',  count: 6 },
    'Cb Major': { type: 'flat',  count: 7 },
    'G# Major': { type: 'sharp', count: 8 },
    'D# Major': { type: 'sharp', count: 9 },
    'A Minor':  { type: 'none',  count: 0 },
    'E Minor':  { type: 'sharp', count: 1 },
    'B Minor':  { type: 'sharp', count: 2 },
    'F# Minor': { type: 'sharp', count: 3 },
    'C# Minor': { type: 'sharp', count: 4 },
    'G# Minor': { type: 'sharp', count: 5 },
    'D# Minor': { type: 'sharp', count: 6 },
    'A# Minor': { type: 'sharp', count: 7 },
    'D Minor':  { type: 'flat',  count: 1 },
    'G Minor':  { type: 'flat',  count: 2 },
    'C Minor':  { type: 'flat',  count: 3 },
    'F Minor':  { type: 'flat',  count: 4 },
    'Bb Minor': { type: 'flat',  count: 5 },
    'Eb Minor': { type: 'flat',  count: 6 },
    'Ab Minor': { type: 'flat',  count: 7 },
    'Db Minor': { type: 'flat',  count: 8 },
    'Gb Minor': { type: 'flat',  count: 9 }
};

const musicData = {
    "C Major": { chords: [{ name: "C", notes: "C - E - G" },{ name: "Dm", notes: "D - F - A" },{ name: "Em", notes: "E - G - B" },{ name: "F", notes: "F - A - C" },{ name: "G", notes: "G - B - D" },{ name: "Am", notes: "A - C - E" },{ name: "B°", notes: "B - D - F" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "C Minor", relative: "A Minor" },
    "G Major": { chords: [{ name: "G", notes: "G - B - D" },{ name: "Am", notes: "A - C - E" },{ name: "Bm", notes: "B - D - F#" },{ name: "C", notes: "C - E - G" },{ name: "D", notes: "D - F# - A" },{ name: "Em", notes: "E - G - B" },{ name: "F#°",notes: "F# - A - C" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "G Minor", relative: "E Minor" },
    "D Major": { chords: [{ name: "D", notes: "D - F# - A" },{ name: "Em", notes: "E - G - B" },{ name: "F#m",notes: "F# - A - C#" },{ name: "G", notes: "G - B - D" },{ name: "A", notes: "A - C# - E" },{ name: "Bm", notes: "B - D - F#" },{ name: "C#°",notes: "C# - E - G" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "D Minor", relative: "B Minor" },
    "A Major": { chords: [{ name: "A", notes: "A - C# - E" },{ name: "Bm", notes: "B - D - F#" },{ name: "C#m",notes: "C# - E - G#" },{ name: "D", notes: "D - F# - A" },{ name: "E", notes: "E - G# - B" },{ name: "F#m",notes: "F# - A - C#" },{ name: "G#°",notes: "G# - B - D" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "A Minor", relative: "F# Minor" },
    "E Major": { chords: [{ name: "E", notes: "E - G# - B" },{ name: "F#m",notes: "F# - A - C#" },{ name: "G#m",notes: "G# - B - D#" },{ name: "A", notes: "A - C# - E" },{ name: "B", notes: "B - D# - F#" },{ name: "C#m",notes: "C# - E - G#" },{ name: "D#°",notes: "D# - F# - A" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "E Minor", relative: "C# Minor" },
    "B Major": { chords: [{ name: "B", notes: "B - D# - F#" },{ name: "C#m",notes: "C# - E - G#" },{ name: "D#m",notes: "D# - F# - A#" },{ name: "E", notes: "E - G# - B" },{ name: "F#", notes: "F# - A# - C#" },{ name: "G#m",notes: "G# - B - D#" },{ name: "A#°",notes: "A# - C# - E" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "B Minor", relative: "G# Minor" },
    "F# Major": { chords: [{ name: "F#", notes: "F# - A# - C#" },{ name: "G#m",notes: "G# - B - D#" },{ name: "A#m",notes: "A# - C# - E#" },{ name: "B", notes: "B - D# - F#" },{ name: "C#", notes: "C# - E# - G#" },{ name: "D#m",notes: "D# - F# - A#" },{ name: "E#°",notes: "E# - G# - B" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "F# Minor", relative: "D# Minor" },
    "Gb Major": { chords: [{ name: "Gb", notes: "Gb - Bb - Db" },{ name: "Abm",notes: "Ab - Cb - Eb" },{ name: "Bbm",notes: "Bb - Db - F" },{ name: "Cb", notes: "Cb - Eb - Gb" },{ name: "Db", notes: "Db - F - Ab" },{ name: "Ebm",notes: "Eb - Gb - Bb" },{ name: "F°", notes: "F - Ab - Cb" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "Gb Minor", relative: "Eb Minor" },
    "Db Major": { chords: [{ name: "Db", notes: "Db - F - Ab" },{ name: "Ebm",notes: "Eb - Gb - Bb" },{ name: "Fm", notes: "F - Ab - C" },{ name: "Gb", notes: "Gb - Bb - Db" },{ name: "Ab", notes: "Ab - C - Eb" },{ name: "Bbm",notes: "Bb - Db - F" },{ name: "C°", notes: "C - Eb - Gb" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "Db Minor", relative: "Bb Minor" },
    "Ab Major": { chords: [{ name: "Ab", notes: "Ab - C - Eb" },{ name: "Bbm",notes: "Bb - Db - F" },{ name: "Cm", notes: "C - Eb - G" },{ name: "Db", notes: "Db - F - Ab" },{ name: "Eb", notes: "Eb - G - Bb" },{ name: "Fm", notes: "F - Ab - C" },{ name: "G°", notes: "G - Bb - Db" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "Ab Minor", relative: "F Minor" },
    "Eb Major": { chords: [{ name: "Eb", notes: "Eb - G - Bb" },{ name: "Fm", notes: "F - Ab - C" },{ name: "Gm", notes: "G - Bb - D" },{ name: "Ab", notes: "Ab - C - Eb" },{ name: "Bb", notes: "Bb - D - F" },{ name: "Cm", notes: "C - Eb - G" },{ name: "D°", notes: "D - F - Ab" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "Eb Minor", relative: "C Minor" },
    "Bb Major": { chords: [{ name: "Bb", notes: "Bb - D - F" },{ name: "Cm", notes: "C - Eb - G" },{ name: "Dm", notes: "D - F - A" },{ name: "Eb", notes: "Eb - G - Bb" },{ name: "F", notes: "F - A - C" },{ name: "Gm", notes: "G - Bb - D" },{ name: "A°", notes: "A - C - Eb" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "Bb Minor", relative: "G Minor" },
    "F Major": { chords: [{ name: "F", notes: "F - A - C" },{ name: "Gm", notes: "G - Bb - D" },{ name: "Am", notes: "A - C - E" },{ name: "Bb", notes: "Bb - D - F" },{ name: "C", notes: "C - E - G" },{ name: "Dm", notes: "D - F - A" },{ name: "E°", notes: "E - G - Bb" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "F Minor", relative: "D Minor" },
    "C# Major": { chords: [{ name: "C#", notes: "C# - E# - G#" },{ name: "D#m", notes: "D# - F# - A#" },{ name: "E#m", notes: "E# - G# - B#" },{ name: "F#", notes: "F# - A# - C#" },{ name: "G#", notes: "G# - B# - D#" },{ name: "A#m", notes: "A# - C# - E#" },{ name: "B#°", notes: "B# - D# - F#" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "C# Minor", relative: "A# Minor" },
    "G# Major": { chords: [{ name: "G#", notes: "G# - B# - D#" },{ name: "A#m", notes: "A# - C# - E#" },{ name: "B#m", notes: "B# - D# - Fx" },{ name: "C#", notes: "C# - E# - G#" },{ name: "D#", notes: "D# - Fx - A#" },{ name: "E#m", notes: "E# - G# - B#" },{ name: "Fx°", notes: "Fx - A# - C#" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "G# Minor", relative: "F Minor" },
    "D# Major": { chords: [{ name: "D#", notes: "D# - Fx - A#" },{ name: "E#m", notes: "E# - G# - B#" },{ name: "Fxm", notes: "Fx - A# - Cx" },{ name: "G#", notes: "G# - B# - D#" },{ name: "A#", notes: "A# - Cx - E#" },{ name: "B#m", notes: "B# - D# - Fx" },{ name: "Cx°", notes: "Cx - E# - G#" }], degrees: ["I","ii","iii","IV","V","vi","vii°"], parallel: "D# Minor", relative: "C Minor" },
    "C Minor": { chords: [{ name: "Cm", notes: "C - Eb - G" },{ name: "D°", notes: "D - F - Ab" },{ name: "Eb", notes: "Eb - G - Bb" },{ name: "Fm", notes: "F - Ab - C" },{ name: "Gm", notes: "G - Bb - D" },{ name: "Ab", notes: "Ab - C - Eb" },{ name: "Bb", notes: "Bb - D - F" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "C Major", relative: "Eb Major", harmonicV: { name: "G", notes: "G - B - D" } },
    "G Minor": { chords: [{ name: "Gm", notes: "G - Bb - D" },{ name: "A°", notes: "A - C - Eb" },{ name: "Bb", notes: "Bb - D - F" },{ name: "Cm", notes: "C - Eb - G" },{ name: "Dm", notes: "D - F - A" },{ name: "Eb", notes: "Eb - G - Bb" },{ name: "F", notes: "F - A - C" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "G Major", relative: "Bb Major", harmonicV: { name: "D", notes: "D - F# - A" } },
    "D Minor": { chords: [{ name: "Dm", notes: "D - F - A" },{ name: "E°", notes: "E - G - Bb" },{ name: "F", notes: "F - A - C" },{ name: "Gm", notes: "G - Bb - D" },{ name: "Am", notes: "A - C - E" },{ name: "Bb", notes: "Bb - D - F" },{ name: "C", notes: "C - E - G" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "D Major", relative: "F Major", harmonicV: { name: "A", notes: "A - C# - E" } },
    "A Minor": { chords: [{ name: "Am", notes: "A - C - E" },{ name: "B°", notes: "B - D - F" },{ name: "C", notes: "C - E - G" },{ name: "Dm", notes: "D - F - A" },{ name: "Em", notes: "E - G - B" },{ name: "F", notes: "F - A - C" },{ name: "G", notes: "G - B - D" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "A Major", relative: "C Major", harmonicV: { name: "E", notes: "E - G# - B" } },
    "E Minor": { chords: [{ name: "Em", notes: "E - G - B" },{ name: "F#°",notes: "F# - A - C" },{ name: "G", notes: "G - B - D" },{ name: "Am", notes: "A - C - E" },{ name: "Bm", notes: "B - D - F#" },{ name: "C", notes: "C - E - G" },{ name: "D", notes: "D - F# - A" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "E Major", relative: "G Major", harmonicV: { name: "B", notes: "B - D# - F#" } },
    "B Minor": { chords: [{ name: "Bm", notes: "B - D - F#" },{ name: "C#°",notes: "C# - E - G" },{ name: "D", notes: "D - F# - A" },{ name: "Em", notes: "E - G - B" },{ name: "F#m",notes: "F# - A - C#" },{ name: "G", notes: "G - B - D" },{ name: "A", notes: "A - C# - E" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "B Major", relative: "D Major", harmonicV: { name: "F#", notes: "F# - A# - C#" } },
    "F# Minor": { chords: [{ name: "F#m",notes: "F# - A - C#" },{ name: "G#°",notes: "G# - B - D" },{ name: "A", notes: "A - C# - E" },{ name: "Bm", notes: "B - D - F#" },{ name: "C#m",notes: "C# - E - G#" },{ name: "D", notes: "D - F# - A" },{ name: "E", notes: "E - G# - B" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "F# Major", relative: "A Major", harmonicV: { name: "C#", notes: "C# - E# - G#" } },
    "Gb Minor": { chords: [{ name: "Gbm",notes: "Gb - Bbb - Db" },{ name: "Ab°",notes: "Ab - Cb - Ebb" },{ name: "Bbb",notes: "Bbb - Db - Fb" },{ name: "Cbm",notes: "Cb - Ebb - Gb" },{ name: "Dbm",notes: "Db - Fb - Ab" },{ name: "Ebb",notes: "Ebb - Gb - Bbb" },{ name: "Fb", notes: "Fb - Ab - Cb" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Gb Major", relative: "A Major", harmonicV: { name: "Db", notes: "Db - F - Ab" } },
    "Db Minor": { chords: [{ name: "Dbm",notes: "Db - Fb - Ab" },{ name: "Eb°",notes: "Eb - Gb - Bbb" },{ name: "Fb", notes: "Fb - Ab - Cb" },{ name: "Gbm",notes: "Gb - Bbb - Db" },{ name: "Abm",notes: "Ab - Cb - Eb" },{ name: "Bbb",notes: "Bbb - Db - Fb" },{ name: "Cb", notes: "Cb - Eb - Gb" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Db Major", relative: "E Major", harmonicV: { name: "Ab", notes: "Ab - C - Eb" } },
    "Ab Minor": { chords: [{ name: "Abm",notes: "Ab - Cb - Eb" },{ name: "Bb°",notes: "Bb - Db - Fb" },{ name: "Cb", notes: "Cb - Eb - Gb" },{ name: "Dbm",notes: "Db - Fb - Ab" },{ name: "Ebm",notes: "Eb - Gb - Bb" },{ name: "Fb", notes: "Fb - Ab - Cb" },{ name: "Gb", notes: "Gb - Bb - Db" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Ab Major", relative: "B Major", harmonicV: { name: "Eb", notes: "Eb - G - Bb" } },
    "Eb Minor": { chords: [{ name: "Ebm",notes: "Eb - Gb - Bb" },{ name: "F°", notes: "F - Ab - Cb" },{ name: "Gb", notes: "Gb - Bb - Db" },{ name: "Abm",notes: "Ab - Cb - Eb" },{ name: "Bbm",notes: "Bb - Db - F" },{ name: "Cb", notes: "Cb - Eb - Gb" },{ name: "Db", notes: "Db - F - Ab" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Eb Major", relative: "Gb Major", harmonicV: { name: "Bb", notes: "Bb - D - F" } },
    "Bb Minor": { chords: [{ name: "Bbm",notes: "Bb - Db - F" },{ name: "C°", notes: "C - Eb - Gb" },{ name: "Db", notes: "Db - F - Ab" },{ name: "Ebm",notes: "Eb - Gb - Bb" },{ name: "Fm", notes: "F - Ab - C" },{ name: "Gb", notes: "Gb - Bb - Db" },{ name: "Ab", notes: "Ab - C - Eb" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Bb Major", relative: "Db Major", harmonicV: { name: "F", notes: "F - A - C" } },
    "F Minor": { chords: [{ name: "Fm", notes: "F - Ab - C" },{ name: "G°", notes: "G - Bb - Db" },{ name: "Ab", notes: "Ab - C - Eb" },{ name: "Bbm",notes: "Bb - Db - F" },{ name: "Cm", notes: "C - Eb - G" },{ name: "Db", notes: "Db - F - Ab" },{ name: "Eb", notes: "Eb - G - Bb" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "F Major", relative: "Ab Major", harmonicV: { name: "C", notes: "C - E - G" } },
    "C# Minor": { chords: [{ name: "C#m", notes: "C# - E - G#" },{ name: "D#°", notes: "D# - F# - A" },{ name: "E", notes: "E - G# - B" },{ name: "F#m", notes: "F# - A - C#" },{ name: "G#m", notes: "G# - B - D#" },{ name: "A", notes: "A - C# - E" },{ name: "B", notes: "B - D# - F#" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "C# Major", relative: "E Major", harmonicV: { name: "G#", notes: "G# - B# - D#" } },
    "G# Minor": { chords: [{ name: "G#m", notes: "G# - B - D#" },{ name: "A#°", notes: "A# - C# - E" },{ name: "B", notes: "B - D# - F#" },{ name: "C#m", notes: "C# - E - G#" },{ name: "D#m", notes: "D# - F# - A#" },{ name: "E", notes: "E - G# - B" },{ name: "F#", notes: "F# - A# - C#" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "G# Major", relative: "B Major", harmonicV: { name: "D#", notes: "D# - Fx - A#" } },
    "D# Minor": { chords: [{ name: "D#m", notes: "D# - F# - A#" },{ name: "E#°", notes: "E# - G# - B" },{ name: "F#", notes: "F# - A# - C#" },{ name: "G#m", notes: "G# - B - D#" },{ name: "A#m", notes: "A# - C# - E#" },{ name: "B", notes: "B - D# - F#" },{ name: "C#", notes: "C# - E# - G#" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "D# Major", relative: "F# Major", harmonicV: { name: "A#", notes: "A# - Cx - E#" } },
    "A# Minor": { chords: [{ name: "A#m", notes: "A# - C# - E#" },{ name: "B#°", notes: "B# - D# - F#" },{ name: "C#", notes: "C# - E# - G#" },{ name: "D#m", notes: "D# - F# - A#" },{ name: "E#m", notes: "E# - G# - B#" },{ name: "F#", notes: "F# - A# - C#" },{ name: "G#", notes: "G# - B# - D#" }], degrees: ["i","ii°","III","iv","v","VI","VII"], parallel: "Bb Major", relative: "C# Major", harmonicV: { name: "E#", notes: "E# - Gx - B#" } }
};

const modulationMapHalf = {
    "C Major": "Db Major", "G Major": "Ab Major", "D Major": "Eb Major", "A Major": "Bb Major", "E Major": "F Major", "B Major": "C Major", "F# Major": "G Major", "Gb Major": "G Major", "Db Major": "D Major", "Ab Major": "A Major", "Eb Major": "E Major", "Bb Major": "B Major", "F Major": "Gb Major",
    "C# Major": "D Major", "G# Major": "A Major", "D# Major": "E Major",
    "C Minor": "C# Minor", "G Minor": "G# Minor", "D Minor": "Eb Minor", "A Minor": "Bb Minor", "E Minor": "F Minor", "B Minor": "C Minor", "F# Minor": "G Minor", "Gb Minor": "G Minor", "Db Minor": "D Minor", "Ab Minor": "A Minor", "Eb Minor": "E Minor", "Bb Minor": "B Minor", "F Minor": "F# Minor",
    "C# Minor": "D Minor", "G# Minor": "A Minor", "D# Minor": "E Minor", "A# Minor": "B Minor"
};

const modulationMapWhole = {
    "C Major": "D Major", "G Major": "A Major", "D Major": "E Major", "A Major": "B Major", "E Major": "F# Major", "B Major": "Db Major", "F# Major": "G# Major", "Gb Major": "Ab Major", "Db Major": "Eb Major", "Ab Major": "Bb Major", "Eb Major": "F Major", "Bb Major": "C Major", "F Major": "G Major",
    "C# Major": "D# Major", "G# Major": "Bb Major", "D# Major": "F Major",
    "C Minor": "D Minor", "G Minor": "A Minor", "D Minor": "E Minor", "A Minor": "B Minor", "E Minor": "F# Minor", "B Minor": "C# Minor", "F# Minor": "G# Minor", "Gb Minor": "Ab Minor", "Db Minor": "Eb Minor", "Ab Minor": "Bb Minor", "Eb Minor": "F Minor", "Bb Minor": "C Minor", "F Minor": "G Minor",
    "C# Minor": "D# Minor", "G# Minor": "A# Minor", "D# Minor": "F Minor", "A# Minor": "C Minor"
};

function shortKeyName(key) {
    if (!key) return '-';
    return key.replace(' Major', ' Maj').replace(' Minor', 'm');
}

function safeKey(key) {
    return musicData[key] ? key : 'C Major';
}

/* ---------------------------------------------------------
   Etumerkistön piirtäminen
   - Viivaston leveys on aina sama (7 merkin paikkaa)
   - Yli 7 merkkiä: ensimmäiset merkit muuttuvat kaksoisennusmerkeiksi
     (G# Major 8 = Fx, D# Major 9 = Fx Cx, Db Minor 8 = Bbb, Gb Minor 9 = Bbb Ebb)
   --------------------------------------------------------- */
function renderKeySignature(container, key) {
    if (!container) return;
    const sig      = KEY_SIGNATURES[key] || { type: 'none', count: 0 };
    const isSharp  = sig.type === 'sharp';
    const pos      = isSharp ? SHARP_POS : FLAT_POS;
    const count    = sig.count || 0;
    const used     = Math.min(count, 7);
    const doubles  = Math.max(0, count - 7);
    const spacing  = 18;
    const width    = 12 + 7 * spacing + 8;
    const yForStep = function(step) { return 12 + (8 - step) * 4; };
    // "central" keskittää glyyfin laatikon viivalle/välille. ♭-merkin nuottipää
    // (bowl) on laatikon keskikohtaa alempana, joten bemolleja nostetaan hieman.
    const textAttr = 'font-family="serif" fill="#1f2937" text-anchor="middle" dominant-baseline="central"';
    const flatLift = 3.5;
    // Kaksoisylennys on hieman tavallista ♯-merkkiä pienempi (n. 1,5 viivaväliä).
    const doubleSharpHalfW  = 4;
    const doubleSharpHalfH  = 5.5;
    const doubleSharpStroke = 1.8;

    let svg = '<svg viewBox="0 -4 ' + width + ' 60" preserveAspectRatio="xMinYMid meet" xmlns="http://www.w3.org/2000/svg">';

    [12, 20, 28, 36, 44].forEach(function(y) {
        svg += '<line x1="0" y1="' + y + '" x2="' + width + '" y2="' + y + '" stroke="#4b5563" stroke-width="1"/>';
    });

    for (let i = 0; i < used; i++) {
        const x        = 12 + i * spacing;
        const yMid     = yForStep(pos[i]);
        const y        = isSharp ? yMid : yMid - flatLift;
        const isDouble = i < doubles;

        if (isDouble && isSharp) {
            // Kaksoisylennys (x) piirretään viivoilla, ei fontin merkillä
            svg += '<path d="M' + (x - doubleSharpHalfW) + ' ' + (yMid - doubleSharpHalfH) +
                   ' L' + (x + doubleSharpHalfW) + ' ' + (yMid + doubleSharpHalfH) +
                   ' M' + (x + doubleSharpHalfW) + ' ' + (yMid - doubleSharpHalfH) +
                   ' L' + (x - doubleSharpHalfW) + ' ' + (yMid + doubleSharpHalfH) +
                   '" stroke="#1f2937" stroke-width="' + doubleSharpStroke + '" stroke-linecap="round"/>';
        } else if (isDouble) {
            // Kaksoisalennus (bb)
            svg += '<text x="' + (x - 4) + '" y="' + y + '" font-size="20" ' + textAttr + '>♭</text>';
            svg += '<text x="' + (x + 4) + '" y="' + y + '" font-size="20" ' + textAttr + '>♭</text>';
        } else {
            svg += '<text x="' + x + '" y="' + y + '" font-size="20" ' + textAttr + '>' + (isSharp ? '♯' : '♭') + '</text>';
        }
    }

    svg += '</svg>';
    container.innerHTML = svg;
}

function renderChords(containerId, chords, degrees, applyHarmonicV, harmonicV) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    if (!chords || !degrees) {
        container.innerHTML = '<div class="chord-item"><span class="chord-name">–</span></div>';
        return;
    }
    const harmonicEl  = document.getElementById('harmonicCheck');
    const useHarmonic = harmonicEl ? harmonicEl.checked : false;
    chords.forEach(function(chord, index) {
        const isDominant      = (index === 4);
        const useHarmonicHere = useHarmonic && applyHarmonicV && isDominant && harmonicV;
        const chordName  = useHarmonicHere ? harmonicV.name  : chord.name;
        const chordNotes = useHarmonicHere ? harmonicV.notes : chord.notes;
        const degreeText = useHarmonicHere ? 'V' : (degrees[index] || '');
        const item = document.createElement('div');
        item.className = 'chord-item' + (useHarmonicHere ? ' modified' : '');
        item.innerHTML = '<span class="degree">' + degreeText + '</span>' +
                         '<span class="chord-name">' + chordName + '</span>' +
                         '<span class="chord-notes">' + chordNotes + '</span>';
        container.appendChild(item);
    });
}

const selectElement = document.getElementById('keySelect');
const halfStepEl    = document.getElementById('modHalfStep');
const wholeStepEl   = document.getElementById('modWholeStep');

if (selectElement) {
    Object.keys(musicData).forEach(function(key) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key;
        selectElement.appendChild(option);
    });
}

function toggleModOptions() {
    const container = document.getElementById('modOptionsContainer');
    const check = document.getElementById('modulationCheck');
    if (container) container.style.display = (check && check.checked) ? 'flex' : 'none';
    updateDisplay();
}

// Puoliaskel ja kokoaskel eivät voi olla yhtä aikaa päällä
if (halfStepEl) {
    halfStepEl.addEventListener('change', function() {
        if (this.checked && wholeStepEl) wholeStepEl.checked = false;
        updateDisplay();
    });
}
if (wholeStepEl) {
    wholeStepEl.addEventListener('change', function() {
        if (this.checked && halfStepEl) halfStepEl.checked = false;
        updateDisplay();
    });
}

function updateDisplay() {
    const key        = selectElement ? selectElement.value : '';
    const results    = document.getElementById('resultsSection');
    const modSection = document.getElementById('modulationSection');
    const modCard    = document.getElementById('modulationCard');
    const modCheck   = document.getElementById('modulationCheck');
    const modOn      = modCheck ? modCheck.checked : false;

    document.body.classList.toggle('mod-on', modOn);

    if (!key || !musicData[key]) {
        if (results) results.style.display = 'none';
        if (modSection) modSection.style.display = 'none';
        if (modCard) modCard.style.display = 'none';
        return;
    }

    const data = musicData[key];

    // Valittu sävellaji
    document.getElementById('mainKeyName').textContent = key;
    renderKeySignature(document.getElementById('mainKeySigWrap'), key);
    renderChords('mainChords', data.chords, data.degrees, true, data.harmonicV);

    // Rinnakkaissävellaji
    const parKey  = safeKey(data.parallel);
    const parData = musicData[parKey];
    document.getElementById('parallelKeyName').textContent = parKey;
    renderKeySignature(document.getElementById('parallelKeySigWrap'), parKey);
    renderChords('parallelChords', parData.chords, parData.degrees, true, parData.harmonicV);

    // Sukulaissävellaji
    const relKey  = safeKey(data.relative);
    const relData = musicData[relKey];
    document.getElementById('relativeKeyName').textContent = relKey;
    renderKeySignature(document.getElementById('relativeKeySigWrap'), relKey);
    renderChords('relativeChords', relData.chords, relData.degrees, true, relData.harmonicV);

    if (results) results.style.display = '';

    // Modulaatio pois päältä
    if (!modOn) {
        if (modSection) modSection.style.display = 'none';
        if (modCard) modCard.style.display = 'none';
        return;
    }

    const useWhole  = wholeStepEl && wholeStepEl.checked;
    const map       = useWhole ? modulationMapWhole : modulationMapHalf;
    const targetKey = map[key];

    if (!targetKey || !musicData[targetKey]) {
        if (modSection) modSection.style.display = 'none';
        if (modCard) modCard.style.display = 'none';
        return;
    }

    const targetData = musicData[targetKey];

    // Otsikko seuraa valittua askelta
    const heading = modSection ? modSection.querySelector('h3') : null;
    if (heading) {
        heading.textContent = '🚀 Biisin lopun modulaatio (' +
            (useWhole ? 'Kokosävelaskel' : 'Puoliaskel') + ' ylöspäin) & paluu';
    }

    // Modulaatiosävellaji-kortti
    document.getElementById('modulationCardName').textContent = targetKey;
    renderKeySignature(document.getElementById('modulationKeySigWrap'), targetKey);
    renderChords('modulationChords', targetData.chords, targetData.degrees, true, targetData.harmonicV);
    if (modCard) modCard.style.display = 'flex';

    // Siltasointu = uuden sävellajin dominantti (duuri-V).
    // Mollissa käytetään harmonisen mollin duuri-V:tä. Toimii sekä puoli- että kokoaskeleella.
    const pivot = targetData.harmonicV ? targetData.harmonicV : targetData.chords[4];

    // Paluusointu = alkuperäisen sävellajin dominantti (V)
    const returnChord = data.harmonicV ? data.harmonicV : data.chords[4];

    document.getElementById('modCurrentKey').textContent = shortKeyName(key);
    document.getElementById('modPivotChord').textContent = pivot.name;
    document.getElementById('modPivotNotes').textContent = pivot.notes;
    document.getElementById('modTargetKey').textContent  = shortKeyName(targetKey);

    document.getElementById('modReturnStartKey').textContent  = shortKeyName(targetKey);
    document.getElementById('modReturnChord').textContent     = returnChord.name;
    document.getElementById('modReturnNotes').textContent     = returnChord.notes;
    document.getElementById('modReturnTargetKey').textContent = shortKeyName(key);

    if (modSection) modSection.style.display = 'block';
}
