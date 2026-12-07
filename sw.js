/* Service worker du site 14.03.1879 : appli installable + cours hors ligne.
   - Au premier lancement, il range dans le téléphone le « squelette » du site (pages, styles, scripts)
     et TOUS les chapitres (lus dans contenu/matieres.txt puis chaque chapitres.txt : rien à mettre à jour à la main).
   - En ligne : les cours viennent toujours d'Internet (donc à jour), et la copie hors ligne est rafraîchie au passage.
   - Hors ligne : la dernière copie enregistrée est affichée.
   - Les audios (voix de Ti Kamé, podcasts) et les services extérieurs ne sont jamais mis en cache.
   Pour forcer une remise à zéro chez tout le monde : changer VERSION. */
const VERSION = "v1";
const COQUILLE = "rs-coquille-" + VERSION;   // pages, styles, scripts, polices, images
const COURS = "rs-cours-" + VERSION;         // fichiers .md / .txt du dossier contenu/
const GARDER = [COQUILLE, COURS];
const DELAI_RESEAU = 4000;                   // au-delà, on montre la copie hors ligne

const BASE = new URL("./", self.location).href;
const url = chemin => new URL(chemin, BASE).href;
const estCours = u => /\.(md|txt|json)$/i.test(u.pathname);
const estAudio = u => /\.(mp3|ogg|wav|m4a)$/i.test(u.pathname);

/* Liens locaux (src= / href=) d'une page HTML */
function liensLocaux(html, page) {
  const out = new Set();
  html.replace(/(?:src|href)=["']([^"'#]+)["']/g, (m, l) => {
    if (/^(data:|mailto:|https?:|\/\/)/i.test(l)) return;
    if (/\.(css|js|png|svg|webp|jpg|jpeg|gif|woff2?|webmanifest|ico)(\?|$)/i.test(l)) out.add(new URL(l, page).href);
  });
  return [...out];
}

/* Liste de tous les chapitres, lue dans le contenu du site */
async function listeCours() {
  const fichiers = ["contenu/accueil.md", "contenu/matieres.txt", "contenu/mentions-legales.md",
    "contenu/defis.md", "contenu/veille.md", "contenu/nouveautes.md"].map(url);
  const r = await fetch(url("contenu/matieres.txt"), { cache: "no-cache" });
  if (!r.ok) return fichiers;
  const dossiers = (await r.text()).split(/\r?\n/).map(l => l.split("|")[0].trim()).filter(d => d && !d.startsWith("#"));
  await Promise.all(dossiers.map(async d => {
    fichiers.push(url(`contenu/${d}/chapitres.txt`), url(`contenu/${d}/presentation.md`));
    try {
      const c = await fetch(url(`contenu/${d}/chapitres.txt`), { cache: "no-cache" });
      if (!c.ok) return;
      (await c.text()).split(/\r?\n/).map(l => l.trim())
        .filter(l => l && !l.startsWith("#") && !l.startsWith("=="))
        .forEach(ch => fichiers.push(url(`contenu/${d}/${ch.replace(/\.md$/i, "")}.md`)));
    } catch (e) {}
  }));
  return fichiers;
}

/* Range une liste d'adresses ; une adresse manquante n'arrête pas les autres */
async function ranger(nomCache, adresses, suivi) {
  const cache = await caches.open(nomCache); let fait = 0;
  await Promise.all(adresses.map(async a => {
    try { const r = await fetch(a, { cache: "no-cache" }); if (r.ok) await cache.put(a, r); } catch (e) {}
    fait++; suivi && suivi(fait, adresses.length);
  }));
}

/* Images citées dans les cours (contenu/images/...) */
async function imagesDesCours(adresses) {
  const cache = await caches.open(COURS), out = new Set();
  for (const a of adresses) {
    const r = await cache.match(a); if (!r) continue;
    (await r.text()).replace(/(?:\]\(|src=["'])(?:contenu\/)?images\/([^)"'\s]+)/g, (m, f) => out.add(url("contenu/images/" + f)));
  }
  return [...out];
}

async function toutRanger(suivi) {
  const coquille = [url("./"), url("index.html"), url("manifest.webmanifest"), url("nature-justice/index.html")];
  for (const page of ["index.html", "nature-justice/index.html"]) {
    try { const r = await fetch(url(page), { cache: "no-cache" }); if (r.ok) coquille.push(...liensLocaux(await r.text(), url(page))); } catch (e) {}
  }
  /* Polices et décors cités par les feuilles de style (KaTeX, Nunito, thèmes) : utiles pour les formules hors ligne */
  for (const css of coquille.filter(a => /\.css(\?|$)/.test(a))) {
    try {
      const r = await fetch(css); if (!r.ok) continue;
      (await r.text()).replace(/url\(["']?([^)"'#]+\.(?:woff2|svg|png|webp|jpe?g|gif)(?:\?[^)"']*)?)["']?\)/g, (m, f) => { coquille.push(new URL(f, css).href); });
    } catch (e) {}
  }
  const cours = await listeCours();
  const total = coquille.length + cours.length; let base = 0;
  const s = (f) => suivi && suivi(base + f, total);
  await ranger(COQUILLE, [...new Set(coquille)], s); base = coquille.length;
  await ranger(COURS, [...new Set(cours)], s);
  await ranger(COQUILLE, await imagesDesCours(cours));
  return cours.length;
}

self.addEventListener("install", e => {
  e.waitUntil(toutRanger().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("rs-") && !GARDER.includes(n)).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

/* Bouton « Mettre à jour les cours hors ligne » de la page Installer */
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "ranger-tout") return;
  const client = e.source;
  e.waitUntil(toutRanger((f, t) => client && client.postMessage({ type: "progres", fait: f, total: t }))
    .then(n => client && client.postMessage({ type: "fini", chapitres: n }))
    .catch(() => client && client.postMessage({ type: "erreur" })));
});

/* Réseau d'abord (avec délai), sinon copie */
async function reseauDabord(req, nomCache, ignoreSearch) {
  const cache = await caches.open(nomCache);
  /* pages : on redemande toujours au serveur (sinon le navigateur peut resservir une ancienne page pendant 10 min) */
  const demande = req.mode === "navigate" ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(req);
  const reseau = demande.then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
  const delai = new Promise(res => setTimeout(res, DELAI_RESEAU));
  try {
    const r = await Promise.race([reseau, delai.then(() => { throw 0; })]);
    if (r) return r;
  } catch (e) {}
  const copie = await caches.match(req, { ignoreSearch });
  if (copie) return copie;
  return reseau; // pas de copie : on attend quand même Internet
}

/* Copie tout de suite, et mise à jour en arrière-plan */
async function copieDabord(req, e) {
  const cache = await caches.open(COQUILLE);
  const copie = await cache.match(req);
  const reseau = fetch(req).then(r => { if (r.ok && r.type === "basic") cache.put(req, r.clone()); return r; });
  if (copie) { e.waitUntil(reseau.catch(() => {})); return copie; }
  return reseau;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || !u.href.startsWith(BASE)) return; // services extérieurs : on ne touche à rien
  if (estAudio(u) || req.headers.has("range")) return;                      // audios : toujours en ligne
  if (req.mode === "navigate") {
    e.respondWith(reseauDabord(req, COQUILLE, true).catch(async () =>
      (await caches.match(url(u.pathname.includes("/nature-justice/") ? "nature-justice/index.html" : "index.html"))) ||
      new Response("<h1>Hors ligne</h1><p>Reconnecte-toi à Internet une première fois.</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } })));
    return;
  }
  if (estCours(u)) { e.respondWith(reseauDabord(req, COURS, true)); return; }
  e.respondWith(copieDabord(req, e));
});
