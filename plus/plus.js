/* =====================================================================
   « Plus » : idées de présentation reprises (sans copier aucun contenu)
   d'un site anglais de révisions, réécrites pour ce site.
   1. 📝 Fiche condensée par chapitre (section « ## Fiche » du .md)
   2. 🌶️ Difficulté en piments sur les exercices (+ XP quand on réussit)
   3. 🏆 Défi de la semaine (contenu/defis.md) + chrono + classement
   4. 🎒 Spécial veille du bac (contenu/veille.md, cases à cocher)
   5. 🔎 Recherche et filtres des chapitres (accueil)
   6. 🆕 Journal des nouveautés (contenu/nouveautes.md, accueil)
   7. 📄 Mes sujets blancs (contenu/sujets-blancs/), autocorrection au barème
   Tout reste dans le stockage local du navigateur (préfixe rs:).
   ===================================================================== */
(function () {
  "use strict";
  let A = {}; // outils fournis par app.js : store, esc, md, lire, entete, fil, MATIERES, listeChapitres, chapitre
  const esc = s => A.esc ? A.esc(s) : String(s);
  const sans = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const LSget = (k, d) => { try { const v = localStorage.getItem("rs:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const LSset = (k, v) => { try { localStorage.setItem("rs:" + k, JSON.stringify(v)); } catch (e) {} };
  const fete = (el, r, txt) => { try { window.Pedago && Pedago.fete(el, r, txt); } catch (e) {} };
  const katexIci = el => { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); } catch (e) {} };
  const jourISO = d => { const x = d || new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const dateFR = iso => { const [a, m, j] = iso.split("-").map(Number); return new Date(a, m - 1, j).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); };
  const duree = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + " h " : "") + (h || m ? m + " min " : "") + (h ? "" : x + " s"); };
  async function sha256(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  /* réponse normalisée : minuscules, sans accents ni espaces, virgule = point */
  const normRep = s => sans(s).replace(/\s+/g, "").replace(/,/g, ".").replace(/[−–—]/g, "-").replace(/^\+/, "");
  /* réponse attendue = un nombre : on garde le premier nombre tapé, écrit simplement (6,0 → 6 ; 0,370 → 0.37 ; « 2000 cm³ » → 2000) */
  const canon = s => { const x = normRep(s).match(/-?\d+(?:\.\d+)?/); return x ? String(parseFloat(x[0])) : normRep(s); };

  /* ---------- 🌶️ piments ---------- */
  function piments(n, petit) {
    n = Math.max(1, Math.min(5, Math.round(n) || 1));
    return `<span class="pl-pim${petit ? " sm" : ""}" role="img" aria-label="Difficulté : ${n} piment${n > 1 ? "s" : ""} sur 5" title="Difficulté ${n}/5">${"🌶️".repeat(n)}<span class="pl-pim-off" aria-hidden="true">${"🌶️".repeat(5 - n)}</span></span>`;
  }
  /* niveau par défaut d'un exercice selon sa place dans la liste (comme 🌱/🌿/🌳) ; ⭐ prépa = 4, dernier prépa = 5 */
  function pimentsExo(x, i, n) {
    if (x.piments) return x.piments;
    if (x.prepa) return i === n - 1 ? 5 : 4;
    const r = n <= 1 ? 0 : i / (n - 1); return r < .3 ? 1 : r < .7 ? 2 : 3;
  }
  function exos(p, m, cid, liste) {
    const faits = LSget("piments", {});
    p.querySelectorAll("section.exo[data-i], section.etude[data-i]").forEach(sec => {
      const i = +sec.dataset.i, x = liste[i]; if (!x) return;
      const n = pimentsExo(x, i, liste.length), cle = `${m.id}/${cid}/${x.id || i}`;
      const tete = sec.querySelector(".pg-exo-tete");
      tete ? tete.insertAdjacentHTML("beforeend", piments(n, true)) : sec.querySelector("h2").insertAdjacentHTML("beforebegin", `<div class="pg-exo-tete">${piments(n, true)}</div>`);
      const z = document.createElement("div"); z.className = "pl-reussi";
      const maj = () => {
        const ok = !!LSget("piments", {})[cle];
        z.innerHTML = ok ? `<span class="pl-ok">✅ Réussi sans la correction : +${n * 10} XP</span> <button type="button" class="btn alt sm pl-annul">Annuler</button>`
          : `<button type="button" class="btn sm pl-ok-btn">✅ Je l'ai réussi sans regarder la correction</button> <span class="note">+${n * 10} XP (${n} 🌶️ × 10)</span>`;
        const b = z.querySelector("button");
        b.onclick = () => { const f = LSget("piments", {}); if (ok) { delete f[cle]; sec.querySelectorAll(".pg-tampon, .pg-bravo-ici").forEach(x => x.remove()); } else f[cle] = n; LSset("piments", f); if (!ok) fete(sec, 1, `+${n * 10} XP 🌶️`); maj(); };
      };
      maj(); sec.appendChild(z);
      void faits;
    });
  }

  /* ---------- 📝 fiche condensée ---------- */
  function fiche(p, m, c) {
    p.innerHTML = `<div class="pl-fiche-barre noprint"><button type="button" class="btn sm" id="plImp">🖨️ Imprimer la fiche</button>
      <a class="btn alt sm" href="#${esc(m.id)}/${esc(c.id)}/cours">📖 Revoir le cours complet</a>
      <span class="note">Une page pour tout revoir : la veille d'un contrôle, dans le bus, avant d'aller dormir.</span></div>
      <div class="pl-roll pl-roll-carte" tabindex="0" aria-label="Fiche condensée (zone à faire défiler)"><article class="card cours pl-fiche" style="--c:${esc(m.couleur)}"><div class="pl-fiche-tete"><span>${esc(m.icone)} ${esc(m.nom)}${c.niveau ? " · " + esc(c.niveau) : ""}</span><b>📝 Fiche condensée : ${esc(c.titre)}</b></div>${A.md(c.fiche)}</article></div>`;
    p.querySelector("#plImp").onclick = () => { document.body.classList.add("pl-imprime"); setTimeout(() => { window.print(); document.body.classList.remove("pl-imprime"); }, 50); };
  }

  /* ---------- 🏆 défis ---------- */
  let DEFIS = null;
  async function defis() {
    if (DEFIS) return DEFIS;
    let t = ""; try { t = await A.lire("contenu/defis.md"); } catch (e) { return (DEFIS = []); }
    DEFIS = t.split(/^(?=### )/m).map(b => b.trim()).filter(b => b.startsWith("### ")).map(b => {
      const titre = b.match(/^### (.*)/)[1].trim(); let reste = b.replace(/^### .*\n?/, "");
      const info = {}; reste = reste.replace(/^\s*(debut|début|matiere|matière|piments|reponse|réponse|format|id)\s*:\s*(.+)$/gim, (x, k, v) => { info[sans(k)] = v.trim(); return ""; });
      const indices = []; reste = reste.replace(/^\s*Indice\s*:\s*(.+)$/gim, (x, v) => { indices.push(v.trim()); return ""; });
      const [enonce, ...corr] = reste.split(/^\s*\**correction\s*:?\**\s*$/im);
      return { id: info.id || sans(titre).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40), titre, debut: info.debut || "2000-01-01", matiere: info.matiere || "maths",
        piments: Math.max(1, Math.min(5, +info.piments || 3)), reponses: (info.reponse || "").toLowerCase().split(/[\s,;]+/).filter(Boolean), format: info.format || "", indices, enonce: enonce.trim(), corr: corr.join("\n").trim() };
    }).sort((a, b) => a.debut < b.debut ? -1 : 1);
    return DEFIS;
  }
  const etatDefis = () => LSget("defis", {});
  function majDefi(id, f) { const e = etatDefis(); e[id] = Object.assign(e[id] || {}, f); LSset("defis", e); return e[id]; }
  let chronoDefi = null;
  async function pageDefi(main, id) {
    document.title = "Défi de la semaine";
    const L = await defis(), auj = jourISO(), dispo = L.filter(d => d.debut <= auj);
    const actuel = dispo[dispo.length - 1], prochain = L.find(d => d.debut > auj);
    const d = id ? dispo.find(x => x.id === id) : actuel;
    const fil = A.fil([["Accueil", "#"], ["Défis", id ? "#defi" : ""]].concat(id ? [[d ? d.titre : "Introuvable", ""]] : []));
    if (!d) { main.innerHTML = fil + `<div class="card"><h1>🏆 Défi de la semaine</h1><p>Pas encore de défi. Reviens lundi ! 🌶️</p></div>`; return; }
    const mat = (A.MATIERES || []).find(m => m.id === d.matiere) || { nom: d.matiere, icone: "🧠", couleur: "#b83232" };
    const st = etatDefis()[d.id] || {}, cetteSemaine = d === actuel;
    const fin = prochain && cetteSemaine ? `Prochain défi : <b>${dateFR(prochain.debut)}</b>.` : "";
    main.innerHTML = fil + `<div class="pl-defi" style="--c:${esc(mat.couleur)}">
      <h1>🏆 ${cetteSemaine ? "Défi de la semaine" : "Ancien défi"}</h1><div class="rule"></div>
      <div class="card pl-defi-carte">
        <div class="pl-defi-tete"><span class="niv">${esc(mat.icone)} ${esc(mat.nom)}</span>${piments(d.piments)}<span class="note">Depuis ${dateFR(d.debut)}</span></div>
        <h2>${A.md(d.titre, true)}</h2>
        <div class="pl-roll" tabindex="0" aria-label="Défi (zone à faire défiler)"><div id="plZone"></div></div>
      </div>
      <p class="card note pl-principe">💡 Le principe : le chrono part quand tu découvres l'énoncé et <b>continue même si tu quittes la page</b>. Le plus rapide de la classe à trouver la bonne réponse gagne le défi. Pour apparaître au classement, envoie tes résultats depuis <a href="#profil">Mon profil</a> : seul ton pseudo est affiché. ${fin}</p>
      <div class="card"><h2>📚 Tous les défis</h2><ul class="pl-liste">${dispo.slice().reverse().map(x => { const s = etatDefis()[x.id] || {}; return `<li><a href="#defi/${esc(x.id)}">${A.md(x.titre, true)}</a> ${piments(x.piments, true)} <span class="note">${x === actuel ? "· cette semaine " : ""}${s.ok ? `· ✅ ${duree(s.s)}` : s.ab ? "· 🏳️ abandonné" : s.t0 ? "· ⏳ en cours" : ""}</span></li>`; }).join("")}</ul></div></div>`;
    const z = main.querySelector("#plZone");
    const dessiner = () => {
      const s = etatDefis()[d.id] || {};
      if (chronoDefi) { clearInterval(chronoDefi); chronoDefi = null; }
      if (!s.t0) {
        z.innerHTML = `<div class="pl-voile"><p>🔒 L'énoncé est caché. Quand tu cliques, ton chrono démarre.</p><button type="button" class="btn" id="plGo">🌶️ Je relève le défi !</button>
          <p class="note">Gain si tu trouves : <b>+${d.piments * 20} XP</b>.</p></div>`;
        z.querySelector("#plGo").onclick = () => { majDefi(d.id, { t0: Date.now(), e: 0 }); dessiner(); };
        return;
      }
      const fini = s.ok || s.ab;
      z.innerHTML = `<div class="pl-enonce">${A.md(d.enonce)}</div>
        ${fini ? "" : `<div class="pl-chrono" aria-live="off">⏱️ <b id="plT">${duree((Date.now() - s.t0) / 1000)}</b></div>
        ${d.indices.length ? `<div class="pl-ind"><button type="button" class="btn alt sm" id="plInd">💡 Un indice</button><ol id="plIndL">${d.indices.slice(0, s.i || 0).map(x => `<li>${A.md(x, true)}</li>`).join("")}</ol></div>` : ""}
        <form class="pl-rep" id="plForm"><label for="plRep"><b>Ta réponse</b>${d.format ? ` <span class="note">(${esc(d.format)})</span>` : ""}</label>
        <div><input id="plRep" autocomplete="off" inputmode="text" required> <button class="btn">Vérifier</button></div><p id="plMsg" aria-live="polite" class="note">${s.e ? `Essais ratés : ${s.e}` : ""}</p></form>
        <p><button type="button" class="btn alt sm" id="plAb">🏳️ J'abandonne, montre-moi la correction</button></p>`}
        ${s.ok ? `<div class="pl-gagne">🎉 Trouvé en <b>${duree(s.s)}</b>${s.e ? ` après ${s.e} essai${s.e > 1 ? "s" : ""} raté${s.e > 1 ? "s" : ""}` : " du premier coup"}${s.i ? `, avec ${s.i} indice${s.i > 1 ? "s" : ""}` : ""} : +${d.piments * 20} XP !</div>` : ""}
        ${s.ab ? `<p class="note">🏳️ Tu as abandonné ce défi : pas d'XP cette fois, mais lis bien la correction. Le prochain sera le bon !</p>` : ""}
        ${fini ? `<details open class="corr-defi"><summary>Correction</summary><div class="corr">${A.md(d.corr)}</div></details>` : ""}`;
      if (fini) return;
      const tt = z.querySelector("#plT"); chronoDefi = setInterval(() => { if (!document.body.contains(tt)) { clearInterval(chronoDefi); chronoDefi = null; return; } tt.textContent = duree((Date.now() - s.t0) / 1000); }, 1000);
      const bi = z.querySelector("#plInd"); if (bi) { const maj = () => { const k = (etatDefis()[d.id] || {}).i || 0; bi.disabled = k >= d.indices.length; bi.textContent = k >= d.indices.length ? "💡 Plus d'indice" : `💡 Indice ${k + 1} / ${d.indices.length}`; }; maj();
        bi.onclick = () => { const k = (etatDefis()[d.id] || {}).i || 0; if (k >= d.indices.length) return; majDefi(d.id, { i: k + 1 }); const li = document.createElement("li"); li.innerHTML = A.md(d.indices[k], true); z.querySelector("#plIndL").appendChild(li); maj(); }; }
      z.querySelector("#plForm").onsubmit = async e => {
        e.preventDefault(); const v = z.querySelector("#plRep").value, msg = z.querySelector("#plMsg");
        if (!normRep(v)) return;
        if (d.reponses.includes(await sha256(canon(v)))) { const now = Date.now(), s2 = etatDefis()[d.id]; majDefi(d.id, { ok: 1, s: Math.round((now - s2.t0) / 1000), p: d.piments, f: jourISO() }); dessiner(); fete(z.querySelector(".pl-gagne"), 1, "Défi relevé ! 🌶️"); }
        else { const s2 = majDefi(d.id, { e: ((etatDefis()[d.id] || {}).e || 0) + 1 }); msg.innerHTML = `❌ Ce n'est pas ça. Vérifie tes calculs et réessaie. <span class="note">(essais ratés : ${s2.e})</span>`; z.querySelector("#plRep").select(); }
      };
      z.querySelector("#plAb").onclick = () => { majDefi(d.id, { ab: 1 }); dessiner(); };
    };
    dessiner(); katexIci(main);
  }
  /* pour l'envoi à Kendji : [[id, secondes, essais ratés]] des défis réussis */
  function resumeDefis() { const e = etatDefis(); return Object.keys(e).filter(k => e[k] && e[k].ok).slice(0, 50).map(k => [k, e[k].s, e[k].e || 0]); }
  /* tableau du bilan de classe : pour chaque défi, les élèves les plus rapides */
  async function bilanDefis(L) {
    const par = {}; L.forEach(d => (d.d || []).forEach(([id, s, e]) => (par[id] = par[id] || []).push({ p: d.p, a: d.a, s, e })));
    const ids = Object.keys(par); if (!ids.length) return "";
    const tous = await defis(), titre = id => { const x = tous.find(t => t.id === id); return x ? A.md(x.titre, true) : esc(id); };
    const ordre = ids.sort((a, b) => { const x = tous.findIndex(t => t.id === a), y = tous.findIndex(t => t.id === b); return y - x; });
    const med = i => ["🥇", "🥈", "🥉"][i] || (i + 1) + ".";
    return `<div class="card classement"><h2>🌶️ Défis de la semaine : les plus rapides</h2><p class="note">Temps entre l'ouverture de l'énoncé et la bonne réponse. À projeter en classe : pseudos seulement.</p>${ordre.map(id => `<h3>${titre(id)}</h3>
      <table class="bilan"><thead><tr><th>Rang</th><th>Élève</th><th>Temps</th><th>Essais ratés</th></tr></thead><tbody>${par[id].sort((a, b) => a.s - b.s).map((x, i) => `<tr><td><b>${med(i)}</b></td><td>${esc(x.p)}</td><td>${duree(x.s)}</td><td>${x.e}</td></tr>`).join("")}</tbody></table>`).join("")}</div>`;
  }

  /* ---------- 🎒 veille du bac ---------- */
  async function pageVeille(main, onglet) {
    document.title = "Spécial veille du bac";
    let t = ""; try { t = await A.lire("contenu/veille.md"); } catch (e) {}
    const parts = t.split(/^(?=## )/m).filter(b => b.startsWith("## ")).map(b => { const [id, nom] = b.match(/^## (.*)/)[1].split("|").map(s => s.trim()); return { id, nom: nom || id, corps: b.replace(/^## .*\n/, "") }; });
    if (!parts.length) { main.innerHTML = `<div class="card"><p>La page arrive bientôt.</p></div>`; return; }
    const cur = parts.find(x => x.id === onglet) || parts[0];
    const coche = LSget("veille", {});
    main.innerHTML = A.fil([["Accueil", "#"], ["Spécial veille du bac", ""]]) + `<h1>🎒 Spécial veille du bac</h1><div class="rule"></div>
      <p class="mut">L'essentiel à revoir dans les dernières heures, matière par matière. Coche ce que tu maîtrises : il ne restera que ce qui coince.</p>
      <div class="tabs pl-onglets" role="tablist">${parts.map(x => `<a role="tab" href="#veille/${esc(x.id)}" aria-selected="${x === cur}" class="${x === cur ? "on" : ""}">${esc(x.nom)}</a>`).join("")}</div>
      <div class="card pl-veille"><div class="pl-roll" tabindex="0" aria-label="Liste à cocher (zone à faire défiler)" id="plV">${A.md(cur.corps)}</div></div>
      <p class="noprint"><button type="button" class="btn alt sm" id="plVImp">🖨️ Imprimer cette page</button> <button type="button" class="btn alt sm" id="plVRaz">↺ Tout décocher</button></p>`;
    const box = main.querySelector("#plV"), cases = [...box.querySelectorAll('input[type="checkbox"]')];
    const prog = document.createElement("div"); prog.className = "pl-prog"; box.before(prog);
    const majProg = () => { const n = cases.filter(c => c.checked).length; prog.innerHTML = `<b>${n} / ${cases.length}</b> points maîtrisés <span class="barre"><i style="width:${cases.length ? Math.round(n / cases.length * 100) : 0}%"></i></span>${n === cases.length && n ? " 🎉 Tu es prêt !" : ""}`; };
    cases.forEach((c, i) => {
      const li = c.closest("li"), cle = cur.id + ":" + sans(li ? li.textContent : i).replace(/\s+/g, " ").trim().slice(0, 80);
      c.disabled = false; c.checked = !!coche[cle]; c.id = "plc" + i; c.setAttribute("aria-label", "Maîtrisé : " + (li ? li.textContent.trim().slice(0, 80) : ""));
      if (li) { li.classList.add("pl-case"); const sp = document.createElement("span"); [...li.childNodes].filter(n => n !== c).forEach(n => sp.appendChild(n)); li.appendChild(sp); const lab = document.createElement("label"); lab.htmlFor = c.id; lab.className = "pl-lab"; lab.appendChild(sp); li.appendChild(lab); }
      c.onchange = () => { const v = LSget("veille", {}); if (c.checked) v[cle] = 1; else delete v[cle]; LSset("veille", v); majProg(); if (c.checked && cases.every(x => x.checked)) fete(box, 1, "Prêt pour le bac ! 🎓"); };
    });
    majProg(); katexIci(box);
    main.querySelector("#plVImp").onclick = () => window.print();
    main.querySelector("#plVRaz").onclick = () => { const v = LSget("veille", {}); Object.keys(v).filter(k => k.startsWith(cur.id + ":")).forEach(k => delete v[k]); LSset("veille", v); cases.forEach(c => c.checked = false); majProg(); };
  }

  /* ---------- 📄 sujets blancs ---------- */
  async function sujetsBlancs() {
    let ids = []; try { ids = (await A.lire("contenu/sujets-blancs/liste.txt")).split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#")).map(l => l.replace(/\.md$/i, "")); } catch (e) {}
    const out = [];
    for (const id of ids) {
      try {
        const { infos, corps } = A.entete(await A.lire(`contenu/sujets-blancs/${id}.md`));
        const exos = corps.split(/^(?=## )/m).filter(b => b.startsWith("## ")).map(b => {
          const titre = b.match(/^## (.*)/)[1].trim(); const reste = b.replace(/^## .*\n?/, "");
          const [enonce, apres = ""] = reste.split(/^\s*\**correction\s*:?\**\s*$/im);
          const [corr, bar = ""] = apres.split(/^\s*\**bar[eè]me\s*:?\**\s*$/im);
          const bareme = bar.split("\n").map(l => l.match(/^\s*[-*]\s*([\d.,]+)\s*(?:pts?|points?)?\s*\|\s*(.+)$/i)).filter(Boolean).map(x => ({ pts: +x[1].replace(",", "."), t: x[2].trim() }));
          return { titre, enonce: enonce.trim(), corr: corr.trim(), bareme };
        });
        out.push({ id, titre: infos.titre || id, matiere: infos.matiere || "maths", duree: +infos.duree || 60, niveau: infos.niveau || "", consignes: infos.consignes || "", exos });
      } catch (e) {}
    }
    return out;
  }
  const cleBlanc = s => `c:${s.matiere}/blanc-${s.id}:myResults`;
  const noteBlanc = s => { try { const r = JSON.parse(localStorage.getItem(cleBlanc(s)) || "{}").blanc; return r ? Math.max(r.best ?? r.s, r.s) : null; } catch (e) { return null; } };
  let chronoBlanc = null;
  async function pageBlancs(main, id) {
    document.title = "Mes sujets blancs";
    const L = await sujetsBlancs(), mat = s => (A.MATIERES || []).find(m => m.id === s.matiere) || { nom: s.matiere, icone: "📄", couleur: "#1f63d6" };
    const v1 = x => String(Math.round(x * 10) / 10).replace(".", ",");
    const s = id && L.find(x => x.id === id);
    if (!s) {
      main.innerHTML = A.fil([["Accueil", "#"], ["Mes sujets blancs", ""]]) + `<h1>📄 Mes sujets blancs</h1><div class="rule"></div>
        <p class="mut">Des sujets <b>écrits pour ce site</b>, au format du bac, avec leur corrigé et un barème. Mets-toi en conditions : chrono, pas de cours, puis corrige-toi honnêtement.</p>
        <div class="grid2">${L.map(x => { const m = mat(x), n = noteBlanc(x); return `<a class="tile" href="#blancs/${esc(x.id)}" style="--c:${esc(m.couleur)}"><span class="niv">${esc(m.icone)} ${esc(m.nom)}${x.niveau ? " · " + esc(x.niveau) : ""}</span><b>${esc(x.titre)}</b>
          <p class="note">⏱️ ${duree(x.duree * 60)} · ${x.exos.length} exercice${x.exos.length > 1 ? "s" : ""}${n !== null ? ` · ta meilleure note : <b>${v1(n)}/20</b>` : ""}</p></a>`; }).join("") || "<p>Les sujets arrivent bientôt.</p>"}</div>`;
      return;
    }
    const m = mat(s), cle = "blanc:" + s.id, st = LSget(cle, {});
    main.innerHTML = A.fil([["Accueil", "#"], ["Mes sujets blancs", "#blancs"], [s.titre, ""]]) + `<div style="--c:${esc(m.couleur)}" class="pl-blanc">
      <span class="niv">${esc(m.icone)} ${esc(m.nom)}${s.niveau ? " · " + esc(s.niveau) : ""}</span><h1 class="tmat">📄 ${esc(s.titre)}</h1><div class="rule"></div>
      <div class="card pl-blanc-barre noprint"><div><b>⏱️ Durée : ${duree(s.duree * 60)}</b>${s.consignes ? `<br><span class="note">${A.md(s.consignes, true)}</span>` : ""}</div>
        <div class="pl-blanc-bts"><span id="plBT" class="pl-chrono" aria-live="off"></span><button type="button" class="btn sm" id="plBGo"></button><button type="button" class="btn alt sm" id="plBImp">🖨️ Imprimer le sujet</button></div></div>
      <div class="pl-roll pl-roll-carte" tabindex="0" aria-label="Sujet (zone à faire défiler)">${s.exos.map((x, i) => `<section class="card pl-bexo" data-i="${i}"><h2>${A.md(x.titre, true)}</h2>${A.md(x.enonce)}<div class="pl-bcorr" hidden></div></section>`).join("")}</div>
      <div class="card noprint" id="plBFin"></div></div>`;
    const bt = main.querySelector("#plBGo"), tt = main.querySelector("#plBT"), fin = main.querySelector("#plBFin");
    const chrono = () => {
      if (chronoBlanc) { clearInterval(chronoBlanc); chronoBlanc = null; }
      const s2 = LSget(cle, {});
      if (!s2.t0 || s2.fini) { tt.textContent = ""; bt.textContent = s2.fini ? "↺ Recommencer l'épreuve" : "▶️ Démarrer l'épreuve"; return; }
      bt.textContent = "⏹️ Arrêter le chrono";
      const tick = () => { if (!document.body.contains(tt)) { clearInterval(chronoBlanc); chronoBlanc = null; return; } const reste = s.duree * 60 - (Date.now() - s2.t0) / 1000; tt.textContent = reste > 0 ? "⏳ " + duree(reste) : "⏰ Temps écoulé !"; tt.classList.toggle("fini", reste <= 0); };
      tick(); chronoBlanc = setInterval(tick, 1000);
    };
    bt.onclick = () => { const s2 = LSget(cle, {}); if (s2.t0 && !s2.fini) LSset(cle, {}); else { LSset(cle, { t0: Date.now() }); main.querySelectorAll(".pl-bcorr").forEach(c => { c.hidden = true; c.innerHTML = ""; }); dessinerFin(); } chrono(); };
    main.querySelector("#plBImp").onclick = () => window.print();
    const total = s.exos.reduce((t, x) => t + x.bareme.reduce((u, b) => u + b.pts, 0), 0) || 20;
    const dessinerFin = (corrige) => {
      if (!corrige) { fin.innerHTML = `<h2>🏁 J'ai terminé</h2><p class="note">Pose ton stylo, puis affiche les corrections. Pour chaque exercice, coche les points du barème que tu as vraiment obtenus.</p><button type="button" class="btn" id="plBCorr">📖 Voir les corrections et me noter</button>`;
        fin.querySelector("#plBCorr").onclick = () => { const s2 = LSget(cle, {}); s2.fini = 1; LSset(cle, s2); chrono(); dessinerFin(true); }; return; }
      main.querySelectorAll(".pl-bexo").forEach(sec => { const x = s.exos[+sec.dataset.i], c = sec.querySelector(".pl-bcorr"); c.hidden = false;
        c.innerHTML = `<details open><summary>Correction</summary><div class="corr">${A.md(x.corr)}</div></details>${x.bareme.length ? `<fieldset class="pl-bar"><legend>Mes points (${v1(x.bareme.reduce((u, b) => u + b.pts, 0))} pts)</legend>${x.bareme.map((b, k) => `<label><input type="checkbox" data-p="${b.pts}"><span><b>${v1(b.pts)} pt${b.pts > 1 ? "s" : ""}</b> · ${A.md(b.t, true)}</span></label>`).join("")}</fieldset>` : ""}`; });
      fin.innerHTML = `<h2>🧮 Ma note</h2><p class="note">Coche honnêtement : c'est pour toi. La note est calculée sur 20.</p><button type="button" class="btn" id="plBNote">Calculer ma note</button> <span id="plBRes" aria-live="polite"></span>`;
      fin.querySelector("#plBNote").onclick = () => {
        const pts = [...main.querySelectorAll(".pl-bar input:checked")].reduce((t, x) => t + +x.dataset.p, 0), note = Math.round(pts / total * 200) / 10;
        let r = {}; try { r = JSON.parse(localStorage.getItem(cleBlanc(s)) || "{}"); } catch (e) {}
        const old = r.blanc ? Math.max(r.blanc.best ?? r.blanc.s, r.blanc.s) : -1; r.blanc = { s: note, best: Math.max(old, note), n: 1 };
        try { localStorage.setItem(cleBlanc(s), JSON.stringify(r)); } catch (e) {}
        fin.querySelector("#plBRes").innerHTML = `<b>${v1(note)}/20</b> (${v1(pts)} / ${v1(total)} points)${old >= 0 ? ` · ta meilleure note : ${v1(Math.max(old, note))}/20` : ""}`;
        fete(fin, note / 20);
      };
      katexIci(main);
    };
    chrono(); dessinerFin(!!st.fini); katexIci(main);
  }

  /* ---------- 🔎 recherche + 🆕 nouveautés + tuiles (accueil) ---------- */
  let INDEX = null;
  async function index() {
    if (INDEX) return INDEX;
    const out = [];
    for (const m of A.MATIERES) for (const cid of await A.listeChapitres(m.id)) {
      let c; try { c = await A.chapitre(m.id, cid); } catch (e) { continue; }
      const brut = [c.resume, c.cours, c.fiche || ""].join("\n").replace(/\$\$?[^$]*\$\$?/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\]\([^)]*\)/g, "]").replace(/[#>*_|`[\]-]+/g, " ").replace(/\s+/g, " ");
      out.push({ m, c, brut, s: sans(c.titre + " " + brut), t: sans(c.titre + " " + c.resume) });
    }
    return (INDEX = out);
  }
  function extrait(x, q) {
    if (!q) return esc(x.c.resume || "");
    const i = sans(x.brut).indexOf(q); if (i < 0) return esc(x.c.resume || "");
    const a = Math.max(0, i - 60), b = Math.min(x.brut.length, i + q.length + 80);
    return (a ? "…" : "") + esc(x.brut.slice(a, i)) + "<mark>" + esc(x.brut.slice(i, i + q.length)) + "</mark>" + esc(x.brut.slice(i + q.length, b)) + (b < x.brut.length ? "…" : "");
  }
  async function nouveautes() {
    let t = ""; try { t = await A.lire("contenu/nouveautes.md"); } catch (e) { return []; }
    return t.split("\n").map(l => l.match(/^\s*[-*]\s*(\d{4}-\d{2}-\d{2})\s*[·|:-]\s*(.+)$/)).filter(Boolean).map(x => ({ d: x[1], t: x[2].trim() })).sort((a, b) => a.d < b.d ? 1 : -1);
  }
  async function accueil(main) {
    const box = main.querySelector(".matieres"); if (!box || main.querySelector(".pl-cherche")) return;
    const niveaux = [...new Set((await index()).map(x => x.c.niveau).filter(Boolean))];
    box.insertAdjacentHTML("beforebegin", `<form class="card pl-cherche" role="search" onsubmit="return false">
      <label for="plQ"><b>🔎 Chercher une notion</b></label>
      <input id="plQ" type="search" placeholder="Ex. : dérivée, mole, Descartes, inconscient…" autocomplete="off">
      <div class="pl-filtres" role="group" aria-label="Filtrer par matière"><button type="button" class="pl-chip on" data-m="">Toutes</button>${A.MATIERES.map(m => `<button type="button" class="pl-chip" data-m="${esc(m.id)}" style="--c:${esc(m.couleur)}">${esc(m.icone)} ${esc(m.nom)}</button>`).join("")}
      ${niveaux.length > 1 ? `<select id="plNiv" aria-label="Filtrer par niveau"><option value="">Tous niveaux</option>${niveaux.map(n => `<option>${esc(n)}</option>`).join("")}</select>` : ""}</div>
      <div id="plRes" aria-live="polite"></div></form>`);
    const f = main.querySelector(".pl-cherche"), q = f.querySelector("#plQ"), res = f.querySelector("#plRes"), niv = f.querySelector("#plNiv");
    let filtre = "";
    const chercher = async () => {
      const mots = sans(q.value.trim()), n = niv ? niv.value : "";
      if (!mots && !filtre && !n) { res.innerHTML = ""; return; }
      const L = (await index()).filter(x => (!filtre || x.m.id === filtre) && (!n || x.c.niveau === n) && (!mots || mots.split(/\s+/).every(w => x.s.includes(w))))
        .sort((a, b) => (mots && b.t.includes(mots)) - (mots && a.t.includes(mots)));
      const w = mots.split(/\s+/)[0];
      res.innerHTML = L.length ? `<p class="note">${L.length} chapitre${L.length > 1 ? "s" : ""}</p><ul class="pl-res">${L.slice(0, 12).map(x => `<li><a href="#${esc(x.m.id)}/${esc(x.c.id)}" style="--c:${esc(x.m.couleur)}"><b>${esc(x.m.icone)} ${esc(x.c.titre)}</b> <span class="niv">${esc(x.m.nom)}${x.c.niveau ? " · " + esc(x.c.niveau) : ""}</span><span class="note">${extrait(x, w)}</span></a></li>`).join("")}</ul>`
        : `<p class="note">Rien trouvé${mots ? ` pour « ${esc(q.value.trim())} »` : ""}. Essaie un autre mot, ou demande à Kendji d'ajouter ce chapitre !</p>`;
    };
    q.addEventListener("input", chercher); if (niv) niv.onchange = chercher;
    f.querySelectorAll(".pl-chip").forEach(b => b.onclick = () => { filtre = b.dataset.m; f.querySelectorAll(".pl-chip").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); chercher(); });
    /* tuiles + journal, après les tuiles « Révision du jour » si elles sont là */
    const L = await defis(), auj = jourISO(), dispo = L.filter(d => d.debut <= auj), actuel = dispo[dispo.length - 1], sd = actuel && etatDefis()[actuel.id];
    const blancs = await sujetsBlancs(), faits = blancs.filter(s => noteBlanc(s) !== null).length;
    const apres = main.querySelector(".pg-accueil") || box;
    const news = await nouveautes(), vu = LSget("vuNews", ""), recent = jourISO(new Date(Date.now() - 3 * 864e5)), estNeuf = x => x.d > vu && x.d >= recent, neuf = news.filter(estNeuf).length;
    apres.insertAdjacentHTML("afterend", `<div class="pl-tuiles">
      <a class="card pg-tuile pl-tuile" href="#defi"><span class="pg-tuile-ic" aria-hidden="true">🏆</span><span><b>🌶️ Défi de la semaine</b><span class="note">${actuel ? (sd && sd.ok ? `✅ Relevé en ${duree(sd.s)} !` : sd && sd.ab ? "Prochain défi lundi" : sd && sd.t0 ? "⏳ Ton chrono tourne…" : `${"🌶️".repeat(actuel.piments)} Qui sera le plus rapide ?`) : "Bientôt"}</span></span></a>
      <a class="card pg-tuile pl-tuile" href="#veille"><span class="pg-tuile-ic" aria-hidden="true">🎒</span><span><b>Spécial veille du bac</b><span class="note">L'essentiel à revoir, matière par matière</span></span></a>
      <a class="card pg-tuile pl-tuile" href="#blancs"><span class="pg-tuile-ic" aria-hidden="true">📄</span><span><b>Mes sujets blancs</b><span class="note">${blancs.length} sujet${blancs.length > 1 ? "s" : ""} au format bac${faits ? ` · ${faits} fait${faits > 1 ? "s" : ""}` : ", avec corrigé"}</span></span></a></div>
      ${news.length ? `<section class="card pl-news" aria-labelledby="plNewsT"><h2 id="plNewsT">🆕 Quoi de neuf ?${neuf ? ` <span class="pl-neuf">${neuf} nouveau${neuf > 1 ? "x" : ""}</span>` : ""}</h2>
        <ul>${news.slice(0, 4).map(x => `<li${estNeuf(x) ? ' class="neuf"' : ""}><time datetime="${x.d}">${new Date(x.d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</time> <span>${A.md(x.t, true)}</span></li>`).join("")}</ul>
        ${news.length > 4 ? `<details><summary>Voir les ${news.length - 4} nouveautés plus anciennes</summary><ul>${news.slice(4).map(x => `<li><time datetime="${x.d}">${new Date(x.d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}</time> <span>${A.md(x.t, true)}</span></li>`).join("")}</ul></details>` : ""}</section>` : ""}`);
    if (news.length) setTimeout(() => LSset("vuNews", news[0].d), 4000);
  }

  window.Plus = {
    init(outils) { A = outils; },
    page(main, nom, arg) { if (chronoDefi) { clearInterval(chronoDefi); chronoDefi = null; } if (chronoBlanc) { clearInterval(chronoBlanc); chronoBlanc = null; }
      return nom === "defi" ? pageDefi(main, arg) : nom === "veille" ? pageVeille(main, arg) : pageBlancs(main, arg); },
    accueil, fiche, exos, piments, resumeDefis, bilanDefis, defis
  };
})();
