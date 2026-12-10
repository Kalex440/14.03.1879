/* =====================================================================
   Tuteur tableau : un prof qui écrit la leçon au tableau, étape par étape,
   puis un résumé et un mini-quiz. Les leçons sont dans tableau/lecons.js.
   Adresses : #tableau (toutes les matières), #tableau/<matière>,
   #tableau/<matière>/<leçon>.
   ===================================================================== */
window.Tableau = (function () {
  "use strict";
  const MODES = { exo: ["✏️", "Exercice"], notion: ["📘", "Notion"], revision: ["⚡", "Révision"] };
  let ctx, escH;
  const $ = s => document.querySelector(s);
  const melange = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

  /* texte écrit au tableau : {b:…} {r:…} {v:…} en couleur, ^…^ en exposant */
  const feutre = t => escH(t).replace(/\^([^^]+)\^/g, "<sup>$1</sup>").replace(/\{([brv]):([^{}]*)\}/g, '<span class="tb-$1">$2</span>');

  /* ---------- figures dessinées au tableau ---------- */
  const FIGURES = {
    ln: `<svg viewBox="0 0 420 200" role="img" aria-label="Courbe de ln : elle coupe l'axe des abscisses en x = 1 et coupe une seule fois la droite y = −2">
      <line x1="30" y1="120" x2="410" y2="120" stroke="#1b2333" stroke-width="2"/><line x1="40" y1="190" x2="40" y2="10" stroke="#1b2333" stroke-width="2"/>
      <path class="tb-trace" d="M46 190 C60 150 80 125 100 120 C160 98 260 78 405 62" fill="none" stroke="#2563c9" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="100" cy="120" r="5" fill="#2f9d50"/><text x="92" y="142" class="tb-fx" fill="#2f9d50">1</text>
      <line x1="40" y1="168" x2="405" y2="168" stroke="#d23a3a" stroke-width="2" stroke-dasharray="6 5"/><text x="300" y="188" class="tb-fx" fill="#d23a3a">y = −2</text>
      <circle cx="58" cy="168" r="5" fill="#d23a3a"/><text x="320" y="54" class="tb-fx" fill="#2563c9">y = ln x</text></svg>`,
    titrage: `<svg viewBox="0 0 420 210" role="img" aria-label="Courbe de titrage : le pH monte lentement puis fait un saut brusque au volume équivalent VE">
      <line x1="40" y1="180" x2="410" y2="180" stroke="#1b2333" stroke-width="2"/><line x1="40" y1="190" x2="40" y2="10" stroke="#1b2333" stroke-width="2"/>
      <text x="380" y="200" class="tb-fx" fill="#1b2333">V (mL)</text><text x="8" y="24" class="tb-fx" fill="#1b2333">pH</text>
      <path class="tb-trace" d="M42 160 C120 150 180 140 215 128 C230 122 236 110 240 60 C244 40 270 34 405 28" fill="none" stroke="#2563c9" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="238" y1="180" x2="238" y2="20" stroke="#d23a3a" stroke-width="2" stroke-dasharray="6 5"/><text x="226" y="200" class="tb-fx" fill="#d23a3a">VE</text>
      <text x="252" y="100" class="tb-fx" fill="#2f9d50">saut de pH</text></svg>`,
    glycemie: `<svg viewBox="0 0 420 220" role="img" aria-label="Boucle de régulation : le pancréas libère l'insuline quand la glycémie monte et le glucagon quand elle baisse ; le foie stocke ou libère le glucose">
      <rect x="150" y="10" width="120" height="44" rx="12" fill="#eef4ff" stroke="#2563c9" stroke-width="2.5"/><text x="210" y="38" text-anchor="middle" class="tb-fx" fill="#14284b">Pancréas</text>
      <rect x="150" y="166" width="120" height="44" rx="12" fill="#f3fbf5" stroke="#2f9d50" stroke-width="2.5"/><text x="210" y="194" text-anchor="middle" class="tb-fx" fill="#14284b">Foie</text>
      <path d="M150 40 C110 60 105 150 150 180" fill="none" stroke="#2f9d50" stroke-width="3" marker-end="url(#tbFl)"/><text x="16" y="104" class="tb-fx" fill="#2f9d50">insuline</text><text x="10" y="128" class="tb-fx" fill="#2f9d50">→ stockage</text>
      <path d="M270 40 C310 60 315 150 270 180" fill="none" stroke="#d23a3a" stroke-width="3" marker-end="url(#tbFl2)"/><text x="330" y="104" class="tb-fx" fill="#d23a3a">glucagon</text><text x="318" y="128" class="tb-fx" fill="#d23a3a">→ libération</text>
      <text x="210" y="112" text-anchor="middle" class="tb-fx" fill="#2563c9">glycémie ≈ 1 g/L</text>
      <defs><marker id="tbFl" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f9d50"/></marker><marker id="tbFl2" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d23a3a"/></marker></defs></svg>`,
    adn: `<svg viewBox="0 0 420 210" role="img" aria-label="Tubes de centrifugation : génération 0 une bande lourde, génération 1 une bande intermédiaire, génération 2 une bande intermédiaire et une bande légère">
      ${[["Génération 0", [150]], ["Génération 1", [110]], ["Génération 2", [110, 70]]].map(([n, bandes], i) => {
        const x = 50 + i * 130;
        return `<rect x="${x}" y="30" width="60" height="150" rx="14" fill="#f7fbff" stroke="#6f8fb8" stroke-width="2.5"/>
          ${bandes.map(y => `<rect x="${x + 6}" y="${y}" width="48" height="8" rx="4" fill="${y === 150 ? "#d23a3a" : y === 110 ? "#7a4fd0" : "#2563c9"}"/>`).join("")}
          <text x="${x + 30}" y="202" text-anchor="middle" class="tb-fx" fill="#1b2333">${n}</text>`; }).join("")}
      <text x="372" y="74" class="tb-fx" fill="#2563c9">léger</text><text x="372" y="114" class="tb-fx" fill="#7a4fd0">hybride</text><text x="372" y="154" class="tb-fx" fill="#d23a3a">lourd</text></svg>`
  };

  const toutes = () => window.TableauLecons || {};
  const matiere = id => (ctx.MATIERES || []).find(m => m.id === id) || { id, nom: id, icone: "📚", couleur: "#2563c9" };

  /* ---------- catalogue des leçons ---------- */
  function catalogue(main, matId) {
    const L = toutes(), ids = matId ? [matId] : Object.keys(L);
    const m = matId ? matiere(matId) : null;
    document.title = "Tuteur tableau" + (m ? " · " + m.nom : "");
    main.innerHTML = `${ctx.fil(m ? [["Accueil", "#"], [m.nom, "#" + m.id], ["Tuteur tableau", ""]] : [["Accueil", "#"], ["Tuteur tableau", ""]])}
      <div class="tb">
      <header class="tb-tete"><span class="tb-prof" aria-hidden="true">${ICONE}</span>
        <div><h1>Tuteur tableau${m ? ` · ${escH(m.nom)}` : ""}</h1><p class="mut">Le prof écrit la leçon au tableau, étape par étape. À la fin : un résumé et un mini-quiz.</p></div></header>
      ${ids.map(id => { const mm = matiere(id), ls = L[id] || [];
        return `<section class="tb-mat" style="--c:${escH(mm.couleur)}">${matId ? "" : `<h2><span aria-hidden="true">${escH(mm.icone)}</span> ${escH(mm.nom)}</h2>`}
          ${ls.length ? `<div class="tb-grille">${ls.map(l => { const best = ctx.store.get(`tableau:${id}/${l.id}`, null), [ic, nm] = MODES[l.mode] || MODES.notion;
            return `<a class="tb-carte" href="#tableau/${escH(id)}/${escH(l.id)}"><span class="tb-mode tb-m-${escH(l.mode)}">${ic} ${nm}</span>
              <b>${escH(l.titre)}</b><span class="mut">${escH(l.enonce)}</span>
              <span class="note">${l.etapes.length} étapes · quiz de ${l.quiz.length} questions${best ? ` · ton score : ${best.s}/${best.n}` : ""}</span></a>`; }).join("")}</div>`
          : `<p class="mut">Pas encore de leçon pour cette matière.</p>`}</section>`; }).join("")}
      </div>`;
  }

  const ICONE = `<svg width="30" height="30" viewBox="0 0 32 32"><rect x="5" y="7" width="22" height="15" rx="2" fill="#fff"/><path d="M9 17l4-5 3 3 5-6" stroke="#2563c9" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 26l4-4 4 4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;

  /* ---------- une leçon au tableau ---------- */
  function lecon(main, matId, lec) {
    const m = matiere(matId), [ic, nm] = MODES[lec.mode] || MODES.notion;
    let pos = 0;
    document.title = lec.titre + " · Tuteur tableau";
    main.innerHTML = `${ctx.fil([["Accueil", "#"], [m.nom, "#" + m.id], ["Tuteur tableau", "#tableau/" + m.id], [lec.titre, ""]])}
      <div class="tb" style="--c:${escH(m.couleur)}">
      <div class="tb-demande"><span class="tb-mode tb-m-${escH(lec.mode)}">${ic} ${nm}</span><span>${escH(lec.enonce)}</span></div>
      <section class="tb-board" aria-live="polite">
        <h1 class="tb-ttl">${escH(lec.titre)}</h1>
        <div class="tb-etapes">${lec.etapes.map((s, i) => `<div class="tb-et tb-cache" data-i="${i}"><span class="tb-num">${i + 1}</span><div>
          <h2>${escH(s.t)}</h2>${s.e ? `<div class="tb-ecr"><span class="tb-ecrire">${feutre(s.e)}</span></div>` : ""}
          ${s.f && FIGURES[s.f] ? `<div class="tb-fig">${FIGURES[s.f]}</div>` : ""}
          <p class="tb-expl">${escH(s.x || "")}</p>${s.p ? `<span class="tb-piege">⚠ ${escH(s.p)}</span>` : ""}
          ${s.atoi ? atoiHtml(s.atoi) : ""}</div></div>`).join("")}</div>
        <div class="tb-feutres" aria-hidden="true"><i style="background:#2563c9"></i><i style="background:#d23a3a"></i><i style="background:#2f9d50"></i></div>
      </section>
      <div class="tb-ctl"><button type="button" class="btn" id="tbPrec">◀ Étape précédente</button><div class="tb-dots" aria-hidden="true">${lec.etapes.map(() => "<i></i>").join("")}</div>
        <button type="button" class="btn tb-go" id="tbSuiv">Étape suivante ▶</button></div>
      <section class="tb-fin" id="tbFin" hidden>
        <div class="card"><h2>📝 Résumé</h2><ul>${lec.resume.map(r => `<li>${feutre(r)}</li>`).join("")}</ul>
          <div class="tb-suite"><a class="btn" href="#tableau/${escH(m.id)}">📚 Autres leçons</a><button type="button" class="btn" id="tbRejouer">🔁 Revoir la leçon</button></div></div>
        <div class="card"><h2>🎯 Mini-quiz</h2><div id="tbQuiz"></div><p class="tb-score" id="tbScore" aria-live="polite"></p></div>
      </section></div>`;

    /* « À toi » : réponse en nombre ou à choisir */
    main.querySelectorAll(".tb-atoi").forEach(box => {
      const s = lec.etapes[+box.closest(".tb-et").dataset.i].atoi, out = box.querySelector(".tb-retour");
      const dire = (ok) => { out.className = "tb-retour " + (ok ? "ok" : "ko"); out.textContent = ok ? "Bravo, c'est ça ! ✓" : "Pas tout à fait. Indice : " + s.aide; };
      if (s.choix) box.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { box.querySelectorAll("[data-c]").forEach(x => x.classList.remove("bon", "faux")); const ok = +b.dataset.c === s.bon; b.classList.add(ok ? "bon" : "faux"); dire(ok); });
      else { const inp = box.querySelector("input"), verif = () => { const v = parseFloat(inp.value.replace(",", ".").replace(/\s/g, ""));
          if (isNaN(v)) { out.className = "tb-retour ko"; out.textContent = "Écris un nombre."; return; } dire(Math.abs(v - s.rep) <= s.tol + 1e-9); };
        box.querySelector("button").onclick = verif; inp.onkeydown = e => { if (e.key === "Enter") verif(); }; }
    });

    const afficher = () => {
      main.querySelectorAll(".tb-et").forEach((e, i) => {
        if (i <= pos) { if (e.classList.contains("tb-cache")) { e.classList.remove("tb-cache"); requestAnimationFrame(() => e.classList.add("tb-vue")); } }
        else e.classList.add("tb-cache"), e.classList.remove("tb-vue");
      });
      main.querySelectorAll(".tb-dots i").forEach((d, i) => d.classList.toggle("on", i <= pos));
      $("#tbPrec").disabled = pos === 0;
      $("#tbSuiv").textContent = pos < lec.etapes.length - 1 ? "Étape suivante ▶" : "Résumé et quiz ✓";
      const cur = main.querySelector(`.tb-et[data-i="${pos}"]`); if (cur && pos) cur.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    const finir = () => {
      $("#tbFin").hidden = false; let pts = 0, faits = 0;
      $("#tbQuiz").innerHTML = lec.quiz.map((q, i) => `<div class="tb-q" data-q="${i}"><p>${i + 1}. ${feutre(q.q)}</p><div class="tb-opts">${melange(q.o.map((o, j) => [o, j])).map(([o, j]) => `<button type="button" data-j="${j}">${feutre(o)}</button>`).join("")}</div></div>`).join("");
      $("#tbScore").textContent = "";
      main.querySelectorAll(".tb-q").forEach(qd => qd.querySelectorAll("button").forEach(b => b.onclick = () => {
        if (qd.dataset.fait) return; qd.dataset.fait = 1; faits++;
        const bon = lec.quiz[+qd.dataset.q].b, ok = +b.dataset.j === bon; if (ok) pts++;
        b.classList.add(ok ? "bon" : "faux"); if (!ok) qd.querySelector(`[data-j="${bon}"]`).classList.add("bon");
        if (faits === lec.quiz.length) {
          $("#tbScore").textContent = `Score : ${pts} / ${faits}${pts === faits ? " — parfait ! 🎉" : " — relis le résumé et retente !"}`;
          const cle = `tableau:${m.id}/${lec.id}`, avant = ctx.store.get(cle, null);
          if (!avant || pts >= avant.s) ctx.store.set(cle, { s: pts, n: faits });
        }
      }));
      $("#tbFin").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    $("#tbSuiv").onclick = () => { if (pos < lec.etapes.length - 1) { pos++; afficher(); } else finir(); };
    $("#tbPrec").onclick = () => { if (pos > 0) { pos--; afficher(); } };
    $("#tbRejouer").onclick = () => { pos = 0; $("#tbFin").hidden = true; main.querySelectorAll(".tb-et").forEach(e => e.classList.remove("tb-vue")); afficher(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    clavier = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === "ArrowRight") $("#tbSuiv") && $("#tbSuiv").click(); if (e.key === "ArrowLeft") $("#tbPrec") && $("#tbPrec").click(); };
    document.addEventListener("keydown", clavier);
    afficher();
  }
  const atoiHtml = s => s.choix
    ? `<div class="tb-atoi tb-choix">${s.choix.map((c, k) => `<button type="button" data-c="${k}">${escH(c)}</button>`).join("")}<span class="tb-retour" aria-live="polite"></span></div>`
    : `<div class="tb-atoi"><input inputmode="decimal" aria-label="Ta réponse" placeholder="ta réponse"><button type="button" class="btn">Vérifier</button><span class="tb-retour" aria-live="polite"></span></div>`;

  let clavier = null;
  function quitter() { if (clavier) document.removeEventListener("keydown", clavier); clavier = null; }

  async function page(main, matId, lecId, c) {
    ctx = c; escH = c.esc; quitter();
    const ls = (toutes()[matId] || []), lec = ls.find(l => l.id === lecId);
    if (matId && lecId && lec) lecon(main, matId, lec); else catalogue(main, toutes()[matId] ? matId : null);
  }

  /* bandeau d'invitation affiché sur les pages des matières */
  function invitation(matId, esc) {
    const n = (toutes()[matId] || []).length; if (!n) return "";
    return `<a class="tb-invit" href="#tableau/${esc(matId)}"><span class="tb-prof" aria-hidden="true">${ICONE}</span><span><b>Tuteur tableau : le prof t'explique au tableau, étape par étape</b><span class="note">${n} leçon${n > 1 ? "s" : ""} · exercices, notions et fiches de révision, avec un mini-quiz</span></span><span aria-hidden="true">→</span></a>`;
  }

  return { page, quitter, invitation };
})();
