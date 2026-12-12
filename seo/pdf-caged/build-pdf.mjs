// Remplit seo/pdf-caged/index.html : sprite des cartes (inline, pour que Roboto Flex se charge) + manche « Do partout ».
// Usage (depuis guitarflow/) : node seo/pdf-caged/build-pdf.mjs .
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
const html = path.join(root, "seo/pdf-caged/index.html");
const cardsDir = path.join(root, "public/visuelles-cartes");

const cards = {
  "int-C": "CAGED-INTERVALLES_C", "int-A": "CAGED-INTERVALLES_A", "int-G": "CAGED-INTERVALLES_G",
  "int-E": "CAGED-INTERVALLES_E", "int-D": "CAGED-INTERVALLES_D",
  "not-C": "CAGED-NOTES_C", "not-A": "CAGED-NOTES_A", "not-G": "CAGED-NOTES_G",
  "not-E": "CAGED-NOTES_E", "not-D": "CAGED-NOTES_D",
  "deck-1": "RYTHME_TRIOLET", "deck-2": "CAGED-INTERVALLES_Cmaj7", "deck-3": "CONTRAINTE_PREMIER-JET-FINAL",
};

function toSymbol(id, file) {
  let svg = fs.readFileSync(path.join(cardsDir, file + ".svg"), "utf8").trim();
  const vb = (svg.match(/^<svg[^>]*viewBox="([^"]+)"/) || [])[1];
  if (!vb) throw new Error("viewBox manquant : " + file);
  // Préfixe les id internes pour éviter toute collision entre cartes
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  for (const x of ids) {
    const esc = x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    svg = svg
      .replace(new RegExp(`id="${esc}"`, "g"), `id="${id}-${x}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, "g"), `url(#${id}-${x})`)
      .replace(new RegExp(`href="#${esc}"`, "g"), `href="#${id}-${x}"`);
  }
  svg = svg.replace(/^<svg[^>]*>/, `<symbol id="${id}" viewBox="${vb}"><g fill="none">`).replace(/<\/svg>$/, "</g></symbol>");
  return `<!-- ${file}.svg -->\n${svg}`;
}

const sprite =
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="0" height="0" style="position:absolute" aria-hidden="true">\n` +
  Object.entries(cards).map(([id, f]) => toSymbol(id, f)).join("\n") +
  `\n</svg>`;

// ---- Manche : tous les Do jusqu'à la case 15, et les 5 zones CAGED ----
const W = 1000, NUT = 92, END = 984, FRETS = 15;
const fw = (END - NUT) / FRETS;
const fx = (k) => NUT + k * fw;              // ligne de la frette k
const cx = (f) => NUT + (f - 0.5) * fw;      // centre de la case f
const sy = (s) => 132 + (s - 1) * 24;        // corde 1 (Mi aigu) en haut
const zones = [
  { n: "C", a: 0, b: 3, row: 0 }, { n: "A", a: 3, b: 5, row: 1 }, { n: "G", a: 5, b: 8, row: 0 },
  { n: "E", a: 8, b: 10, row: 1 }, { n: "D", a: 10, b: 13, row: 0 }, { n: "C", a: 12, b: 15, row: 1, again: true },
];
// Do sur chaque corde (Mi aigu=1 … Mi grave=6), cases 1 à 15
const roots = [{ s: 1, f: 8 }, { s: 2, f: 1 }, { s: 2, f: 13 }, { s: 3, f: 5 }, { s: 4, f: 10 }, { s: 5, f: 3 }, { s: 5, f: 15 }, { s: 6, f: 8 }];
const names = { 1: "1 · Mi", 2: "2 · Si", 3: "3 · Sol", 4: "4 · Ré", 5: "5 · La", 6: "6 · Mi" };
let g = `<svg viewBox="0 0 ${W} 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Manche de guitare, cases 0 à 15 : tous les Do, et les cinq formes C, A, G, E, D qui se suivent">`;
for (const z of zones) {
  const x1 = z.a === 0 ? NUT - 22 : fx(z.a - 1) + 3, x2 = fx(z.b) - 3, y = z.row === 0 ? 18 : 60;
  const fill = z.again ? "#6B6860" : "#1C1B18";
  g += `<rect x="${x1.toFixed(1)}" y="${y}" width="${(x2 - x1).toFixed(1)}" height="32" rx="6" fill="${fill}"/>`;
  g += `<text x="${(x1 + 12).toFixed(1)}" y="${y + 21}" font-size="15" font-weight="700" fill="#fff">${z.n}</text>`;
  g += `<text x="${(x2 - 10).toFixed(1)}" y="${y + 21}" font-size="12" fill="#fff" text-anchor="end">${z.a}–${z.b}</text>`;
}
// repères de case
for (const k of [3, 5, 7, 9, 15]) g += `<circle cx="${cx(k).toFixed(1)}" cy="${(sy(3) + sy(4)) / 2}" r="5" fill="#DCD9D0"/>`;
g += `<circle cx="${cx(12).toFixed(1)}" cy="${(sy(2) + sy(3)) / 2}" r="5" fill="#DCD9D0"/><circle cx="${cx(12).toFixed(1)}" cy="${(sy(4) + sy(5)) / 2}" r="5" fill="#DCD9D0"/>`;
// frettes, sillet, cordes
for (let k = 1; k <= FRETS; k++) g += `<line x1="${fx(k).toFixed(1)}" y1="${sy(1)}" x2="${fx(k).toFixed(1)}" y2="${sy(6)}" stroke="#BFBBB0" stroke-width="1.5"/>`;
g += `<rect x="${NUT - 4}" y="${sy(1) - 2}" width="5" height="${sy(6) - sy(1) + 4}" fill="#1C1B18"/>`;
for (let s = 1; s <= 6; s++) {
  g += `<line x1="${NUT}" y1="${sy(s)}" x2="${END}" y2="${sy(s)}" stroke="#6B6860" stroke-width="${0.8 + s * 0.25}"/>`;
  g += `<text x="${NUT - 14}" y="${sy(s) + 4}" font-size="11" fill="#6B6860" text-anchor="end">${names[s]}</text>`;
}
// numéros de case
for (let k = 1; k <= FRETS; k++) g += `<text x="${cx(k).toFixed(1)}" y="${sy(6) + 30}" font-size="11" fill="#6B6860" text-anchor="middle">${k}</text>`;
// les Do
for (const r of roots) {
  g += `<circle cx="${cx(r.f).toFixed(1)}" cy="${sy(r.s)}" r="10.5" fill="#475569"/>`;
  g += `<text x="${cx(r.f).toFixed(1)}" y="${sy(r.s) + 4}" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">C</text>`;
}
g += `</svg>`;

let out = fs.readFileSync(html, "utf8");
out = out.replace(/<!-- sprite:début[^>]*-->[\s\S]*?<!-- sprite:fin -->/, (m) => m.split("\n")[0] + "\n" + sprite + "\n<!-- sprite:fin -->");
out = out.replace(/<!-- manche:début \(généré\) -->[\s\S]*?<!-- manche:fin -->/, `<!-- manche:début (généré) -->\n    ${g}\n    <!-- manche:fin -->`);
fs.writeFileSync(html, out);
console.log("OK", Object.keys(cards).length, "cartes,", roots.length, "Do sur le manche");
