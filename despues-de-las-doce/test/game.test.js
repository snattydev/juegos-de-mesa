"use strict";

// Validación del mazo y la lógica pura de «Después de las doce».
// Corre con: node test/game.test.js  (sin dependencias)

global.window = {};
require("../data/cards.js");
require("../assets/app.js");

const data = global.window.DESPUES_DATA;
const logic = global.window.DESPUES_LOGIC;
const cards = data.cards;
const finalCards = data.finalCards;

let failures = 0;
let checks = 0;

function check(name, ok, detail) {
  checks += 1;
  if (!ok) {
    failures += 1;
    console.error("✗ " + name + (detail ? " — " + detail : ""));
  } else {
    console.log("✓ " + name);
  }
}

const INTENSITIES = Object.keys(data.intensities);
const TYPES = Object.keys(data.types);
const AUDIENCES = Object.keys(data.audiences);

// Normaliza para comparar: minúsculas, sin acentos ni puntuación.
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 1. Total exacto
check("216 cartas en total", cards.length === 216, "hay " + cards.length);

// 2. Por intensidad: 72 cartas, 24 por tipo, y 8 por audiencia en cada
//    combinación (intensidad, tipo) — 8 + 8 + 8 = 24.
INTENSITIES.forEach((intensity) => {
  const byIntensity = cards.filter((c) => c.intensity === intensity);
  check(
    intensity + " tiene 72 cartas",
    byIntensity.length === 72,
    "hay " + byIntensity.length
  );

  TYPES.forEach((type) => {
    const bucket = byIntensity.filter((c) => c.type === type);
    check(intensity + "/" + type + " tiene 24", bucket.length === 24, "hay " + bucket.length);

    AUDIENCES.forEach((audience) => {
      const n = bucket.filter((c) => c.audience === audience).length;
      check(
        intensity + "/" + type + "/" + audience + " tiene 8",
        n === 8,
        "hay " + n
      );
    });
  });
});

// 3. Cero duplicados normalizados (minúsculas, sin acentos ni puntuación)
const seen = new Map();
const dups = new Set();
cards.forEach((c) => {
  const key = normalize(c.text);
  if (seen.has(key)) dups.add(c.text);
  seen.set(key, c.text);
});
check(
  "cero duplicados normalizados de texto",
  dups.size === 0,
  dups.size > 0 ? "duplicados: " + Array.from(dups).join(" | ") : ""
);

// 4. IDs únicos y campos válidos
const ids = new Set(cards.map((c) => c.id));
check("ids únicos", ids.size === cards.length);

let badField = 0;
cards.forEach((c) => {
  if (!INTENSITIES.includes(c.intensity)) badField += 1;
  if (!TYPES.includes(c.type)) badField += 1;
  if (!AUDIENCES.includes(c.audience)) badField += 1;
  if (typeof c.text !== "string" || c.text.trim() === "") badField += 1;
});
check("campos válidos y texto no vacío en todas", badField === 0, badField + " con problema");

// 5. Sin placeholders/plantillas
const withPlaceholder = cards.filter((c) => c.text.indexOf("{") !== -1 || c.text.indexOf("}") !== -1).length;
check("sin plantillas con placeholders", withPlaceholder === 0);

// 6. Topes de cliché en todo el mazo
const fantasiaCount = cards.filter((c) => normalize(c.text).includes("fantasia")).length;
const alOidoCount = cards.filter((c) => normalize(c.text).includes("al oido")).length;
check("«fantasía» aparece 12 veces o menos", fantasiaCount <= 12, "aparece " + fantasiaCount);
check("«al oído» aparece 10 veces o menos", alOidoCount <= 10, "aparece " + alOidoCount);

// 7. El filtro por modo nunca deja un mazo vacío
INTENSITIES.forEach((intensity) => {
  ["duo", "group"].forEach((mode) => {
    const allowed = mode === "duo" ? { solo: true, ambos: true } : { grupo: true, ambos: true };
    const filtered = cards.filter((c) => c.intensity === intensity && allowed[c.audience]);
    check(
      "filtro " + mode + "/" + intensity + " no queda vacío",
      filtered.length > 0,
      "hay " + filtered.length
    );
  });
});

// 8. Hay una carta final por intensidad, y habla en el idioma del modo:
//    la versión de pareja no puede mandar a "elegir a alguien del grupo",
//    y la versión de grupo no puede ser el mismo texto que la de pareja.
INTENSITIES.forEach((intensity) => {
  const final = finalCards[intensity];
  check("carta final para " + intensity, Boolean(final), final ? "" : "falta");

  ["solo", "grupo"].forEach((mode) => {
    check(
      "carta final " + intensity + "/" + mode + " con texto",
      Boolean(final && typeof final[mode] === "string" && final[mode].trim() !== ""),
      final && final[mode] ? "" : "falta o vacía"
    );
  });

  const solo = (final && final.solo) || "";
  const grupo = (final && final.grupo) || "";
  check(
    "carta final " + intensity + "/solo no manda a elegir a nadie",
    !/eleg[ií] a alguien|del grupo|de la ronda/i.test(solo),
    solo ? "dice: " + solo : ""
  );
  check(
    "carta final " + intensity + " distingue pareja de grupo",
    solo !== grupo,
    solo === grupo ? "son iguales: " + solo : ""
  );
});

// 9. Ninguna carta elegible en pareja puede pedir una dinámica de grupo.
//    "elegí a alguien", "la persona que elijas", "preguntale a alguien",
//    "alguien de acá", "de esta mesa", "de la ronda", "la persona de al
//    lado", "alguien presente" o "a quien más te atrae" necesitan tres
//    personas o más.
const groupMechanics =
  /eleg[ií] a alguien|persona que elijas|preguntale a alguien|alguien de ac[áa]|a qui[eé]n m[áa]s te atrae|alguien del grupo|de esta mesa|de la ronda|persona de al lado|alguien presente/i;

["solo", "ambos"].forEach((audience) => {
  const leaked = cards.filter((c) => c.audience === audience && groupMechanics.test(c.text));
  check(
    "cartas " + audience + " sin dinámica de grupo",
    leaked.length === 0,
    leaked.map((c) => c.text).join(" | ")
  );
});

// 10. Las cartas de grupo sí piden interacción con el grupo.
["grupo"].forEach((audience) => {
  const withoutGroup = cards.filter(
    (c) => c.audience === audience && !/alguien|grupo|cada uno|entre ustedes|delante de todos/i.test(c.text)
  );
  check(
    "cartas " + audience + " mencionan al grupo",
    withoutGroup.length === 0,
    withoutGroup.map((c) => c.text).join(" | ")
  );
});

// 11. Lógica pura (DESPUES_LOGIC)
check("DESPUES_LOGIC expone funciones puras", Boolean(logic && typeof logic.filterCards === "function"));

INTENSITIES.forEach((intensity) => {
  const duoDeck = logic.filterCards(cards, "duo", intensity);
  const groupDeck = logic.filterCards(cards, "group", intensity);
  check(
    "filterCards duo/" + intensity + " solo incluye solo o ambos",
    duoDeck.length > 0 && duoDeck.every((c) => c.intensity === intensity && (c.audience === "solo" || c.audience === "ambos"))
  );
  check(
    "filterCards group/" + intensity + " solo incluye grupo o ambos",
    groupDeck.length > 0 && groupDeck.every((c) => c.intensity === intensity && (c.audience === "grupo" || c.audience === "ambos"))
  );
});

check("nextTension suma 10 en cumplida y hace tope en 100", (
  logic.nextTension(0, "cumplida") === 10 &&
  logic.nextTension(95, "cumplida") === 100 &&
  logic.nextTension(40, "pasala") === 40 &&
  logic.nextTension(40, "otra") === 40
));

const finalPreviaDuo = logic.finalCardFor(finalCards, "previa", "duo");
const finalPreviaGroup = logic.finalCardFor(finalCards, "previa", "group");
check(
  "finalCardFor elige la variante según el modo",
  Boolean(finalPreviaDuo && finalPreviaGroup && finalPreviaDuo.text === finalCards.previa.solo && finalPreviaGroup.text === finalCards.previa.grupo)
);

const sample = [1, 2, 3, 4, 5];
const sampleBefore = sample.slice();
const shuffled = logic.shuffle(sample, () => 0.42);
check(
  "shuffle no muta el original y conserva los elementos",
  sample.join(",") === sampleBefore.join(",") &&
  shuffled.slice().sort().join(",") === sampleBefore.slice().sort().join(",")
);

console.log("\n" + checks + " chequeos, " + failures + " fallas.");

if (failures > 0) {
  process.exit(1);
}
