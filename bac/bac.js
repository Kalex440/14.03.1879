/* Onglet « Sujets de bac » : modes d'entraînement + annales APMEP + correction de copie sans IA.
   Tout se passe dans le navigateur : aucune photo n'est envoyée, rien ne quitte l'appareil.
   Contenu :
   - contenu/<matiere>/annales.txt       liste des sujets (liens vers les PDF de l'APMEP)
   - contenu/<matiere>/grilles/<id>.md   grilles d'autocorrection
   - sections « ## Réponse libre » et « ## Feynman » des chapitres (lues par app.js) */
window.Bac = (() => {
  const APMEP = "https://www.apmep.fr/IMG/pdf/";
  const ANNEES_APMEP = { 2026: "https://www.apmep.fr/Annee-2026", 2025: "https://www.apmep.fr/Annee-2025", 2024: "https://www.apmep.fr/Annee-2024", 2023: "https://www.apmep.fr/Annee-2023", 2022: "https://www.apmep.fr/Annee-2022", 2021: "https://www.apmep.fr/Annee-2021" };
  /* Programme de Terminale spécialité maths : [thème, [[chapitre, id du fichier dans contenu/maths/ ou "" si pas encore écrit]]] */
  const PROGRAMME = [
    ["A · Algèbre et géométrie", [["Combinatoire et dénombrement", "denombrement"], ["Vecteurs, droites et plans de l'espace", "vecteurs-espace"], ["Orthogonalité et distances", "orthogonalite-espace"], ["Représentations paramétriques et équations cartésiennes", "equations-espace"]]],
    ["B · Analyse", [["Suites et limites de suites", "suites"], ["Limites de fonctions", "limites-fonctions"], ["Dérivation (rappels de Première)", "derivation"], ["Compléments sur la dérivation", "complements-derivation"], ["Continuité", "continuite"],
      ["Étude de fonction", "etude-de-fonction"], ["Logarithme népérien", "logarithme"], ["Fonctions sinus et cosinus", "sinus-cosinus"], ["Primitives et équations différentielles", "primitives-equations-differentielles"], ["Calcul intégral", "calcul-integral"]]],
    ["C · Probabilités", [["Schéma de Bernoulli et loi binomiale", "loi-binomiale"], ["Sommes de variables aléatoires", "sommes-variables-aleatoires"], ["Concentration et loi des grands nombres", "loi-des-grands-nombres"]]],
    ["D · Parties transversales", [["Les listes en Python", "python-listes"], ["Vocabulaire ensembliste et logique", "logique-ensembles"]]],
  ];
  const MODES = [
    ["sujets", "📄", "Sujets du bac", h => h.annales],
    ["methode", "🪜", "Corrigé méthode", h => h.liste.some(s => s.grilles.length)],
    ["fiche", "🧾", "Fiche méthode", h => !!h.fiche],
    null,
    ["lecon", "📖", "Leçon express", h => !!h.c.cours],
    ["feynman", "🗣️", "Feynman", h => h.c.feynman.length],
    ["qcm", "✅", "QCM", h => h.c.qcm.length],
    ["flash", "🃏", "Flashcards", h => h.c.cartes.length],
    ["libre", "✍️", "Réponse libre", h => h.c.libre.length],
    ["ecoute", "🎧", "Écouter le cours", h => !!h.c.cours],
    ["carte", "🌳", "Carte mentale", h => true],
    ["parcours", "🧭", "Parcours", h => true],
  ];
  /* normalise : minuscules, sans accents ; f' → fp et f'' → fpp (primes), l'infini → l infini (élision) */
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'")
    .replace(/\b([a-z])''/g, "$1pp").replace(/\b([a-z])'(?![a-z])/g, "$1p").replace(/['`]/g, " ")
    .replace(/[^a-z0-9+\-]+/g, " ").replace(/\s*([+\-])\s*/g, "$1").replace(/\s+/g, " ").trim();
  const contient = (txt, variante) => { const t = " " + norm(txt) + " ", v = norm(variante); return !!v && t.includes(" " + v + " "); };
  const virgule = x => String(Math.round(x * 10) / 10).replace(".", ",");
  let H = null;

  /* ---------- lecture des fichiers ---------- */
  async function annales(mid) {
    let t; try { t = await H.lire(`contenu/${mid}/annales.txt`); } catch (e) { return null; }
    return t.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#")).map(l => l.split("|").map(x => x.trim()))
      .filter(x => x.length >= 5).map(x => ({ annee: x[0], lieu: x[1], date: x[2], sujet: x[3], corrige: x[4], grilles: (x[5] || "").split(",").map(s => s.trim()).filter(Boolean) }));
  }
  async function grille(mid, id) {
    const { infos, corps } = H.entete(await H.lire(`contenu/${mid}/grilles/${id}.md`));
    const parties = corps.split(/^(?=### )/m).map(b => b.trim()).filter(b => b.startsWith("### ")).map(b => {
      const tete = b.match(/^### (.*)/)[1]; const pts = (tete.match(/\(([\d.,]+)\s*pts?\)\s*$/) || [])[1];
      const items = [], conseils = [], etapes = [], questions = []; let repere = "";
      b.split("\n").slice(1).forEach(l => { l = l.trim(); if (/^[-*]\s+/.test(l)) items.push(l.replace(/^[-*]\s+/, "")); else if (l.startsWith(">")) conseils.push(l.slice(1).trim());
        else if (/^\d+\.\s+/.test(l)) etapes.push(l.replace(/^\d+\.\s+/, "")); else if (/^q\s*:/i.test(l)) questions.push(l.replace(/^q\s*:\s*/i, "")); else if (/^rep[eè]re\s*:/i.test(l)) repere = l.replace(/^rep[eè]re\s*:\s*/i, ""); });
      return { titre: tete.replace(/\s*\([\d.,]+\s*pts?\)\s*$/, ""), pts: pts ? parseFloat(pts.replace(",", ".")) : 1, items, conseils, etapes, repere, questions };
    }).filter(p => p.items.length);
    return { id, titre: infos.titre || id, sujet: infos.sujet || "", corrige: infos.corrige || "", consigne: infos.consigne || "", contexte: infos.contexte || "", parties };
  }

  /* ---------- page ---------- */
  async function page(p, helpers) {
    H = helpers; const { m, c, cid } = H;
    const liste = m.id === "maths" ? await annales(m.id) : null;
    H.annales = !!(liste && liste.length); H.liste = liste || []; H.fiche = H.bacTexte(c.cours);
    const dispo = MODES.filter(x => !x || x[3](H));
    let mode = decodeURIComponent(location.hash.slice(1)).split("/")[3] || "";
    if (mode !== "copie" && !dispo.some(x => x && x[0] === mode)) mode = dispo.find(Boolean)[0];
    if (mode === "copie" && !H.annales) mode = dispo.find(Boolean)[0];
    const lien = k => `#${m.id}/${cid}/bac/${k}`;
    const prog = m.id === "maths" ? PROGRAMME : null, nomChap = prog && (prog.flatMap(t => t[1]).find(x => x[1] === cid) || [])[0];
    const choixChap = prog ? `<label class="bx-chap"><span>📚 Chapitre</span><select aria-label="Choisir le chapitre">${prog.map(([th, L]) => `<optgroup label="${H.esc(th)}">${L.map(([n, id]) => `<option value="${id}"${id === cid ? " selected" : ""}${id ? "" : " disabled"}>${H.esc(n)}${id ? "" : " (bientôt)"}</option>`).join("")}</optgroup>`).join("")}</select></label>` : "";
    const nav = `<nav class="bx-side" aria-label="Modes d'entraînement"><h2>🎓 Sujets de bac</h2>${choixChap}${dispo.map(x => x ? `<a href="${lien(x[0])}"${x[0] === mode ? ' aria-current="page" class="on"' : ""}><span class="i" aria-hidden="true">${x[1]}</span>${x[2]}</a>` : "<hr>").join("")}
      ${H.annales ? `<hr><a href="${lien("copie")}" class="photo${mode === "copie" ? " on" : ""}"${mode === "copie" ? ' aria-current="page"' : ""}><span class="i" aria-hidden="true">📷</span><span>Corriger ma copie<small>photo + grille, sans IA</small></span></a>` : ""}</nav>`;
    const mob = `<label class="bx-mob">Mode : <select aria-label="Choisir un mode">${dispo.filter(Boolean).concat(H.annales ? [["copie", "📷", "Corriger ma copie"]] : []).map(x => `<option value="${x[0]}"${x[0] === mode ? " selected" : ""}>${x[1]} ${x[2]}</option>`).join("")}</select></label>`;
    p.innerHTML = `<div class="bx-mobchap">${choixChap}</div>${mob}<div class="bx">${nav}<div class="bx-main" id="bxMain">${nomChap && !["sujets", "methode", "copie"].includes(mode) ? `<p class="bx-ici">📚 Chapitre : <b>${H.esc(nomChap)}</b> · <span>les questions de ce mode portent sur ce chapitre</span></p>` : ""}${mode === "sujets" ? `<div id="bxZone"></div>` : `<p class="sj-info bx-aide"><span aria-hidden="true">↕</span> fais défiler dans le cadre</p><div class="sj-wrap bx-wrap"><div id="bxZone" class="bx-roll" tabindex="0" role="region" aria-label="Contenu du mode, à faire défiler"></div></div>`}</div></div>`;
    p.querySelectorAll(".bx-chap select").forEach(s => s.onchange = e => { if (e.target.value) location.hash = `#${m.id}/${e.target.value}/bac/${mode}`; });
    p.querySelector(".bx-mob select").onchange = e => { location.hash = lien(e.target.value); };
    const z = p.querySelector("#bxZone");
    const f = { sujets: modeSujets, fiche: modeFiche, lecon: modeLecon, feynman: modeFeynman, qcm: z => { z.innerHTML = '<div class="bx-sub"></div>'; H.qcm(z.firstChild, m, c); },
      flash: z => { z.innerHTML = '<div class="bx-sub"></div>'; H.cartes(z.firstChild, m, c); }, libre: modeLibre, methode: modeMethode, ecoute: modeEcoute, carte: modeCarte, parcours: modeParcours, copie: modeCopie }[mode];
    await f(z);
    /* zone défilante : fondu en bas tant qu'il reste du contenu, aide masquée si tout tient */
    if (z.classList.contains("bx-roll")) {
      const w = z.parentNode, aide = p.querySelector(".bx-aide");
      const maj = () => { const deborde = z.scrollHeight > z.clientHeight + 4; w.classList.toggle("fin", !deborde || z.scrollTop + z.clientHeight >= z.scrollHeight - 4); if (aide) aide.hidden = !deborde; };
      z.addEventListener("scroll", maj, { passive: true }); maj();
      if (window.ResizeObserver) new ResizeObserver(maj).observe(z.firstElementChild || z);
      z.addEventListener("toggle", maj, true); z.addEventListener("click", () => setTimeout(maj, 50));
    }
  }

  /* ---------- 📄 Sujets (annales APMEP) ---------- */
  function modeSujets(z) {
    const annees = Object.keys(ANNEES_APMEP).sort().reverse();
    const parAn = H.liste.reduce((o, s) => ((o[s.annee] = o[s.annee] || []).push(s), o), {});
    const an = H.store.get("bac:annee", "") in parAn ? H.store.get("bac:annee", "") : Object.keys(parAn).sort().reverse()[0];
    const rendre = a => {
      const l = parAn[a] || [];
      z.querySelector("#bxListe").innerHTML = l.length ? `<p class="sj-info">${l.length} sujets ${a} · <span aria-hidden="true">↕</span> fais défiler la liste</p><div class="sj-wrap"><div class="sj-roll" tabindex="0" role="region" aria-label="Sujets ${a}, liste à faire défiler">` + l.map(s => `<div class="sj${s.grilles.length ? " g" : ""}"><div><b>${H.esc(s.lieu)}</b> <span class="d">· ${H.esc(s.date)}</span>${s.grilles.length ? `<div class="t"><span>📷 ${s.grilles.length} grille${s.grilles.length > 1 ? "s" : ""} d'autocorrection</span></div>` : ""}</div>
          <div class="acts"><a class="btn alt sm" target="_blank" rel="noopener" href="${APMEP + encodeURI(s.sujet)}">📄 Sujet<span class="sr"> (PDF, site de l'APMEP)</span></a>${s.corrige === "-" ? `<span class="d" style="align-self:center">corrigé indisponible</span>` : `<a class="btn alt sm" target="_blank" rel="noopener" href="${APMEP + encodeURI(s.corrige)}">✅ Corrigé<span class="sr"> (PDF, site de l'APMEP)</span></a>`}${s.grilles.length ? `<a class="btn alt sm" href="#${H.m.id}/${H.cid}/bac/methode" data-g="${H.esc(s.grilles[0])}">🪜 Méthode</a><a class="btn sm" href="#${H.m.id}/${H.cid}/bac/copie" data-g="${H.esc(s.grilles[0])}">📷 Corriger ma copie</a>` : ""}</div></div>`).join("") + `</div></div>`
        : `<p class="note">Les sujets ${a} ne sont pas encore listés ici. Tu les trouveras tous, avec leurs corrigés, sur <a target="_blank" rel="noopener" href="${ANNEES_APMEP[a]}">la page ${a} de l'APMEP</a>.</p>`;
      const roll = z.querySelector(".sj-roll");
      if (roll) { const fin = () => roll.parentNode.classList.toggle("fin", roll.scrollTop + roll.clientHeight >= roll.scrollHeight - 4); roll.onscroll = fin; fin(); }
      z.querySelectorAll("[data-g]").forEach(b => b.onclick = () => H.store.set("bac:grille", b.dataset.g));
      z.querySelectorAll(".chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a));
    };
    z.innerHTML = `<div class="card"><h2 class="apx-h">Annales du bac de maths (spécialité)</h2>
      <p class="apx-sub">Choisis un sujet, fais-le sur papier en temps limité, puis compare avec le corrigé ou fais corriger ta copie avec une grille.</p>
      <div class="chips" role="group" aria-label="Année">${annees.map(a => `<button type="button" class="chip" data-a="${a}">${a}</button>`).join("")}</div>
      <div id="bxListe"></div>
      <p class="src">📚 Source : <b>annales de l'APMEP</b> (Association des professeurs de mathématiques de l'enseignement public). Sujets officiels, corrigés rédigés par des bénévoles. Les PDF s'ouvrent sur <a target="_blank" rel="noopener" href="https://www.apmep.fr/Annales-Terminale-Generale">apmep.fr</a> : rien n'est recopié ici.</p></div>`;
    z.querySelectorAll(".chips button").forEach(b => b.onclick = () => { H.store.set("bac:annee", b.dataset.a); rendre(b.dataset.a); });
    rendre(an);
  }

  /* ---------- 🧾 Fiche méthode ---------- */
  function modeFiche(z) { z.innerHTML = `<article class="card cours">${H.md(H.fiche)}</article>`; if (window.FicheAnim) FicheAnim(z, H); }

  /* ---------- 📖 Leçon express : chaque partie du cours en résumé ---------- */
  function modeLecon(z) {
    H.store.set(`bac:vu:${H.m.id}/${H.cid}`, true);
    const parts = H.c.cours.split(/^(?=### )/m).filter(b => b.startsWith("### ") && !/dissertation|sujets? type|sujets? de bac/i.test(b.split("\n")[0]));
    const resume = b => { const lignes = b.split("\n").slice(1); const para = lignes.join("\n").split(/\n\s*\n/).map(x => x.trim()).filter(x => x && !x.startsWith("!") && !x.startsWith("|") && !x.startsWith("```"));
      const astuce = para.filter(x => x.startsWith(">")); return [...para.filter(x => !x.startsWith(">")).slice(0, 2), astuce[0] || ""].filter(Boolean).join("\n\n"); };
    z.innerHTML = `<div class="card"><h2 class="apx-h">📖 Leçon express</h2><p class="apx-sub">${H.esc(H.c.resume || "L'essentiel du cours, partie par partie.")}</p>
      ${parts.map((b, i) => `<details class="lx"${i === 0 ? " open" : ""}><summary>${H.md(b.match(/^### (.*)/)[1], true)}</summary><div class="cours">${H.md(resume(b))}</div></details>`).join("")}
      <p><a class="btn alt sm" href="#${H.m.id}/${H.cid}/cours">📖 Ouvrir le cours complet</a></p></div>`;
  }

  /* ---------- 🗣️ Feynman : expliquer avec ses mots, repérage des mots clés ---------- */
  function modeFeynman(z) {
    const L = H.c.feynman; let i = Math.min(H.store.get(`bac:fey:${H.m.id}/${H.cid}`, 0), L.length - 1);
    const rendre = () => {
      const n = L[i];
      z.innerHTML = `<div class="card"><h2 class="apx-h">🗣️ Mode Feynman</h2>
        <p class="apx-sub">Explique la notion avec tes mots, comme à un élève de 3e. Si tu sais l'expliquer simplement, c'est que tu l'as comprise.</p>
        <div class="chips" role="group" aria-label="Notion">${L.map((x, j) => `<button type="button" class="chip" data-j="${j}" aria-pressed="${j === i}">${H.md(x.titre, true)}</button>`).join("")}</div>
        <label class="sr" for="feyTxt">Ton explication</label><textarea id="feyTxt" class="ql-in" rows="6" placeholder="Explique ici « ${H.esc(n.titre.replace(/\$/g, ""))} »…">${H.esc(H.store.get(`bac:fey:${H.m.id}/${H.cid}/${i}`, ""))}</textarea>
        <p><button type="button" class="btn" id="feyOk">Vérifier mon explication</button></p><div id="feyRes" aria-live="polite"></div></div>`;
      z.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { i = +b.dataset.j; H.store.set(`bac:fey:${H.m.id}/${H.cid}`, i); rendre(); });
      z.querySelector("#feyOk").onclick = () => {
        const t = z.querySelector("#feyTxt").value; H.store.set(`bac:fey:${H.m.id}/${H.cid}/${i}`, t);
        if (norm(t).split(" ").length < 12) { z.querySelector("#feyRes").innerHTML = `<p class="fb ko">Écris au moins deux ou trois phrases complètes avant de vérifier.</p>`; return; }
        const res = n.mots.map(g => ({ g, ok: g.some(v => contient(t, v)) })), nb = res.filter(r => r.ok).length;
        z.querySelector("#feyRes").innerHTML = `<p class="warn">Idées clés repérées dans ton explication (${nb}/${res.length}) :</p>
          <div class="fey-kw">${res.map(r => `<span class="${r.ok ? "y" : "n"}">${r.ok ? "✓" : "✗"} ${H.esc(r.g[0])}</span>`).join("")}</div>
          ${nb < res.length && n.aide ? `<div class="ind"><b>💡 Pour compléter</b>${H.md(n.aide)}</div>` : nb === res.length ? `<p class="fb ok">✅ Toutes les idées clés y sont. Relis-toi : est-ce qu'un élève de 3e comprendrait ?</p>` : ""}
          <p class="warn">Le site repère des mots, il ne juge pas si ton raisonnement est juste : relis-toi avec le cours.</p>`;
      };
    };
    rendre();
  }

  /* ---------- ✍️ Réponse libre : questions à trous, réponse tapée, indice ---------- */
  function modeLibre(z) {
    const Q = H.c.libre, cle = `bac:libre:${H.m.id}/${H.cid}`, et = H.store.get(cle, {});
    let i = Math.min(et.i || 0, Q.length - 1); const res = et.r || [];
    const sauver = () => H.store.set(cle, { i, r: res });
    const rendre = () => {
      const q = Q[i], ech = q.texte.replace(/\[\[(.+?)\]\]/g, '<span class="blank" aria-label="mot manquant"></span>');
      z.innerHTML = `<div class="card"><div class="ql-top"><span class="chip">Question ${i + 1} / ${Q.length}</span><span class="chip peche">${H.md(q.titre, true)}</span></div>
        <p class="ql-q">${H.md(ech, true)}</p>
        <label class="sr" for="qlIn">Ta réponse (les mots manquants, dans l'ordre)</label><textarea id="qlIn" class="ql-in" rows="3" placeholder="Écris les mots manquants ici…"></textarea>
        <p><button type="button" class="btn" id="qlOk">Valider</button></p><div id="qlRes" aria-live="polite"></div>
        ${q.indice ? `<details class="ind"><summary>💡 Voir l'indice</summary>${H.md(q.indice)}</details>` : ""}
        <div class="ql-nav"><button type="button" class="btn alt sm" id="qlPrev"${i === 0 ? " disabled" : ""}>‹ Précédent</button>
          <div class="dots" aria-hidden="true">${Q.map((x, j) => `<i class="${j === i ? "cur" : res[j] === 1 ? "ok" : res[j] === 0 ? "ko" : ""}"></i>`).join("")}</div>
          <button type="button" class="btn sm" id="qlNext">${i === Q.length - 1 ? "Terminer" : "Suivant ›"}</button></div></div>`;
      const inp = z.querySelector("#qlIn");
      z.querySelector("#qlOk").onclick = () => {
        const t = inp.value; if (!t.trim()) { inp.focus(); return; }
        const trous = q.mots.map(m => ({ m, ok: m.split("|").some(v => contient(t, v)) })), ok = trous.every(x => x.ok);
        res[i] = ok ? 1 : 0; sauver(); if (!ok) H.erreur(`${H.m.id}/${H.cid}`, q.texte.replace(/\[\[(.+?)\]\]/g, "…"));
        z.querySelector("#qlRes").innerHTML = ok ? `<p class="fb ok">✅ Bravo ! Réponse attendue : <b>${trous.map(x => H.esc(x.m.split("|")[0])).join(" ; ")}</b>.</p>`
          : `<p class="fb ko">❌ Pas tout à fait. ${trous.filter(x => x.ok).length}/${trous.length} mot(s) trouvé(s). Réponse attendue : <b>${trous.map(x => H.esc(x.m.split("|")[0])).join(" ; ")}</b>.</p>`;
        const faits = res.filter(x => x === 0 || x === 1).length;
        if (faits === Q.length) { const r = JSON.parse(localStorage.getItem(H.resKey(H.m, H.cid)) || "{}"), s = res.filter(x => x === 1).length / Q.length * 20, old = r.libre;
          r.libre = { s, best: Math.max(s, old ? Math.max(old.best ?? old.s, old.s) : 0), m: 20 }; localStorage.setItem(H.resKey(H.m, H.cid), JSON.stringify(r));
          z.querySelector("#qlRes").insertAdjacentHTML("beforeend", `<p class="fb ok">🏁 Série terminée : <b>${virgule(s)}/20</b>. La note est enregistrée dans Mon profil.</p>`); }
      };
      inp.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); z.querySelector("#qlOk").click(); } };
      z.querySelector("#qlPrev").onclick = () => { if (i > 0) { i--; sauver(); rendre(); z.querySelector("#qlIn").focus(); } };
      z.querySelector("#qlNext").onclick = () => { if (i < Q.length - 1) { i++; sauver(); rendre(); z.querySelector("#qlIn").focus(); } else { i = 0; res.length = 0; sauver(); rendre(); } };
    };
    rendre();
  }

  /* ---------- 🎧 Écouter : lecture du cours par la voix du navigateur ---------- */
  function modeEcoute(z) {
    const S = window.speechSynthesis;
    if (!S || !window.SpeechSynthesisUtterance) { z.innerHTML = `<div class="card"><h2 class="apx-h">🎧 Écouter le cours</h2><p>Ton navigateur ne sait pas lire le texte à voix haute. Essaie avec Chrome, Edge ou Safari.</p></div>`; return; }
    const parts = H.c.cours.split(/^(?=### )/m).filter(b => b.startsWith("### ")).map(b => ({ titre: b.match(/^### (.*)/)[1], texte: b }));
    const oral = t => t.replace(/\$\$[\s\S]+?\$\$/g, " (voir la formule à l'écran) ").replace(/\$([^$\n]+)\$/g, (m, f) => " " + f.replace(/\\(mathbb\{R\}|R)/g, "R").replace(/\\infty/g, "l'infini").replace(/\\to/g, "tend vers").replace(/\\le(q|qslant)?/g, "inférieur ou égal à").replace(/\\ge(q|qslant)?/g, "supérieur ou égal à").replace(/'/g, " prime").replace(/\^\{?2\}?/g, " au carré").replace(/\\[a-z]+/g, " ").replace(/[{}_^\\]/g, " ") + " ")
      .replace(/^#+ /gm, "").replace(/[*_>`|]/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[💡⚠️✅❌📌]/gu, "").replace(/\s+/g, " ");
    let vit = H.store.get("bac:vitesse", 1);
    z.innerHTML = `<div class="card"><h2 class="apx-h">🎧 Écouter le cours</h2><p class="apx-sub">La voix de ton appareil lit le cours. Les longues formules sont à regarder à l'écran.</p>
      <div class="chips" role="group" aria-label="Vitesse">${[0.8, 1, 1.2].map(v => `<button type="button" class="chip" data-v="${v}" aria-pressed="${v === vit}">${v === 1 ? "Normal" : v < 1 ? "Lent" : "Rapide"}</button>`).join("")}</div>
      <ol class="ec">${parts.map((x, j) => `<li><button type="button" class="btn alt sm" data-p="${j}">▶️ Écouter</button> ${H.md(x.titre, true)}</li>`).join("")}</ol>
      <p><button type="button" class="btn" data-p="tout">▶️ Tout écouter</button> <button type="button" class="btn alt" id="ecPause">⏸️ Pause</button> <button type="button" class="btn alt" id="ecStop">⏹️ Arrêter</button></p></div>`;
    const dire = txt => { S.cancel(); const u = new SpeechSynthesisUtterance(oral(txt)); u.lang = "fr-FR"; u.rate = vit; const fr = S.getVoices().filter(v => /^fr/i.test(v.lang)), v = (window.Pedago && Pedago.voix()) || fr.find(v => v.localService) || fr[0]; if (v) { u.voice = v; u.lang = v.lang; } S.speak(u); };
    z.querySelectorAll("[data-p]").forEach(b => b.onclick = () => dire(b.dataset.p === "tout" ? H.c.cours : parts[+b.dataset.p].texte));
    z.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { vit = +b.dataset.v; H.store.set("bac:vitesse", vit); z.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    z.querySelector("#ecPause").onclick = e => { if (S.paused) { S.resume(); e.target.textContent = "⏸️ Pause"; } else { S.pause(); e.target.textContent = "▶️ Reprendre"; } };
    z.querySelector("#ecStop").onclick = () => S.cancel();
    window.addEventListener("hashchange", () => S.cancel(), { once: true });
  }

  /* ---------- 🌳 Carte mentale ---------- */
  function modeCarte(z) {
    z.innerHTML = `<div class="card"><h2 class="apx-h">🌳 Carte mentale</h2><p>Range les idées du chapitre dans le bon ordre en faisant pousser ton jardin.</p>
      <p><a class="btn" href="${H.lj(H.m, H.cid, "jardin")}">🌼 Ouvrir la carte mentale</a></p></div>`;
  }

  /* ---------- 🧭 Parcours : les étapes conseillées et où tu en es ---------- */
  function modeParcours(z) {
    const r = (() => { try { return JSON.parse(localStorage.getItem(H.resKey(H.m, H.cid)) || "{}"); } catch (e) { return {}; } })();
    const q = H.store.get(`qcm:${H.m.id}/${H.cid}`, null), cartes = H.store.get(`cartes:${H.m.id}/${H.cid}`, []), lib = r.libre, cop = Object.keys(r).filter(k => k.startsWith("copie-"));
    const n20 = x => x ? Math.max(x.best ?? x.s, x.s) / (x.m || 20) * 20 : -1;
    const E = [
      ["lecon", "📖", "Lire la leçon express", "", H.store.get(`bac:vu:${H.m.id}/${H.cid}`, false)],
      ["flash", "🃏", "Apprendre les flashcards", H.c.cartes.length ? `${cartes.length}/${H.c.cartes.length} connues` : "", H.c.cartes.length && cartes.length >= H.c.cartes.length],
      ["qcm", "✅", "Réussir le QCM (12/20 ou plus)", q ? `meilleure note ${virgule(q.s / q.n * 20)}/20` : "", q && q.s / q.n * 20 >= 12],
      ["libre", "✍️", "Répondre aux questions libres", lib ? `${virgule(n20(lib))}/20` : "", lib && n20(lib) >= 12],
      ["feynman", "🗣️", "Expliquer une notion (Feynman)", "", H.c.feynman.some((x, j) => norm(H.store.get(`bac:fey:${H.m.id}/${H.cid}/${j}`, "")).split(" ").length >= 12)],
      [H.annales ? "copie" : "fiche", H.annales ? "📷" : "🧾", H.annales ? "Faire un sujet et corriger ta copie" : "Relire la fiche méthode", cop.length ? `${cop.length} copie(s) corrigée(s)` : "", cop.length > 0],
    ].filter(e => e[0] === "copie" || MODES.some(x => x && x[0] === e[0] && x[3](H)));
    z.innerHTML = `<div class="card"><h2 class="apx-h">🧭 Mon parcours</h2><p class="apx-sub">L'ordre conseillé pour être prêt le jour du bac. Coche-toi au fur et à mesure.</p>
      <ol class="pc">${E.map(e => `<li class="${e[4] ? "fait" : ""}"><span class="pi" aria-hidden="true">${e[4] ? "✓" : e[1]}</span><span><b>${e[2]}</b>${e[3] ? `<small>${H.esc(e[3])}</small>` : ""}</span><a class="btn alt sm" href="#${H.m.id}/${H.cid}/bac/${e[0]}">Y aller<span class="sr"> : ${e[2]}</span></a></li>`).join("")}</ol></div>`;
  }

  /* ---------- 📷 Corriger ma copie : photo locale + grille à cocher ---------- */
  /* ---------- 🪜 Corrigé méthode : repère, étapes, puis solution rédigée (cachée) ---------- */
  async function modeMethode(z) {
    const ids = H.liste.flatMap(s => s.grilles.map(g => ({ g, s })));
    let gid = H.store.get("bac:grille", ""); if (!ids.some(x => x.g === gid)) gid = ids[0].g;
    let G; try { G = await grille(H.m.id, gid); } catch (e) { z.innerHTML = `<div class="card"><p>⚠️ Ce corrigé est introuvable.</p></div>`; return; }
    let en = ""; try { en = await H.lire(`contenu/${H.m.id}/grilles/${gid}.enonce.md`); } catch (e) {}
    const sj = ids.find(x => x.g === gid).s, nom = x => `${x.s.lieu} ${x.s.annee} · ${x.g.split("-ex")[1] ? "exercice " + x.g.split("-ex")[1] : x.g}`;
    z.innerHTML = `<div class="card"><h2 class="apx-h">🪜 Corrigé méthode</h2>
      <label class="sel">Sujet : <select id="mtG">${ids.map(x => `<option value="${H.esc(x.g)}"${x.g === gid ? " selected" : ""}>${H.esc(nom(x))}</option>`).join("")}</select></label>
      <p class="apx-sub">${H.md(G.titre, true)}. Pour chaque question : <b>reconnais</b> le type de question, <b>suis les étapes</b> sur ta feuille, et seulement ensuite <b>ouvre la solution</b> pour comparer.</p>
      ${en ? `<div class="mt-ctx"><p class="mt-t">📄 Le sujet <span class="warn">· fais défiler dans la fenêtre</span></p>
        <div class="mt-sujet cours" tabindex="0" role="region" aria-label="Énoncé de l'exercice, à faire défiler">${H.md(en)}</div>
        <p class="warn">Sujet officiel du baccalauréat ${H.esc(sj.annee)} (${H.esc(sj.lieu)}), retapé pour ce site. Original : <a target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.sujet)}">énoncé complet (PDF, APMEP)</a>.</p></div>`
      : G.contexte ? `<div class="mt-ctx"><p class="mt-t">📄 L'exercice</p><p>${H.md(G.contexte, true)}</p><p class="warn">Énoncé reformulé pour ce site d'après le sujet officiel. Texte original et figures : <a target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.sujet)}">énoncé complet (PDF, APMEP)</a>.</p></div>` : `<p><a class="btn alt sm" target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.sujet)}">📄 Énoncé<span class="sr"> (PDF, APMEP)</span></a></p>`}
      ${G.parties.map((p, i) => `<section class="mt" aria-labelledby="mt${i}"><h3 id="mt${i}"><span class="mt-n" aria-hidden="true">${i + 1}</span>${H.md(p.titre, true)} <span class="warn">(${virgule(p.pts)} pt${p.pts > 1 ? "s" : ""})</span></h3>
        ${p.questions.length ? `<div class="mt-q"><p class="mt-t">📝 Ce qu'on te demande</p><ul>${p.questions.map(q => `<li>${H.md(q, true)}</li>`).join("")}</ul></div>` : ""}
        ${p.repere ? `<p class="mt-rep"><b>🔎 Je reconnais :</b> ${H.md(p.repere, true)}</p>` : ""}
        ${p.etapes.length ? `<p class="mt-t">🪜 La méthode, étape par étape</p><ol class="mt-et">${p.etapes.map(e => `<li>${H.md(e, true)}</li>`).join("")}</ol>` : ""}
        <details class="mt-sol"><summary>✅ Voir la solution rédigée</summary><ul>${p.items.map(it => `<li>${H.md(it, true)}</li>`).join("")}</ul></details>
        ${p.conseils.length ? `<p class="mt-ast">💡 <b>À retenir :</b> ${p.conseils.map(c => H.md(c, true)).join(" ")}</p>` : ""}</section>`).join("")}
      <p><a class="btn sm" href="#${H.m.id}/${H.cid}/bac/copie">📷 J'ai fini : je corrige ma copie avec la grille</a></p>
      <p class="warn">Corrigé méthode rédigé pour ce site (indicatif). Le corrigé complet de l'APMEP reste disponible : <a target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.corrige)}">corrigé détaillé (PDF, APMEP)</a>.</p></div>`;
    z.querySelector("#mtG").onchange = e => { H.store.set("bac:grille", e.target.value); modeMethode(z); };
  }

  async function modeCopie(z) {
    const avec = H.liste.filter(s => s.grilles.length);
    const ids = avec.flatMap(s => s.grilles.map(g => ({ g, s })));
    if (!ids.length) { z.innerHTML = `<div class="card"><p>Aucune grille de correction pour l'instant.</p></div>`; return; }
    let gid = H.store.get("bac:grille", ""); if (!ids.some(x => x.g === gid)) gid = ids[0].g;
    let G; try { G = await grille(H.m.id, gid); } catch (e) { z.innerHTML = `<div class="card"><p>⚠️ Cette grille est introuvable.</p></div>`; return; }
    const sj = ids.find(x => x.g === gid).s, coches = H.store.get(`bac:coche:${gid}`, {});
    const total = G.parties.reduce((t, p) => t + p.pts, 0);
    z.innerHTML = `<div class="card"><h2 class="apx-h">📷 Corriger ma copie <span class="chip on">sans IA · rien n'est envoyé</span></h2>
      <label class="sel">Sujet : <select id="cpG">${ids.map(x => `<option value="${H.esc(x.g)}"${x.g === gid ? " selected" : ""}>${H.esc(x.s.lieu)} ${H.esc(x.s.annee)} · ${H.esc(x.g.split("-ex")[1] ? "exercice " + x.g.split("-ex")[1] : x.g)}</option>`).join("")}</select></label>
      <p class="apx-sub">${H.esc(G.consigne || "Fais l'exercice sur papier, prends ta copie en photo, puis compare-la au corrigé point par point. Coche seulement ce que tu as vraiment écrit.")}</p>
      <p><a class="btn alt sm" target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.sujet)}">📄 Énoncé<span class="sr"> (PDF, APMEP)</span></a> <a class="btn alt sm" target="_blank" rel="noopener" href="${APMEP + encodeURI(sj.corrige)}">✅ Corrigé détaillé<span class="sr"> (PDF, APMEP)</span></a></p>
      <div class="ph"><div class="cop" id="cpPhoto"><div class="drop"><div class="big" aria-hidden="true">📸</div>Ta copie en photo (facultatif)<br><span class="warn">Elle reste sur ton appareil : elle n'est ni envoyée ni enregistrée.</span>
          <p><label class="btn">📷 Prendre / choisir une photo<input type="file" accept="image/*" capture="environment" id="cpFile" class="sr"></label></p></div></div>
        <div id="cpGrille">${G.parties.map((p, pi) => `<fieldset class="col c"><legend>${H.md(p.titre, true)} <span class="warn">(${virgule(p.pts)} pt${p.pts > 1 ? "s" : ""})</span></legend>
          ${p.items.map((it, ii) => `<label class="ck"><input type="checkbox" data-k="${pi}-${ii}"${coches[pi + "-" + ii] ? " checked" : ""}> <span>${H.md(it, true)}</span></label>`).join("")}</fieldset>`).join("")}
          <p><button type="button" class="btn" id="cpOk">Calculer ma note</button></p><div id="cpRes" aria-live="polite"></div></div></div>
      <p class="warn">Grille et barème indicatifs, écrits pour ce site à partir du sujet (le barème officiel détaillé n'est pas publié). En cas de doute, montre ta copie à ton professeur.</p></div>`;
    z.querySelector("#cpG").onchange = e => { H.store.set("bac:grille", e.target.value); modeCopie(z); };
    z.querySelector("#cpFile").onchange = e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f);
      z.querySelector("#cpPhoto").innerHTML = `<img src="${u}" alt="Photo de ta copie (reste sur ton appareil)"><p class="warn">Photo affichée seulement sur ton appareil. <button type="button" class="lienbtn" id="cpSuppr">Retirer la photo</button></p>`;
      z.querySelector("#cpSuppr").onclick = () => { URL.revokeObjectURL(u); modeCopie(z); }; };
    z.querySelectorAll("#cpGrille input").forEach(c => c.onchange = () => { coches[c.dataset.k] = c.checked; H.store.set(`bac:coche:${gid}`, coches); });
    z.querySelector("#cpOk").onclick = () => {
      let pts = 0; const oublis = [], conseils = [];
      G.parties.forEach((p, pi) => { const n = p.items.length, ok = p.items.filter((x, ii) => coches[pi + "-" + ii]).length; pts += p.pts * ok / n;
        p.items.forEach((it, ii) => { if (!coches[pi + "-" + ii]) oublis.push(it); }); if (ok < n) conseils.push(...p.conseils); });
      const s20 = pts / total * 20, r = (() => { try { return JSON.parse(localStorage.getItem(H.resKey(H.m, H.cid)) || "{}"); } catch (e) { return {}; } })(), k = "copie-" + gid, old = r[k];
      r[k] = { s: s20, best: Math.max(s20, old ? Math.max(old.best ?? old.s, old.s) : 0), m: 20 }; localStorage.setItem(H.resKey(H.m, H.cid), JSON.stringify(r));
      oublis.forEach(o => H.erreur(`${H.m.id}/${H.cid}`, `${sj.lieu} ${sj.annee} : ${o}`));
      z.querySelector("#cpRes").innerHTML = `<div class="note-c"><big>${virgule(pts)} / ${virgule(total)}</big><span>soit ${virgule(s20)}/20, d'après ta grille<br><span class="warn">${oublis.length ? `${oublis.length} point(s) ajouté(s) à « Mes erreurs » dans Mon profil` : "Rien à revoir : bravo !"}</span></span></div>
        ${oublis.length ? `<div class="col x"><h3>❌ À revoir</h3><ul>${oublis.map(o => `<li>${H.md(o, true)}</li>`).join("")}</ul></div>` : ""}
        ${conseils.length ? `<div class="col v"><h3>💡 Pour progresser</h3><ul>${[...new Set(conseils)].map(o => `<li>${H.md(o, true)}</li>`).join("")}</ul></div>` : ""}`;
    };
  }

  return { page, norm, contient };
})();
