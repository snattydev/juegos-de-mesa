#!/usr/bin/env node
"use strict";

/**
 * Chequeos de coherencia del repo.
 *
 * Verifica estructura, descubrimiento en shared/games.js, assets compartidos,
 * links de README/AGENTS, conteos contra los datasets, coherencia de contenido,
 * sintaxis JS y ejecución de todas las suites de tests.
 *
 * Uso:  node test/checks.js
 * Sale con código 1 si algo falla.
 */

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
let fallas = 0;
let chequeos = 0;

function ok(cond, mensaje, detalle) {
  chequeos++;
  if (cond) return true;
  fallas++;
  console.log(`  FALLA  ${mensaje}${detalle ? `  (${detalle})` : ""}`);
  return false;
}

function leer(p) {
  return fs.readFileSync(p, "utf8");
}

function primeraFrase(texto, termino) {
  const linea = texto.split("\n").find((l) => l.includes(termino));
  return linea ? linea.trim().slice(0, 80) : `no menciona "${termino}"`;
}

const CATALOG = require(path.join(ROOT, "shared", "games.js"));
const JUEGOS = CATALOG.games;

/* ---------- 1. estructura y descubrimiento ---------- */

console.log("\n1. Estructura y descubrimiento");

const ROOT_IGNORE_DIRS = new Set([
  ".git",
  ".vercel",
  ".githooks",
  "node_modules",
  "shared",
  "test",
  "scripts"
]);

const declaredSlugs = new Set(JUEGOS.map((g) => g.slug));
for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!entry.isDirectory() || ROOT_IGNORE_DIRS.has(entry.name)) continue;
  ok(declaredSlugs.has(entry.name), `carpeta raíz declarada en shared/games.js: ${entry.name}/`);
}

const ROOT_FILES = [
  "AGENTS.md",
  "CLAUDE.md",
  "CONTRIBUTING.md",
  "README.md",
  "index.html",
  "vercel.json",
  ".editorconfig",
  "shared/games.js",
  "shared/theme.js",
  "shared/adult.js",
  "shared/chrome.css",
  "shared/chrome.js",
  "scripts/serve.js",
  "manifest.webmanifest",
  "sw.js",
  ".githooks/commit-msg",
  ".githooks/pre-commit",
  "test/shared.test.js"
];

for (const rel of ROOT_FILES) {
  ok(fs.existsSync(path.join(ROOT, rel)), `archivo raíz existe: ${rel}`);
}

for (const juego of JUEGOS) {
  const dir = path.join(ROOT, juego.slug);
  ok(fs.existsSync(dir), `${juego.slug}/ existe`);
  ok(fs.existsSync(path.join(dir, "index.html")), `${juego.slug}/index.html existe`);
  ok(fs.existsSync(path.join(dir, "README.md")), `${juego.slug}/README.md existe`);
  ok(fs.existsSync(path.join(dir, "AGENTS.md")), `${juego.slug}/AGENTS.md existe`);
  ok(fs.existsSync(path.join(dir, "assets", "app.js")), `${juego.slug}/assets/app.js existe`);
  ok(fs.existsSync(path.join(dir, "assets", "styles.css")), `${juego.slug}/assets/styles.css existe`);
  ok(fs.existsSync(path.join(dir, "data")), `${juego.slug}/data/ existe`);
  ok(fs.existsSync(path.join(dir, juego.dataFile)), `${juego.slug}/${juego.dataFile} existe`);
  ok(fs.existsSync(path.join(dir, "test", "game.test.js")), `${juego.slug}/test/game.test.js existe`);
}

/* ---------- 2. índice y assets compartidos ---------- */

console.log("\n2. Índice y assets compartidos");

const CREDIT_HTML = '<p class="credit">Proyecto hobby hecho con amor por <strong>snatty</strong>.</p>';
const htmlIndice = leer(path.join(ROOT, "index.html"));

ok(/<html[^>]*\blang="es-AR"/.test(htmlIndice), 'index.html declara lang="es-AR"');
ok(/<html[^>]*\bdata-page="hub"/.test(htmlIndice), 'index.html declara data-page="hub"');
ok(htmlIndice.includes("shared/theme.js"), "index.html carga shared/theme.js");
ok(htmlIndice.includes("shared/adult.js"), "index.html carga shared/adult.js");
ok(htmlIndice.includes("shared/chrome.css"), "index.html carga shared/chrome.css");
ok(htmlIndice.includes("shared/games.js"), "index.html carga shared/games.js");
ok(htmlIndice.includes("shared/chrome.js"), "index.html carga shared/chrome.js");
ok(htmlIndice.includes("manifest.webmanifest"), "index.html incluye manifest.webmanifest");
ok(htmlIndice.includes("shared/icons/apple-touch-icon.png"), "index.html incluye shared/icons/apple-touch-icon.png");
ok(htmlIndice.includes('id="gamesGrid"'), "index.html declara #gamesGrid");
ok(htmlIndice.includes('id="introDialog"'), "index.html declara #introDialog");
ok(htmlIndice.includes('id="adultToggle"'), "index.html declara #adultToggle");
ok(htmlIndice.includes('id="adultDialog"'), "index.html declara #adultDialog");
ok(htmlIndice.includes(CREDIT_HTML), "index.html tiene el footer credit exacto");

const ADULT_GATED_GAMES = new Set(["botella", "yo-nunca", "mas-probable", "despues-de-las-doce", "hdp"]);

for (const juego of JUEGOS) {
  const dir = path.join(ROOT, juego.slug);
  const html = leer(path.join(dir, "index.html"));

  const scriptRefs = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const styleRefs = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
  const localRefs = [...scriptRefs, ...styleRefs].filter(
    (ref) => !/^(https?:|data:)/.test(ref)
  );

  for (const ref of localRefs) {
    ok(fs.existsSync(path.resolve(dir, ref)), `${juego.slug}/index.html ref responde: ${ref}`);
  }

  ok(html.includes("../shared/chrome.css"), `${juego.slug}: carga ../shared/chrome.css`);
  ok(html.includes("../shared/chrome.js"), `${juego.slug}: carga ../shared/chrome.js`);
  if (ADULT_GATED_GAMES.has(juego.slug)) {
    ok(html.includes("../shared/adult.js"), `${juego.slug}: carga ../shared/adult.js`);
  }

  if (juego.darkOnly) {
    ok(
      /<html[^>]*\bdata-theme-mode="dark-only"/.test(html),
      `${juego.slug}: declara data-theme-mode="dark-only"`
    );
  } else {
    ok(html.includes("../shared/theme.js"), `${juego.slug}: carga ../shared/theme.js`);
    ok(
      !html.includes(`${juego.slug}-theme`),
      `${juego.slug}: no usa clave inline ${juego.slug}-theme`
    );
  }

  ok(!html.includes('id="hub-nav-style"'), `${juego.slug}: sin bloque inline #hub-nav-style`);
  ok(!html.includes('id="hubFab"'), `${juego.slug}: sin botón #hubFab duplicado en HTML`);
  ok(/<html[^>]*\blang="es-AR"/.test(html), `${juego.slug}: declara lang="es-AR"`);
  ok(html.includes('rel="icon"'), `${juego.slug}: tiene favicon`);
  ok(html.includes("../manifest.webmanifest"), `${juego.slug}: incluye ../manifest.webmanifest`);
  ok(html.includes("../shared/icons/apple-touch-icon.png"), `${juego.slug}: incluye ../shared/icons/apple-touch-icon.png`);
  ok(html.includes(CREDIT_HTML), `${juego.slug}: tiene el footer credit exacto`);
  ok(html.includes('id="howDialog"'), `${juego.slug}: tiene diálogo #howDialog`);

  const mains = (html.match(/<main\b/g) || []).length;
  ok(mains === 1, `${juego.slug}: exactamente 1 <main>`, `encontré ${mains}`);
}

// PWA: manifest.webmanifest y sw.js
{
  const manifestPath = path.join(ROOT, "manifest.webmanifest");
  let manifest;
  try {
    manifest = JSON.parse(leer(manifestPath));
    ok(true, "manifest.webmanifest es JSON válido");
  } catch (e) {
    ok(false, "manifest.webmanifest es JSON válido", e.message);
  }

  if (manifest) {
    ok(Boolean(manifest.name), "manifest declara name");
    ok(Boolean(manifest.short_name), "manifest declara short_name");
    ok(Boolean(manifest.start_url), "manifest declara start_url");
    ok(manifest.display === "standalone", 'manifest display === "standalone"');
    ok(Array.isArray(manifest.icons), "manifest.icons es un array");

    if (Array.isArray(manifest.icons)) {
      const has192 = manifest.icons.some(
        (icon) => icon.sizes === "192x192" && (icon.type === "image/png" || /\.png$/i.test(icon.src))
      );
      const has512 = manifest.icons.some(
        (icon) => icon.sizes === "512x512" && (icon.type === "image/png" || /\.png$/i.test(icon.src))
      );
      const hasMaskable = manifest.icons.some(
        (icon) => icon.purpose && icon.purpose.includes("maskable")
      );

      ok(has192, "manifest tiene icono 192x192 PNG");
      ok(has512, "manifest tiene icono 512x512 PNG");
      ok(hasMaskable, "manifest tiene icono maskable");

      for (const icon of manifest.icons) {
        ok(fs.existsSync(path.join(ROOT, icon.src)), `manifest icono existe en disco: ${icon.src}`);
      }
    }
  }

  const swPath = path.join(ROOT, "sw.js");
  const swCode = leer(swPath);
  const matchUrls = swCode.match(/PRECACHE_URLS\s*=\s*\[([\s\S]*?)\]/);
  ok(Boolean(matchUrls), "sw.js define PRECACHE_URLS");

  if (matchUrls) {
    const rawEntries = matchUrls[1];
    const urls = [...rawEntries.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
    ok(urls.length > 0, "sw.js PRECACHE_URLS contiene rutas");

    for (const rel of urls) {
      const targetPath = rel.endsWith("/")
        ? path.join(ROOT, rel, "index.html")
        : path.join(ROOT, rel);
      ok(fs.existsSync(targetPath), `sw.js precache existe en disco: ${rel}`);
    }
  }
}

/* ---------- 3. links de los README y AGENTS ---------- */

console.log("\n3. Links de los README y AGENTS");

const docFiles = [
  path.join(ROOT, "README.md"),
  path.join(ROOT, "CONTRIBUTING.md"),
  path.join(ROOT, "AGENTS.md"),
  path.join(ROOT, "CLAUDE.md")
];
for (const juego of JUEGOS) {
  docFiles.push(path.join(ROOT, juego.slug, "README.md"));
  docFiles.push(path.join(ROOT, juego.slug, "AGENTS.md"));
}

for (const docPath of docFiles) {
  const texto = leer(docPath);
  const rel = path.relative(ROOT, docPath);
  const dir = path.dirname(docPath);
  const links = [...texto.matchAll(/\]\(([^)\s]+)\)/g)]
    .map((m) => m[1].split("#")[0])
    .filter((l) => l && !/^(https?:|mailto:|#)/.test(l));

  for (const l of links) {
    ok(fs.existsSync(path.join(dir, l)), `${rel}: link ${l}`);
  }
}

const rootReadme = leer(path.join(ROOT, "README.md"));
for (const juego of JUEGOS) {
  ok(rootReadme.includes(`(${juego.slug}/)`), `README.md enlaza (${juego.slug}/)`);
  const gameReadme = leer(path.join(ROOT, juego.slug, "README.md"));
  ok(
    gameReadme.includes("node test/game.test.js"),
    `${juego.slug}/README.md documenta node test/game.test.js`
  );
}

/* ---------- 4. conteos que los README afirman ---------- */

console.log("\n4. Conteos contra el código");

function conDatosGlobal(archivo, nombreGlobal) {
  const sandbox = { window: {} };
  const codigo = leer(archivo);
  const fn = new Function("window", `${codigo}\nreturn window.${nombreGlobal};`);
  return fn(sandbox.window);
}

// botella: tres mazos de 45
{
  const d = conDatosGlobal(path.join(ROOT, "botella", "data", "questions.js"), "BOTELLA_DECKS");
  const n = Object.keys(d).length;
  ok(n === 3, "botella: 3 mazos", `encontré ${n}`);
  for (const [k, v] of Object.entries(d)) {
    ok(v.questions.length === 45, `botella: ${k} tiene 45`, `encontré ${v.questions.length}`);
  }
  const readme = leer(path.join(ROOT, "botella", "README.md"));
  ok(/45 preguntas/.test(readme), "botella/README dice 45 preguntas", primeraFrase(readme, "pregunta"));
}

// yo-nunca: tres niveles de 120
{
  const d = conDatosGlobal(path.join(ROOT, "yo-nunca", "data", "statements.js"), "YO_NUNCA_DATA");
  for (const [k, v] of Object.entries(d)) {
    ok(Array.isArray(v) && v.length === 120, `yo-nunca: ${k} tiene 120`, `encontré ${v && v.length}`);
  }
  const readme = leer(path.join(ROOT, "yo-nunca", "README.md"));
  ok(/120 frases/.test(readme), "yo-nunca/README dice 120 frases", primeraFrase(readme, "frase"));
  ok(readme.includes("2 a 12"), "yo-nunca/README dice 2 a 12");
}

// mas-probable: tres intensidades de 45 (135 en total)
{
  const d = conDatosGlobal(path.join(ROOT, "mas-probable", "data", "prompts.js"), "MAS_PROBABLE_DATA");
  const niveles = ["suave", "media", "picante"];
  ok(d && typeof d === "object" && !Array.isArray(d), "mas-probable: agrupa consignas por nivel");
  let total = 0;
  for (const lvl of niveles) {
    const prompts = d && d[lvl] && d[lvl].prompts;
    ok(Array.isArray(prompts) && prompts.length === 45, `mas-probable: ${lvl} tiene 45`, `encontré ${prompts && prompts.length}`);
    total += Array.isArray(prompts) ? prompts.length : 0;
  }
  ok(total === 135, "mas-probable: 135 consignas en total", `encontré ${total}`);
  const readme = leer(path.join(ROOT, "mas-probable", "README.md"));
  ok(/45 consignas/.test(readme), "mas-probable/README dice 45 consignas", primeraFrase(readme, "consigna"));
  ok(/135/.test(readme), "mas-probable/README dice 135", primeraFrase(readme, "135"));
  ok(readme.includes("3 a 12"), "mas-probable/README dice 3 a 12");
}

// incomodometro: tres niveles de 40 (120 en total)
{
  const d = conDatosGlobal(path.join(ROOT, "incomodometro", "data", "prompts.js"), "INCOMODOMETRO_DATA");
  const niveles = ["leve", "incomodo", "extremo"];
  ok(d && typeof d === "object" && !Array.isArray(d), "incomodometro: agrupa situaciones por nivel");
  let total = 0;
  for (const lvl of niveles) {
    const prompts = d && d[lvl] && d[lvl].prompts;
    ok(Array.isArray(prompts) && prompts.length === 40, `incomodometro: ${lvl} tiene 40`, `encontré ${prompts && prompts.length}`);
    total += Array.isArray(prompts) ? prompts.length : 0;
  }
  ok(total === 120, "incomodometro: 120 situaciones en total", `encontré ${total}`);
  const readme = leer(path.join(ROOT, "incomodometro", "README.md"));
  ok(/40 situaciones/.test(readme), "incomodometro/README dice 40 situaciones", primeraFrase(readme, "situaciones"));
  ok(/120/.test(readme), "incomodometro/README dice 120", primeraFrase(readme, "120"));
  ok(readme.includes("3 a 12"), "incomodometro/README dice 3 a 12");
}

// en-palabras: cuatro mazos ordenados por nivel (1..4) de 40 preguntas
{
  const d = conDatosGlobal(path.join(ROOT, "en-palabras", "data", "decks.js"), "EN_PALABRAS_DECKS");
  const mazos = Object.keys(d);
  const esperado = ["presentacion", "descomprimir", "perspectiva", "profundidad"];
  ok(mazos.length === 4, "en-palabras: 4 mazos", `encontré ${mazos.length}`);
  ok(mazos.join(",") === esperado.join(","), "en-palabras: ordenados del nivel 1 al 4", mazos.join(","));
  esperado.forEach((k, idx) => {
    const v = d[k];
    const n = (v.questions || v).length;
    ok(v && v.level === idx + 1, `en-palabras: ${k} tiene level=${idx + 1}`, `encontré ${v && v.level}`);
    ok(n === 40, `en-palabras: ${k} tiene 40`, `encontré ${n}`);
  });
  const readme = leer(path.join(ROOT, "en-palabras", "README.md"));
  ok(/40 preguntas/.test(readme), "en-palabras/README dice 40 preguntas", primeraFrase(readme, "preguntas"));
}

// charadas: 4 categorías de 120 (40 por dificultad) + mezcla
{
  const d = conDatosGlobal(path.join(ROOT, "charadas", "data", "words.js"), "CHARADAS_DATA");
  const reales = d.categories.filter((c) => !c.mixed);
  const diffs = (d.difficulties || []).filter((df) => !df.mixed).map((df) => df.id);
  ok(reales.length === 4, "charadas: 4 categorías reales", `encontré ${reales.length}`);
  ok(
    diffs.join(",") === "facil,media,dificil",
    "charadas: dificultades facil, media y dificil",
    diffs.join(",")
  );
  ok(
    Array.isArray(d.difficulties) && d.difficulties.some((df) => df.mixed && df.id === "todas"),
    "charadas: incluye Todas como mixed: true"
  );
  ok(d.items.length === 480, "charadas: 480 items", `encontré ${d.items.length}`);
  for (const cat of reales) {
    for (const diff of diffs) {
      const n = d.items.filter((item) => item.category === cat.id && item.difficulty === diff).length;
      ok(n === 40, `charadas: ${cat.id}/${diff} tiene 40`, `encontré ${n}`);
    }
  }
  const readme = leer(path.join(ROOT, "charadas", "README.md"));
  ok(/480/.test(readme), "charadas/README dice 480", primeraFrase(readme, "480"));
}

// ahorcado: cuatro mazos de 45 (15 por dificultad) + mezcla
{
  const d = conDatosGlobal(path.join(ROOT, "ahorcado", "data", "words.js"), "AHORCADO_DATA");
  const reales = d.categories.filter((c) => !c.mixed);
  const diffs = (d.difficulties || []).filter((df) => !df.mixed).map((df) => df.id);
  ok(reales.length === 4, "ahorcado: 4 mazos reales", `encontré ${reales.length}`);
  ok(
    diffs.join(",") === "facil,media,dificil",
    "ahorcado: dificultades facil, media y dificil",
    diffs.join(",")
  );
  ok(
    Array.isArray(d.difficulties) && d.difficulties.some((df) => df.mixed && df.id === "todas"),
    "ahorcado: incluye Todas como mixed: true"
  );
  ok(d.items.length === 180, "ahorcado: 180 palabras", `encontré ${d.items.length}`);
  for (const cat of reales) {
    const n = d.items.filter((item) => item.category === cat.id).length;
    ok(n === 45, `ahorcado: ${cat.id} tiene 45`, `encontré ${n}`);
    for (const diff of diffs) {
      const dn = d.items.filter((item) => item.category === cat.id && item.difficulty === diff).length;
      ok(dn === 15, `ahorcado: ${cat.id}/${diff} tiene 15`, `encontré ${dn}`);
    }
  }
  const readme = leer(path.join(ROOT, "ahorcado", "README.md"));
  ok(/Cuatro mazos de 45 palabras/.test(readme), "ahorcado/README dice cuatro mazos de 45 palabras", primeraFrase(readme, "mazos"));
  ok(/180 en total/.test(readme), "ahorcado/README dice 180 en total", primeraFrase(readme, "180"));
}

// después de las doce: 216 cartas (8 solo / 8 grupo / 8 ambos por bucket) y finales distintas
{
  const d = conDatosGlobal(path.join(ROOT, "despues-de-las-doce", "data", "cards.js"), "DESPUES_DATA");
  ok(d.cards.length === 216, "despues-de-las-doce: 216 cartas", `encontré ${d.cards.length}`);
  for (const intensity of Object.keys(d.intensities)) {
    for (const type of Object.keys(d.types)) {
      for (const aud of Object.keys(d.audiences)) {
        const n = d.cards.filter((c) => c.intensity === intensity && c.type === type && c.audience === aud).length;
        ok(n === 8, `despues-de-las-doce: ${intensity}/${type}/${aud} tiene 8`, `encontré ${n}`);
      }
    }
    const fin = d.finalCards && d.finalCards[intensity];
    ok(Boolean(fin && fin.solo && fin.grupo && fin.solo !== fin.grupo), `despues-de-las-doce: finalCard ${intensity} distinta para solo/grupo`);
  }
  const readme = leer(path.join(ROOT, "despues-de-las-doce", "README.md"));
  ok(/216 cartas/.test(readme), "despues-de-las-doce/README dice 216 cartas", primeraFrase(readme, "216"));
  ok(!/\+\s*18|mayores de 18/i.test(readme) || readme.includes("Para adultos"),
     "despues-de-las-doce: el aviso de edad es explícito, no colado");
}

// hdp: 4 niveles, 120 negras (40 por nivel) y 360 blancas (120 por nivel)
{
  const cards = require(path.join(ROOT, "hdp", "data", "cards.js"));
  const niveles = ["clasico", "picante", "zarpado"];
  ok(Boolean(cards.LEVELS && cards.LEVELS.mezcla && cards.LEVELS.mezcla.mixed), "hdp: LEVELS define los 4 niveles");
  ok(cards.BLACK.length === 120, "hdp: 120 negras", `encontré ${cards.BLACK.length}`);
  ok(cards.WHITE.length === 360, "hdp: 360 blancas", `encontré ${cards.WHITE.length}`);
  for (const lvl of niveles) {
    const nb = cards.BLACK.filter((c) => c.level === lvl).length;
    const nw = cards.WHITE.filter((c) => c.level === lvl).length;
    ok(nb === 40, `hdp: ${lvl} tiene 40 negras`, `encontré ${nb}`);
    ok(nw === 120, `hdp: ${lvl} tiene 120 blancas`, `encontré ${nw}`);
  }
  const readme = leer(path.join(ROOT, "hdp", "README.md"));
  ok(readme.includes("120") && readme.includes("360"), "hdp/README dice 120 y 360");
}

/* ---------- 5. coherencia de contenido ---------- */

console.log("\n5. Coherencia de contenido");
const readmes = [path.join(ROOT, "README.md"), ...JUEGOS.map((g) => path.join(ROOT, g.slug, "README.md"))];
const todosLosReadmes = readmes.map((r) => [path.relative(ROOT, r), leer(r)]);

// las etiquetas de intensidad no llevan edad (decisión del repo)
for (const [rel, texto] of todosLosReadmes) {
  const sospechosas = texto.split("\n").filter((l) =>
    /(suave|media|picante|previa|caliente|sin filtro|cl[aá]sico|zarpado|leve|inc[oó]modo|extremo|al l[ií]mite|f[aá]cil|dif[ií]cil)/i.test(l) && /\+\s*18|mayores de 18/i.test(l)
  );
  ok(sospechosas.length === 0, `${rel}: ninguna intensidad etiquetada con edad`,
     sospechosas[0] && sospechosas[0].trim().slice(0, 60));
}

// HDP no tiene servidor: que ningún README lo mande a correr node server.js
for (const [rel, texto] of todosLosReadmes) {
  ok(!/node\s+(hdp\/)?server\.js/.test(texto), `${rel}: no manda a correr server.js`);
}

// Ningún juego publicado dice "no se publica"
for (const juego of JUEGOS) {
  const htmlPath = path.join(ROOT, juego.slug, "index.html");
  const readmePath = path.join(ROOT, juego.slug, "README.md");
  ok(!/no se publica/i.test(leer(htmlPath)), `${juego.slug}/index.html: sin texto "no se publica"`);
  ok(!/no se publica/i.test(leer(readmePath)), `${juego.slug}/README.md: sin texto "no se publica"`);
}

// el README raíz declara la URL pública
{
  ok(/https:\/\/juegos-de-mesa-seven\.vercel\.app/.test(rootReadme), "README raíz publica la URL del sitio");
  ok(/push a `main`/.test(rootReadme), "README raíz explica que el push despliega");
}

/* ---------- 6. sintaxis JS ---------- */

console.log("\n6. Sintaxis");
function jsFiles(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git" || e.name === ".vercel") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) jsFiles(p, acc);
    else if (e.name.endsWith(".js")) acc.push(p);
  }
  return acc;
}
const archivos = [...jsFiles(ROOT), path.join(ROOT, ".githooks", "commit-msg")];
for (const f of archivos) {
  try {
    execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
    chequeos++;
  } catch (e) {
    fallas++;
    console.log(`  FALLA  sintaxis: ${path.relative(ROOT, f)}`);
  }
}
console.log(`  ${archivos.length} archivos .js revisados`);

/* ---------- 7. suites de tests ---------- */

console.log("\n7. Suites de tests");
const suites = [
  path.join(ROOT, "test", "shared.test.js"),
  ...JUEGOS.map((g) => path.join(ROOT, g.slug, "test", "game.test.js"))
];

for (const suite of suites) {
  const rel = path.relative(ROOT, suite);
  try {
    execFileSync(process.execPath, [suite], { stdio: "pipe", encoding: "utf8" });
    ok(true, `suite ${rel}`);
    console.log(`  ok   ${rel}`);
  } catch (e) {
    const out = [e.stdout, e.stderr].filter(Boolean).join("\n").trim();
    ok(false, `suite ${rel}`, out.split("\n").slice(-3).join(" | "));
  }
}

/* ---------- resumen ---------- */

console.log(`\n${chequeos} chequeos, ${fallas} fallas.`);
process.exit(fallas === 0 ? 0 : 1);
