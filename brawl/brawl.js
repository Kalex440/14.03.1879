/* =====================================================================
   Brawl Maths : 6 méchants à battre en répondant à des questions de maths.
   - #brawl          : la carte de la campagne (un donjon s'ouvre quand le précédent est battu)
   - #brawl/<id>     : le combat contre un méchant (barre de vie, 3 vies, combo, pouvoir spécial)
   - #brawl/semaine  : le boss de la semaine (questions mélangées de toute la campagne)
   La progression (étoiles, cartes gagnées, record de la semaine) reste dans le stockage local de l'appareil.
   ===================================================================== */
window.Brawl = (function () {
  "use strict";
  const IMG = id => `brawl/img/${id}.webp`, KAME = p => `pedago/ti-kame-${p}.svg?v=1`;
  /* Dans chaque question, la première réponse de r est la bonne (elles sont mélangées à l'affichage). */
  const BOSS = [
    { id: "thom", nom: "Thom'astrophe", titre: "Le destructeur de tangentes", niv: 2, chap: "Tangentes et nombre dérivé",
      pouvoir: "Régénération", pdesc: "Chaque erreur lui rend 10 points de vie.", p: { regen: 10 },
      cri: "Tes tangentes ? Je les brise une par une !", qs: [
        { q: "f(x) = x². Que vaut f′(3) ?", r: ["6", "9", "3"] },
        { q: "Quelle est la tangente à la courbe de f(x) = x² au point d'abscisse 1 ?", r: ["y = 2x − 1", "y = 2x + 1", "y = x + 1"] },
        { q: "f(2) = 5 et f′(2) = −1. Quelle est la tangente en 2 ?", r: ["y = −x + 7", "y = −x + 5", "y = 5x − 1"] },
        { q: "La tangente à la courbe de f au point d'abscisse a est horizontale quand…", r: ["f′(a) = 0", "f(a) = 0", "f′(a) = 1"] },
        { q: "f(x) = 3x + 4. Que vaut f′(10) ?", r: ["3", "34", "10"] },
        { q: "Quelle est la tangente à la courbe de f(x) = 1/x au point d'abscisse 1 ?", r: ["y = −x + 2", "y = x", "y = −x + 1"] },
        { q: "Taux d'accroissement de f(x) = x² entre 1 et 3 ?", r: ["4", "8", "2"] }
      ] },
    { id: "zaki", f: true, nom: "Zaki'atrice", titre: "La manipulatrice des fonctions", niv: 3, chap: "Lecture graphique et transformations",
      pouvoir: "Manipulation", pdesc: "Les réponses changent de place au bout de 4 secondes.", p: { melange: 4 },
      cri: "Regarde bien les courbes… je les déplace quand tu as le dos tourné !", qs: [
        { q: "La courbe de x ↦ f(x) + 3 s'obtient à partir de celle de f par…", r: ["une translation de 3 vers le haut", "une translation de 3 vers la droite", "une symétrie par rapport à l'axe des abscisses"] },
        { q: "La courbe de x ↦ f(x − 2) s'obtient à partir de celle de f par…", r: ["une translation de 2 vers la droite", "une translation de 2 vers la gauche", "une translation de 2 vers le bas"] },
        { q: "La courbe de x ↦ −f(x) est la symétrique de celle de f par rapport à…", r: ["l'axe des abscisses", "l'axe des ordonnées", "l'origine du repère"] },
        { q: "f est croissante sur [0 ; 5]. Que peut-on dire de f(1) et f(4) ?", r: ["f(1) ≤ f(4)", "f(1) ≥ f(4)", "On ne peut rien dire"] },
        { q: "Sur un graphique, les solutions de f(x) = 0 sont…", r: ["les abscisses des points où la courbe coupe l'axe des abscisses", "les ordonnées des points où la courbe coupe l'axe des abscisses", "l'ordonnée du point où la courbe coupe l'axe des ordonnées"] },
        { q: "f(x) = x². Que vaut f(−3) ?", r: ["9", "−9", "6"] },
        { q: "La courbe de x ↦ f(−x) est la symétrique de celle de f par rapport à…", r: ["l'axe des ordonnées", "l'axe des abscisses", "l'origine du repère"] }
      ] },
    { id: "senn", f: true, nom: "Sénnigma", titre: "La reine des énigmes", niv: 3, chap: "Énigmes et problèmes ouverts",
      pouvoir: "Donnée cachée", pdesc: "Elle masque une information de l'énoncé. La révéler coûte une étoile.", p: { cache: true },
      cri: "Il te manque une pièce du puzzle… sauras-tu la trouver ?", qs: [
        { avant: "f est dérivable en 2, f(2) = 3, et sa tangente en 2 passe par le point", cache: "B(4 ; 7)", apres: ". Que vaut f′(2) ?", r: ["2", "4", "3,5"] },
        { avant: "g(x) = x² + k. La tangente en 1 a pour équation", cache: "y = 2x + 5", apres: ". Que vaut k ?", r: ["6", "5", "4"] },
        { avant: "f′(x) = 2x et la courbe de f passe par", cache: "A(1 ; 4)", apres: ". Que vaut f(3) ?", r: ["12", "9", "13"] },
        { avant: "Un rectangle a un périmètre de", cache: "20 cm", apres: ". Son aire est la plus grande quand sa longueur vaut…", r: ["5 cm", "10 cm", "4 cm"] },
        { avant: "(uₙ) est arithmétique de raison", cache: "3", apres: "et u₀ = 2. Que vaut u₁₀ ?", r: ["32", "30", "35"] },
        { avant: "f est affine, f(0) = 1 et", cache: "f(2) = 7", apres: ". Que vaut f(5) ?", r: ["16", "15", "11"] }
      ] },
    { id: "maya", f: true, nom: "Mayagix", titre: "La magicienne des fonctions", niv: 4, chap: "Exponentielle et logarithme",
      pouvoir: "Illusion", pdesc: "Les réponses restent floues pendant 3 secondes.", p: { flou: 3 },
      cri: "Abracadabra… l'exponentielle fait apparaître et disparaître tes réponses !", qs: [
        { q: "Que vaut e⁰ ?", r: ["1", "0", "e"] },
        { q: "Que vaut ln(1) ?", r: ["0", "1", "e"] },
        { q: "Quelle est la dérivée de x ↦ eˣ ?", r: ["eˣ", "x·eˣ⁻¹", "ln x"] },
        { q: "Que vaut ln(e³) ?", r: ["3", "e³", "1/3"] },
        { q: "Quelle est la solution de eˣ = 5 ?", r: ["x = ln 5", "x = e⁵", "x = 5/e"] },
        { q: "Sur ]0 ; +∞[, quelle est la dérivée de x ↦ ln x ?", r: ["1/x", "ln x", "eˣ"] },
        { q: "eᵃ × eᵇ = …", r: ["eᵃ⁺ᵇ", "eᵃᵇ", "eᵃ + eᵇ"] }
      ] },
    { id: "mael", f: true, nom: "Maelström", titre: "Le tourbillon des dérivées", niv: 4, chap: "Dérivées contre la montre",
      pouvoir: "Tourbillon", pdesc: "15 secondes par question. Trop lent : tu perds une vie.", p: { chrono: 15 },
      cri: "Vite, vite ! Mon tourbillon n'attend personne !", qs: [
        { q: "(x³)′ = …", r: ["3x²", "x²", "3x³"] },
        { q: "(5x² − 2x)′ = …", r: ["10x − 2", "5x − 2", "10x"] },
        { q: "(√x)′ = … (pour x > 0)", r: ["1 / (2√x)", "2√x", "1 / √x"] },
        { q: "(1/x)′ = … (pour x ≠ 0)", r: ["−1/x²", "1/x²", "ln x"] },
        { q: "(e²ˣ)′ = …", r: ["2e²ˣ", "e²ˣ", "2x·e²ˣ⁻¹"] },
        { q: "(u × v)′ = …", r: ["u′v + uv′", "u′ × v′", "u′v − uv′"] },
        { q: "(cos x)′ = …", r: ["−sin x", "sin x", "−cos x"] }
      ] },
    { id: "willa", f: true, nom: "Willa-Maléfice", titre: "La grande impératrice des mathématiques", niv: 5, chap: "Tout mélangé + limites et infini", boss: true,
      pouvoir: "Tous les pouvoirs", pdesc: "20 secondes par question, et les réponses changent de place au bout de 5 secondes.", p: { chrono: 20, melange: 5 },
      cri: "Tu as battu mes serviteurs ? Voyons si tu tiens face à l'infini !", qs: [
        { q: "Limite de eˣ quand x tend vers +∞ ?", r: ["+∞", "0", "1"] },
        { q: "Limite de 1/x quand x tend vers +∞ ?", r: ["0", "+∞", "1"] },
        { q: "Limite de ln x quand x tend vers 0 (x > 0) ?", r: ["−∞", "0", "+∞"] },
        { q: "Limite de (2x + 1)/(x + 3) quand x tend vers +∞ ?", r: ["2", "1/3", "+∞"] },
        { q: "Limite de eˣ quand x tend vers −∞ ?", r: ["0", "−∞", "1"] },
        { q: "Quelle est la tangente à la courbe de eˣ au point d'abscisse 0 ?", r: ["y = x + 1", "y = x", "y = ex"] },
        { q: "(ln(x² + 1))′ = …", r: ["2x / (x² + 1)", "1 / (x² + 1)", "2x · ln(x² + 1)"] },
        { q: "f(x) = x² − 4x. En quelle valeur de x f atteint-elle son minimum ?", r: ["2", "−4", "4"] }
      ] }
  ];
  const NB = 5, VIES = 3;
  let R = null, C = null, F = null; // élément racine, outils du site, combat en cours
  const $ = s => R && R.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const melanger = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduit = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const etoiles = (n, sur = 5) => `<span class="bw-et" aria-label="${n} étoile${n > 1 ? "s" : ""} sur ${sur}">${"★".repeat(n)}<span class="bw-et-off">${"★".repeat(sur - n)}</span></span>`;

  /* ---------- Progression (stockage local) ---------- */
  const store = () => C ? C.store : { get: (k, d) => { try { const v = localStorage.getItem("rs:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set() {} };
  const prog = () => { const p = store().get("brawl", {}); return p && typeof p === "object" ? p : {}; };
  const etoilesDe = id => Math.max(0, Math.min(3, +(prog()[id] || 0) || 0));
  const prof = () => !!store().get("prof", false);
  function ouvert(i) { return i === 0 || prof() || etoilesDe(BOSS[i - 1].id) > 0; }
  function prochain() { const i = BOSS.findIndex(b => !etoilesDe(b.id)); return i < 0 ? null : BOSS[i]; }
  function gagner(id, n) { const p = prog(); if (n > (p[id] || 0)) { p[id] = n; store().set("brawl", p); } }
  const SEMAINE = () => Math.floor((Date.now() / 864e5 + 3) / 7); // change chaque lundi
  const bossSemaine = () => BOSS[SEMAINE() % BOSS.length];
  function recordSemaine() { const r = store().get("brawl-semaine", null); return r && r.s === SEMAINE() ? r : { s: SEMAINE(), degats: 0, vaincu: false }; }

  /* ---------- Carte de la campagne ---------- */
  function carte() {
    const total = BOSS.reduce((t, b) => t + etoilesDe(b.id), 0), vaincus = BOSS.filter(b => etoilesDe(b.id)).length, pro = prochain();
    const bulle = pro ? `${esc(pro.nom)} t'attend au donjon ${BOSS.indexOf(pro) + 1}. ${pro.id === "senn" ? "Elle cache toujours une donnée de l'énoncé… lis bien avant de calculer !" : esc(pro.cri)}`
      : "Tu as battu les 6 méchants ! Rejoue-les pour gagner 3 étoiles partout, ou affronte le boss de la semaine.";
    R.innerHTML = `${C.fil([["Accueil", "#"], ["Maths", "#maths"], ["Brawl Maths", ""]])}
      <div class="bw">
        <div class="bw-entete"><div><h1 class="bw-titre">BRAWL MATHS</h1><p class="bw-sous">Campagne Terminale · Fonctions</p></div>
          <div class="bw-pastilles"><span>${vaincus}/6 vaincus</span><span class="or">★ ${total} / 18</span></div></div>
        <div class="bw-kame"><img src="${KAME(pro ? "salut" : "victoire")}" alt="" width="64" height="64"><p><b>Ti Kamé :</b> ${bulle}</p></div>
        <ol class="bw-chemin">${BOSS.map((b, i) => {
          const e = etoilesDe(b.id), ok = ouvert(i), enCours = ok && !e && b === pro;
          const etat = e ? `<span class="bw-etat ok">✓ ${b.f ? "VAINCUE" : "VAINCU"} · ${e}/3 ★</span>` : ok ? "" : `<span class="bw-etat">🔒 Verrouillé</span>`;
          return `<li class="bw-donjon${e ? " fait" : ""}${enCours ? " encours" : ""}${ok ? "" : " ferme"}${b.boss ? " final" : ""}">
            <div class="bw-portrait"><img src="${IMG(b.id)}" alt="${esc(b.nom)}" width="160" height="160" loading="lazy"></div>
            <div class="bw-info">${b.boss ? `<span class="bw-final">BOSS FINAL</span>` : `<span class="bw-num">Donjon ${i + 1}</span>`}
              <h2>${esc(b.nom.toUpperCase())}</h2>${etoiles(b.niv)}<p>${esc(b.chap)}</p>${etat}
              ${ok ? `<a class="bw-btn${enCours ? "" : " alt"}" href="#brawl/${b.id}">${e ? "Rejouer" : "Affronter"}</a>` : `<p class="bw-note">Bats ${esc(BOSS[i - 1].nom)} pour ouvrir ce donjon.</p>`}</div></li>`;
        }).join("")}</ol>
        <p class="bw-note">3 ★ = sans erreur et sans révéler de donnée cachée · 2 ★ = une erreur au plus · 1 ★ = victoire.</p>
        ${blocSemaine()}
        ${collection()}
      </div>`;
  }

  /* ---------- Boss de la semaine et collection (aussi dans la rubrique Classe) ---------- */
  function blocSemaine() {
    const b = bossSemaine(), r = recordSemaine();
    return `<section class="bw-semaine"><img src="${IMG(b.id)}" alt="${esc(b.nom)}" width="120" height="120">
      <div><span class="bw-num">BOSS DE LA SEMAINE</span><h2>${esc(b.nom.toUpperCase())}</h2>
        <p>${esc(b.titre)}. Cette semaine, ${b.f ? "elle" : "il"} pose des questions de <b>toute la campagne</b> : 10 bonnes réponses pour ${b.f ? "la" : "le"} battre, avec son pouvoir « ${esc(b.pouvoir)} ». Un nouveau boss chaque lundi.</p>
        <p class="bw-note">${r.vaincu ? `✓ ${b.f ? "Battue" : "Battu"} cette semaine !` : r.degats ? `Ton record cette semaine : ${r.degats} dégâts sur 100.` : "Pas encore affronté cette semaine."}</p>
        <a class="bw-btn" href="#brawl/semaine">${r.vaincu ? "Rejouer" : "Attaquer"}</a></div></section>`;
  }
  function collection() {
    const n = BOSS.filter(b => etoilesDe(b.id)).length;
    return `<section class="bw-collec"><div class="bw-collec-t"><h2>MA COLLECTION</h2><span>${n} / 6 cartes</span></div>
      <ul>${BOSS.map((b, i) => etoilesDe(b.id) ? `<li class="bw-carte"><img src="${IMG(b.id)}" alt="${esc(b.nom)}" width="120" height="120" loading="lazy"><b>${esc(b.nom.toUpperCase())}</b><span>${esc(b.titre)}</span></li>`
        : `<li class="bw-carte vide${b.boss ? " legende" : ""}"><div class="bw-ombre" aria-hidden="true"><img src="${IMG(b.id)}" alt="" width="120" height="120" loading="lazy"></div><b>${b.boss ? "CARTE LÉGENDAIRE" : "???"}</b><span>${b.boss ? "Bats le boss final" : "Bats le donjon " + (i + 1)}</span></li>`).join("")}</ul></section>`;
  }
  function carteClasse(storeSite) {
    const s = storeSite || store(), b = bossSemaine(), r0 = s.get("brawl-semaine", null), r = r0 && r0.s === SEMAINE() ? r0 : null;
    const p = s.get("brawl", {}) || {}, n = BOSS.filter(x => p[x.id] > 0).length;
    return `<a class="bw-invit" href="#brawl/semaine"><img src="${IMG(b.id)}" alt="" width="64" height="64"><span><b>⚔️ Boss de la semaine : ${esc(b.nom)}</b>
      <span class="note">${r && r.vaincu ? `Tu ${b.f ? "l'as battue" : "l'as battu"} cette semaine !` : r && r.degats ? `Ton record : ${r.degats} dégâts sur 100.` : `10 bonnes réponses pour ${b.f ? "la" : "le"} battre, questions de toute la campagne Brawl Maths.`} · Ta collection : ${n}/6 cartes</span></span></a>`;
  }
  function invitation() {
    const pro = prochain();
    return `<a class="bw-invit" href="#brawl"><img src="${IMG(pro ? pro.id : "willa")}" alt="" width="64" height="64"><span><b>⚔️ Brawl Maths : bats les 6 méchants des fonctions !</b>
      <span class="note">${pro ? `Prochain combat : ${esc(pro.nom)}, ${esc(pro.chap.toLowerCase())}.` : "Campagne terminée ! Rejoue pour les 3 étoiles ou affronte le boss de la semaine."}</span></span></a>`;
  }

  /* ---------- Combat ---------- */
  function lancer(b, semaine) {
    const pile = semaine ? melanger(BOSS.flatMap(x => x.qs.map(q => ({ ...q, de: x.id })))) : melanger(b.qs);
    F = { b, semaine, pile, k: 0, hp: 100, vies: VIES, combo: 0, erreurs: 0, revele: false, fini: false, coup: semaine ? 10 : Math.ceil(100 / NB), minuteurs: [] };
    const i = BOSS.indexOf(b);
    R.innerHTML = `${C.fil([["Accueil", "#"], ["Maths", "#maths"], ["Brawl Maths", "#brawl"], [semaine ? "Boss de la semaine" : b.nom, ""]])}
      <div class="bw bw-combat">
        <div class="bw-entete"><a class="bw-btn alt petit" href="#brawl">← Carte</a>
          <h1 class="bw-titre petit">${semaine ? "BOSS DE LA SEMAINE" : `DONJON ${i + 1}`} · ${esc(b.nom.toUpperCase())}</h1>
          <div class="bw-pastilles"><span id="bwVies" aria-label="Vies">♥♥♥</span><span class="or" id="bwCombo">Combo ×1</span></div></div>
        <div class="bw-arene">
          <aside class="bw-boss"><div class="bw-portrait grand" id="bwPortrait"><img src="${IMG(b.id)}" alt="${esc(b.nom)}" width="320" height="320"></div>
            <h2>${esc(b.nom.toUpperCase())}</h2><p class="bw-note">${esc(b.titre)}</p>
            <div class="bw-pv"><div class="bw-pv-l"><span>Points de vie</span><span id="bwPvT">100 / 100</span></div>
              <div class="bw-pv-barre" role="progressbar" aria-label="Points de vie de ${esc(b.nom)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" id="bwPv"><div id="bwPvJ" style="width:100%"></div></div></div>
            <div class="bw-pouvoir"><b>Pouvoir : ${esc(b.pouvoir)}.</b> ${esc(b.pdesc)}</div></aside>
          <section class="bw-jeu"><div class="bw-q" id="bwQ"></div><div class="bw-chrono" id="bwT" hidden></div><div class="bw-reps" id="bwR"></div>
            <div class="bw-kame"><img src="${KAME("salut")}" alt="" width="56" height="56"><p id="bwK" aria-live="polite"><b>Ti Kamé :</b> « ${esc(b.cri)} » Réponds juste pour lui faire perdre des points de vie. Tu as 3 vies.</p></div></section>
        </div></div>`;
    question();
  }
  function stop() { if (F) { F.minuteurs.forEach(t => clearTimeout(t) || clearInterval(t)); F.minuteurs = []; } }
  function dire(html, pose) { const k = $("#bwK"); if (k) k.innerHTML = `<b>Ti Kamé :</b> ${html}`; const im = $(".bw-jeu .bw-kame img"); if (im && pose) im.src = KAME(pose); }
  function majStats() {
    $("#bwVies").textContent = "♥".repeat(Math.max(0, F.vies)) + "♡".repeat(VIES - Math.max(0, F.vies));
    $("#bwVies").setAttribute("aria-label", `${F.vies} vie${F.vies > 1 ? "s" : ""} sur ${VIES}`);
    $("#bwCombo").textContent = `Combo ×${Math.max(1, F.combo)}`;
    $("#bwPvT").textContent = `${F.hp} / 100`; $("#bwPvJ").style.width = F.hp + "%"; $("#bwPv").setAttribute("aria-valuenow", F.hp);
  }
  function question() {
    stop(); if (F.fini) return;
    if (F.k >= F.pile.length) { F.pile = melanger(F.pile); F.k = 0; }
    const q = F.pile[F.k++], p = F.b.p;
    F.q = q; F.revele = false;
    F.opts = melanger(q.r.map((t, i) => ({ t, ok: i === 0 })));
    const masque = !!q.cache && !!p.cache;
    $("#bwQ").innerHTML = q.cache
      ? `<p>${esc(q.avant)} ${masque ? `<span class="bw-cache" id="bwCache" aria-label="donnée cachée">▓▓▓▓▓▓</span>` : `<span class="bw-vu">${esc(q.cache)}</span>`} ${esc(q.apres)}</p>${masque ? `<button type="button" class="bw-btn alt petit" id="bwReveler">Révéler la donnée cachée (−1 ★)</button>` : ""}`
      : `<p>${esc(q.q)}</p>`;
    const rev = $("#bwReveler");
    if (rev) rev.onclick = () => { F.revele = true; F.erreurs++; $("#bwCache").outerHTML = `<span class="bw-vu">${esc(q.cache)}</span>`; rev.remove(); dire("Donnée révélée. Tu perds une étoile, mais tu peux calculer."); };
    dessinerReponses(!!p.flou);
    if (p.flou) F.minuteurs.push(setTimeout(() => { $("#bwR") && $("#bwR").classList.remove("flou"); }, p.flou * 1000));
    if (p.melange) F.minuteurs.push(setTimeout(() => { if (!F.fini && F.q === q) { F.opts = melanger(F.opts); dessinerReponses(false); dire(`${esc(F.b.nom)} a mélangé les réponses ! Relis bien avant de cliquer.`); } }, p.melange * 1000));
    const T = $("#bwT");
    if (p.chrono) {
      let reste = p.chrono; T.hidden = false; T.textContent = `⏱ ${reste} s`; T.classList.remove("urgent");
      const id = setInterval(() => {
        reste--; T.textContent = `⏱ ${reste} s`; T.classList.toggle("urgent", reste <= 5);
        if (reste <= 0) { clearInterval(id); raté("Trop lent ! Le tourbillon t'a fait perdre une vie."); }
      }, 1000); F.minuteurs.push(id);
    } else T.hidden = true;
  }
  function dessinerReponses(flou) {
    const box = $("#bwR"); box.classList.toggle("flou", flou);
    box.innerHTML = F.opts.map((o, i) => `<button type="button" class="bw-rep" data-i="${i}">${esc(o.t)}</button>`).join("");
    box.querySelectorAll(".bw-rep").forEach(bt => bt.onclick = () => repondre(+bt.dataset.i));
  }
  function secouer(cls) { const p = $("#bwPortrait"); if (!p || reduit()) return; p.classList.remove("touche", "attaque"); void p.offsetWidth; p.classList.add(cls); }
  function repondre(i) {
    if (F.fini || $("#bwR").classList.contains("flou")) return;
    const o = F.opts[i]; stop();
    $("#bwR").querySelectorAll(".bw-rep").forEach((b, k) => { b.disabled = true; if (F.opts[k].ok) b.classList.add("bonne"); else if (k === i) b.classList.add("fausse"); });
    if (o.ok) {
      F.combo++;
      const degats = F.coup + (F.combo >= 3 ? 5 : 0);
      F.hp = Math.max(0, F.hp - degats); secouer("touche"); majStats();
      if (F.hp <= 0) return victoire();
      dire(F.combo >= 3 ? `Combo ×${F.combo} ! Coup critique : −${degats} points de vie.` : `Touché ! −${degats} points de vie.`, "victoire");
      F.minuteurs.push(setTimeout(question, 1100));
    } else raté(null);
  }
  function raté(msgTemps) {
    stop(); F.vies--; F.erreurs++; F.combo = 0;
    if (msgTemps) $("#bwR").querySelectorAll(".bw-rep").forEach((b, k) => { b.disabled = true; if (F.opts[k].ok) b.classList.add("bonne"); });
    if (F.b.p.regen) F.hp = Math.min(100, F.hp + F.b.p.regen);
    secouer("attaque"); majStats();
    if (F.vies <= 0) return defaite();
    const bonne = F.opts.find(x => x.ok).t;
    dire(`${msgTemps || "Aïe, raté !"} La bonne réponse était <b>${esc(bonne)}</b>.${F.b.p.regen ? ` ${esc(F.b.nom)} récupère ${F.b.p.regen} points de vie.` : ""}`, "lecture");
    F.minuteurs.push(setTimeout(question, 2200));
  }
  function bouton(txt, href, alt) { return `<a class="bw-btn${alt ? " alt" : ""}" href="${href}">${txt}</a>`; }
  function victoire() {
    F.fini = true; stop();
    const n = F.erreurs === 0 ? 3 : F.erreurs === 1 ? 2 : 1;
    if (F.semaine) { store().set("brawl-semaine", { s: SEMAINE(), degats: 100, vaincu: true }); }
    else gagner(F.b.id, n);
    const i = BOSS.indexOf(F.b), suite = !F.semaine && BOSS[i + 1];
    $("#bwQ").innerHTML = `<p class="bw-fin">🏆 Victoire ! ${esc(F.b.nom)} est ${F.semaine ? (F.b.f ? "battue" : "battu") + " cette semaine" : F.b.f ? "vaincue" : "vaincu"}.</p>${F.semaine ? "" : `<p class="bw-gain">${etoiles(n, 3)} · Carte « ${esc(F.b.nom)} » ajoutée à ta collection.</p>`}`;
    $("#bwR").innerHTML = `<div class="bw-fin-btns">${suite ? bouton(`Affronter ${esc(suite.nom)} →`, "#brawl/" + suite.id) : ""}${bouton(F.semaine ? "Rejouer" : n < 3 ? "Rejouer pour 3 ★" : "Rejouer", F.semaine ? "#brawl/semaine" : "#brawl/" + F.b.id, !!suite)}${bouton("Carte", "#brawl", true)}</div>`;
    $("#bwR").querySelectorAll("a[href='" + location.hash + "']").forEach(a => a.onclick = e => { e.preventDefault(); lancer(F.b, F.semaine); });
    $("#bwT").hidden = true;
    dire(suite ? `Bravo ! Le donjon de ${esc(suite.nom)} est ouvert.` : F.semaine ? "Bravo ! Reviens lundi pour le prochain boss de la semaine." : "Incroyable, tu as battu l'impératrice ! La carte légendaire est à toi.", "victoire");
  }
  function defaite() {
    F.fini = true; stop();
    if (F.semaine) { const r = recordSemaine(); const d = 100 - F.hp; if (d > r.degats) store().set("brawl-semaine", { s: SEMAINE(), degats: d, vaincu: r.vaincu }); }
    $("#bwQ").innerHTML = `<p class="bw-fin">💥 ${esc(F.b.nom)} t'a eu… Il lui restait ${F.hp} points de vie.</p>`;
    $("#bwR").innerHTML = `<div class="bw-fin-btns"><button type="button" class="bw-btn" id="bwRetente">Retenter</button>${F.b.id && !F.semaine ? bouton("Revoir le chapitre", "#maths", true) : ""}${bouton("Carte", "#brawl", true)}</div>`;
    $("#bwRetente").onclick = () => lancer(F.b, F.semaine);
    $("#bwT").hidden = true;
    dire("Pas grave, chaque combat t'entraîne. Relis la bonne réponse et retente !", "lecture");
  }

  /* ---------- Entrée depuis le routeur ---------- */
  async function page(racine, arg, ctx) {
    R = racine; C = ctx; stop(); F = null;
    document.body.classList.add("bw-page");
    if (arg === "semaine") { document.title = "Boss de la semaine · Brawl Maths"; return lancer(bossSemaine(), true); }
    const i = BOSS.findIndex(b => b.id === arg);
    if (i >= 0 && ouvert(i)) { document.title = BOSS[i].nom + " · Brawl Maths"; return lancer(BOSS[i], false); }
    document.title = "Brawl Maths · Révisions";
    carte();
  }
  function quitter() { stop(); F = null; document.body.classList.remove("bw-page"); }
  return { page, quitter, carteClasse, invitation, prochain, BOSS };
})();
