/* =====================================================================
   SVT : fiches bilan de TP + animations d'entraînement (fait maison, SVG, sans bibliothèque).
   - Svt.tp(texte, outils) : met en forme la partie « ## TP » d'un chapitre.
   - Animations : dans un chapitre, une ligne <div data-anim="nom"></div> (dans le cours ou dans
     « ## Animations ») est remplacée par l'animation correspondante (liste dans ANIMS, en bas).
   Accessibilité : tout se commande au clavier, retour écrit dans une zone aria-live,
   les SVG ont un titre et une description, rien ne bouge tout seul si « réduire les animations ».
   Rien n'est envoyé : tout se passe dans le navigateur.
   ===================================================================== */
window.Svt = (() => {
  "use strict";
  const calme = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const virg = (x, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace(".", ",");
  const fete = (el, r) => window.Pedago && Pedago.fete && Pedago.fete(el, r);
  let uid = 0;

  /* ------------------------------------------------------------------
     Fiches bilan de TP
     ### Titre du TP          (une fiche)
     Type : ECE / Objectif : … / Durée : …   (lignes d'en-tête facultatives)
     #### Matériel  (liste à cocher)   #### Étapes (pas à pas)   #### Correction (cachée)
     #### Pièges à éviter   #### Sujets similaires (##### sujet, ligne « Pistes : » cachée)
     ------------------------------------------------------------------ */
  function tp(texte, o) {
    const md = o.md;
    const fiches = texte.split(/^(?=### )/m).map(b => b.trim()).filter(b => b.startsWith("### "));
    if (!fiches.length) return `<article class="card cours">${md(texte)}</article>`;
    return `<p class="note">Une fiche par TP : le matériel à préparer, les étapes à suivre, la correction, puis des sujets du même type pour t'entraîner. Imprime-la si tu veux l'avoir au labo.</p>` + fiches.map((b, i) => {
      const titre = b.match(/^### (.*)/)[1];
      const [tete, ...secs] = b.replace(/^### .*\n?/, "").split(/^(?=#### )/m);
      const infos = {}; const resteTete = tete.replace(/^\s*(Type|Objectif|Durée|Duree|Problème|Probleme)\s*:\s*(.+)$/gim, (m, k, v) => { infos[k.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")] = v.trim(); return ""; }).trim();
      const S = {}; secs.forEach(s => { const t = s.match(/^#### (.*)/)[1].trim(); S[t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")] = { t, c: s.replace(/^#### .*\n?/, "").trim() }; });
      const cle = k => Object.keys(S).find(x => x.includes(k));
      const mat = cle("materiel"), eta = cle("etape"), cor = cle("correction"), pie = cle("piege"), sim = cle("similaire");
      const autres = Object.keys(S).filter(k => ![mat, eta, cor, pie, sim].includes(k));
      const id = "tp" + (++uid);
      const liste = txt => txt.split("\n").map(l => l.match(/^\s*(?:[-*]|\d+[.)])\s+(.*)/)).filter(Boolean).map(m => m[1]);
      const etapes = eta ? liste(S[eta].c) : [];
      const sujets = sim ? S[sim].c.split(/^(?=##### )/m).map(x => x.trim()).filter(x => x.startsWith("##### ")).map(x => {
        const [en, ...pi] = x.replace(/^##### .*\n?/, "").split(/^\s*Pistes?\s*:\s*/im);
        return { t: x.match(/^##### (.*)/)[1], en: en.trim(), pi: pi.join("\n").trim() };
      }) : [];
      return `<section class="card sv-tp" id="${id}" aria-labelledby="${id}-t">
        <div class="sv-tp-tete"><h2 id="${id}-t">🔬 ${md(titre, true)}</h2>${infos.type ? `<span class="sv-badge">${esc(infos.type)}</span>` : ""}${infos.duree ? `<span class="sv-badge alt">⏱️ ${esc(infos.duree)}</span>` : ""}</div>
        ${infos.probleme ? `<p class="sv-pb"><b>Problème :</b> ${md(infos.probleme, true)}</p>` : ""}
        ${infos.objectif ? `<p><b>🎯 Objectif :</b> ${md(infos.objectif, true)}</p>` : ""}
        ${resteTete ? md(resteTete) : ""}
        ${mat ? `<h3>🧰 ${esc(S[mat].t)}</h3><p class="note">Coche ce que tu as sur ta paillasse avant de commencer.</p><ul class="sv-mat">${liste(S[mat].c).map((x, j) => `<li><label><input type="checkbox"> ${md(x, true)}</label></li>`).join("")}</ul>` : ""}
        ${etapes.length ? `<h3>🪜 ${esc(S[eta].t)}</h3>
          <div class="sv-pas-bt"><button type="button" class="btn alt sm" data-pas="liste" aria-pressed="true">📋 Toutes les étapes</button> <button type="button" class="btn alt sm" data-pas="un" aria-pressed="false">👣 Une étape à la fois</button></div>
          <ol class="sv-etapes">${etapes.map(x => `<li>${md(x, true)}</li>`).join("")}</ol>
          <div class="sv-un" hidden><p class="sv-un-n note"></p><div class="sv-un-t" aria-live="polite"></div><div class="sv-un-nav"><button type="button" class="btn alt sm" data-un="-1">← Précédente</button> <button type="button" class="btn sm" data-un="1">Suivante →</button></div></div>` : ""}
        ${pie ? `<h3>⚠️ ${esc(S[pie].t)}</h3><div class="sv-pieges">${md(S[pie].c)}</div>` : ""}
        ${autres.map(k => `<h3>${esc(S[k].t)}</h3>${md(S[k].c)}`).join("")}
        ${cor ? `<details class="sv-cor"><summary>✅ ${esc(S[cor].t)} : cherche d'abord, puis ouvre</summary><div class="corr">${md(S[cor].c)}</div></details>` : ""}
        ${sujets.length ? `<h3>🧪 ${esc(S[sim].t)}</h3>${sujets.map(x => `<div class="sv-sujet"><h4>${md(x.t, true)}</h4>${md(x.en)}${x.pi ? `<details><summary>💡 Pistes et éléments de correction</summary><div class="corr">${md(x.pi)}</div></details>` : ""}</div>`).join("")}` : ""}
        <div class="sv-tp-fin"><button type="button" class="btn alt sm" data-imp>🖨️ Imprimer cette fiche</button> <button type="button" class="btn sm" data-fini>🏁 J'ai compris ce TP</button></div>
      </section>`;
    }).join("");
  }
  /* comportements des fiches (délégation : marche aussi après un changement d'onglet) */
  document.addEventListener("click", e => {
    const f = e.target.closest(".sv-tp"); if (!f) return;
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pas) {
      const un = b.dataset.pas === "un";
      f.querySelectorAll("[data-pas]").forEach(x => x.setAttribute("aria-pressed", x === b));
      f.querySelector(".sv-etapes").hidden = un; f.querySelector(".sv-un").hidden = !un;
      if (un) { f.dataset.i = 0; montrerPas(f); }
    }
    if (b.dataset.un) { f.dataset.i = Math.max(0, Math.min(f.querySelectorAll(".sv-etapes li").length - 1, +(f.dataset.i || 0) + +b.dataset.un)); montrerPas(f); }
    if (b.hasAttribute("data-imp")) {
      document.body.classList.add("sv-imprime"); f.classList.add("sv-a-imprimer");
      f.querySelectorAll("details").forEach(d => { d.dataset.etait = d.open ? 1 : 0; d.open = true; });
      const fin = () => { document.body.classList.remove("sv-imprime"); f.classList.remove("sv-a-imprimer"); f.querySelectorAll("details").forEach(d => d.open = d.dataset.etait === "1"); window.removeEventListener("afterprint", fin); };
      window.addEventListener("afterprint", fin); window.print(); setTimeout(fin, 1500);
    }
    if (b.hasAttribute("data-fini")) fete(f, 1);
  });
  function montrerPas(f) {
    const lis = f.querySelectorAll(".sv-etapes li"), i = +f.dataset.i;
    f.querySelector(".sv-un-n").textContent = `Étape ${i + 1} sur ${lis.length}`;
    f.querySelector(".sv-un-t").innerHTML = lis[i].innerHTML;
    f.querySelector('[data-un="-1"]').disabled = i === 0;
    const s = f.querySelector('[data-un="1"]'); s.disabled = i === lis.length - 1; s.textContent = i === lis.length - 1 ? "Dernière étape ✔" : "Suivante →";
  }

  /* ------------------------------------------------------------------
     Outils communs aux animations
     ------------------------------------------------------------------ */
  function cadre(el, titre, intro) {
    el.innerHTML = `<h3 class="sv-t">${titre}</h3>${intro ? `<p class="sv-i">${intro}</p>` : ""}<div class="sv-scene"></div><div class="sv-ctrl"></div><p class="sv-msg" aria-live="polite"></p><div class="sv-defi"></div>`;
    return { scene: el.querySelector(".sv-scene"), ctrl: el.querySelector(".sv-ctrl"), msg: el.querySelector(".sv-msg"), defi: el.querySelector(".sv-defi") };
  }
  const svg = (vb, titre, desc, corps) => { const i = "s" + (++uid); return `<svg viewBox="${vb}" role="img" aria-labelledby="${i}t ${i}d" class="sv-svg"><title id="${i}t">${esc(titre)}</title><desc id="${i}d">${esc(desc)}</desc>${corps}</svg>`; };
  /* boucle d'animation qui s'arrête quand l'élément quitte la page */
  function boucle(el, f) { let on = true, t0 = performance.now(); const tick = t => { if (!on || !el.isConnected) return; if (f((t - t0) / 1000) === false) return; requestAnimationFrame(tick); }; requestAnimationFrame(tick); return () => { on = false; }; }

  /* Défi à questions : gen() renvoie { q, fig?, opts, ok (indice), expl } */
  function defis(zone, gen, titre = "🎯 Défi") {
    let score = 0, total = 0;
    const nouveau = () => {
      const d = gen(); const ordre = d.garder ? d.opts.map((_, i) => i) : melange(d.opts.map((_, i) => i));
      zone.innerHTML = `<div class="sv-defi-box"><p class="sv-dq"><b>${titre} :</b> ${d.q}</p>${d.fig || ""}
        <div class="sv-opts">${ordre.map(i => `<button type="button" class="opt" data-i="${i}">${d.opts[i]}</button>`).join("")}</div>
        <p class="sv-fb" aria-live="polite"></p>
        <div class="sv-dbas"><span class="note">Score : ${score} / ${total}</span> <button type="button" class="btn sm sv-new" hidden>Défi suivant →</button></div></div>`;
      const box = zone.firstElementChild;
      box.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const bon = +b.dataset.i === d.ok; total++; if (bon) score++;
        box.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.i === d.ok) x.classList.add("ok"); });
        if (!bon) b.classList.add("ko");
        box.querySelector(".sv-fb").innerHTML = (bon ? "✅ Bravo ! " : "❌ Pas tout à fait. ") + (d.expl || "");
        box.querySelector(".note").textContent = `Score : ${score} / ${total}`;
        const n = box.querySelector(".sv-new"); n.hidden = false; n.focus();
        if (total % 5 === 0) fete(box, score / total);
      });
      box.querySelector(".sv-new").onclick = nouveau;
    };
    zone.innerHTML = `<button type="button" class="btn sv-go">${titre} : je m'entraîne</button>`;
    zone.querySelector(".sv-go").onclick = nouveau;
  }
  const pioche = pool => () => { const d = pool[Math.floor(Math.random() * pool.length)]; return { ...d }; };

  /* Remettre dans l'ordre : clique les étiquettes dans le bon ordre */
  function ordre(zone, items, consigne, fin) {
    const go = () => {
      const m = melange(items.map((t, i) => ({ t, i }))); const choix = [];
      zone.innerHTML = `<div class="sv-defi-box"><p class="sv-dq"><b>🧩 Remets dans l'ordre :</b> ${consigne}</p>
        <ol class="sv-rang" aria-label="Ton ordre"></ol><div class="sv-opts sv-etiq">${m.map(x => `<button type="button" class="opt" data-i="${x.i}">${x.t}</button>`).join("")}</div>
        <p class="sv-fb" aria-live="polite"></p><div class="sv-dbas"><button type="button" class="btn alt sm sv-annul">↶ Annuler le dernier</button> <button type="button" class="btn sm sv-new" hidden>Recommencer →</button></div></div>`;
      const box = zone.firstElementChild, rang = box.querySelector(".sv-rang"), fb = box.querySelector(".sv-fb");
      const maj = () => { rang.innerHTML = choix.map(i => `<li>${items[i]}</li>`).join(""); box.querySelectorAll(".sv-etiq .opt").forEach(b => b.hidden = choix.includes(+b.dataset.i)); };
      box.querySelectorAll(".sv-etiq .opt").forEach(b => b.onclick = () => {
        choix.push(+b.dataset.i); maj();
        if (choix.length === items.length) {
          const justes = choix.filter((v, k) => v === k).length;
          rang.querySelectorAll("li").forEach((li, k) => li.classList.add(choix[k] === k ? "ok" : "ko"));
          fb.innerHTML = justes === items.length ? `✅ Parfait, tout est dans l'ordre ! ${fin || ""}` : `❌ ${justes} / ${items.length} bien placés. Le bon ordre : <ol>${items.map(t => `<li>${t}</li>`).join("")}</ol>${fin || ""}`;
          box.querySelector(".sv-new").hidden = false; box.querySelector(".sv-annul").hidden = true; box.querySelector(".sv-new").focus();
          fete(box, justes / items.length);
        }
      });
      box.querySelector(".sv-annul").onclick = () => { choix.pop(); maj(); };
      box.querySelector(".sv-new").onclick = go;
    };
    return go;
  }
  /* barre de boutons « défi questions / défi ordre » */
  function doubleDefi(zone, pool, items, consigne, fin) {
    zone.innerHTML = `<div class="sv-dchoix"><button type="button" class="btn sm" data-d="q">🎯 Questions-défis</button> <button type="button" class="btn alt sm" data-d="o">🧩 Remettre dans l'ordre</button></div><div class="sv-dz"></div>`;
    const dz = zone.querySelector(".sv-dz");
    zone.querySelector('[data-d="q"]').onclick = () => { defis(dz, pioche(pool)); dz.querySelector(".sv-go").click(); };
    zone.querySelector('[data-d="o"]').onclick = ordre(dz, items, consigne, fin);
  }

  /* ==================================================================
     1. L'arc réflexe myotatique
     ================================================================== */
  function arcReflexe(el) {
    const z = cadre(el, "🔨 L'arc réflexe myotatique en direct", "Frappe le tendon et suis le trajet du message nerveux, étape par étape. Ensuite, entraîne-toi.");
    const ETAPES = [
      ["1. Étirement", "Le marteau frappe le tendon : le <b>muscle extenseur est étiré</b>.", "tendon"],
      ["2. Récepteur", "Le <b>fuseau neuromusculaire</b>, récepteur situé dans le muscle, détecte l'étirement.", "fuseau"],
      ["3. Message sensitif", "Un <b>message nerveux sensitif (afférent)</b> part dans le neurone sensitif : nerf rachidien, <b>ganglion rachidien</b>, <b>racine dorsale</b>.", "sens"],
      ["4. Centre nerveux", "Dans la <b>moelle épinière</b> (centre nerveux du réflexe), le neurone sensitif fait synapse directement avec le <b>motoneurone</b>.", "moelle"],
      ["5. Message moteur", "Un <b>message moteur (efférent)</b> part dans le motoneurone : <b>racine ventrale</b>, nerf rachidien, jusqu'à la <b>plaque motrice</b>.", "mot"],
      ["6. Contraction", "Le <b>muscle étiré se contracte</b> : c'est la réponse réflexe.", "muscle"],
      ["7. Antagoniste", "En même temps, l'<b>interneurone inhibiteur</b> bloque le motoneurone du <b>muscle antagoniste</b>, qui se relâche : le mouvement est cohérent.", "inter"]
    ];
    z.scene.innerHTML = svg("0 0 520 300", "Schéma de l'arc réflexe myotatique", "Coupe de moelle épinière à gauche, reliée par le nerf rachidien à deux muscles à droite : l'extenseur étiré (en haut) et son antagoniste (en bas). Neurone sensitif en bleu, motoneurone en rouge, interneurone inhibiteur en vert.", `
      <g class="ar-moelle"><ellipse cx="105" cy="150" rx="88" ry="74" fill="#f5e6d3" stroke="#a07850" stroke-width="2"/>
        <path d="M60 95 Q85 130 98 145 Q85 165 55 205 L75 210 Q95 175 105 165 Q115 175 135 210 L155 205 Q125 165 112 145 Q125 130 150 95 L130 92 Q115 120 105 135 Q95 120 80 92 Z" fill="#d9c3a5"/>
        <text x="105" y="250" text-anchor="middle" class="sv-lab">Moelle épinière</text></g>
      <ellipse id="ar-gang" cx="232" cy="88" rx="17" ry="11" fill="#cfe3ff" stroke="#1f63d6" stroke-width="2"/>
      <text x="232" y="66" text-anchor="middle" class="sv-lab sm">ganglion rachidien</text>
      <text x="172" y="70" class="sv-lab sm" text-anchor="end">racine dorsale</text>
      <text x="200" y="256" class="sv-lab sm" text-anchor="middle">racine ventrale</text>
      <text x="320" y="152" class="sv-lab sm" text-anchor="middle">nerf rachidien</text>
      <ellipse id="ar-ext" cx="430" cy="96" rx="78" ry="26" fill="#f2a7a0" stroke="#b83232" stroke-width="2"/>
      <text x="430" y="62" text-anchor="middle" class="sv-lab">Muscle extenseur (étiré)</text>
      <path id="ar-fus" d="M405 96 q5 -8 10 0 t10 0 t10 0" fill="none" stroke="#1f63d6" stroke-width="3"/>
      <ellipse id="ar-ant" cx="430" cy="228" rx="78" ry="24" fill="#f7c9c4" stroke="#b83232" stroke-width="2"/>
      <text x="430" y="272" text-anchor="middle" class="sv-lab">Muscle antagoniste</text>
      <path id="ar-tendon" d="M508 96 L512 96 L512 130" stroke="#8a6a3a" stroke-width="5" fill="none"/>
      <g id="ar-marteau" transform="translate(0 0)"><rect x="478" y="146" width="26" height="12" rx="3" fill="#6b4f2a"/><rect x="489" y="158" width="5" height="34" fill="#8a6a3a"/></g>
      <path id="ar-sens" d="M415 96 C380 96 300 88 250 88 L232 88 C200 88 170 96 150 112 C135 124 120 132 112 150" fill="none" stroke="#1f63d6" stroke-width="3.5"/>
      <path id="ar-mot" d="M100 175 C130 200 170 212 230 205 C300 196 340 140 370 112 L392 104" fill="none" stroke="#c62828" stroke-width="3.5"/>
      <path id="ar-inter" d="M118 140 C128 162 104 182 84 190" fill="none" stroke="#2a7d34" stroke-width="3.5"/>
      <path id="ar-motant" d="M80 195 C110 230 180 238 260 232 C320 228 350 226 360 226" fill="none" stroke="#c62828" stroke-width="3" stroke-dasharray="6 5" opacity=".8"/>
      <circle cx="100" cy="175" r="7" fill="#c62828"/><circle cx="80" cy="195" r="6" fill="#e57373"/><circle cx="104" cy="168" r="3" fill="#1f63d6"/>
      <text x="72" y="190" class="sv-lab sm" text-anchor="end">−</text>
      <circle id="ar-point" r="7" fill="#ffc634" stroke="#3d2e22" stroke-width="1.5" opacity="0"/>
      <g id="ar-num"></g>`);
    const s = z.scene.querySelector("svg"), point = s.querySelector("#ar-point");
    const ids = { tendon: "#ar-tendon", fuseau: "#ar-fus", sens: "#ar-sens", moelle: ".ar-moelle", mot: "#ar-mot", muscle: "#ar-ext", inter: "#ar-inter" };
    z.ctrl.innerHTML = `<button type="button" class="btn sm" data-a="go">🔨 Frapper le tendon</button> <button type="button" class="btn alt sm" data-a="pas">⏭ Étape suivante</button> <button type="button" class="btn alt sm" data-a="zero">↺ Recommencer</button>
      <ol class="sv-steps">${ETAPES.map(e => `<li>${e[0]}</li>`).join("")}</ol>`;
    let k = -1, stop = null;
    const allume = i => {
      s.querySelectorAll(".sv-on").forEach(x => x.classList.remove("sv-on"));
      z.ctrl.querySelectorAll(".sv-steps li").forEach((li, j) => { li.classList.toggle("fait", j < i); li.classList.toggle("ici", j === i); });
      if (i < 0) { s.querySelector("#ar-marteau").setAttribute("transform", "translate(0 0)"); z.msg.innerHTML = ""; point.setAttribute("opacity", 0); s.querySelector("#ar-ext").setAttribute("rx", 78); s.querySelector("#ar-ant").setAttribute("rx", 78); return; }
      const e = ETAPES[i]; s.querySelector(ids[e[2]]).classList.add("sv-on");
      s.querySelector("#ar-marteau").setAttribute("transform", i === 0 ? "translate(10 -24)" : "translate(0 0)");
      z.msg.innerHTML = e[1];
      s.querySelector("#ar-ext").setAttribute("rx", i >= 5 ? 66 : i >= 0 ? 84 : 78);
      s.querySelector("#ar-ant").setAttribute("rx", i >= 6 ? 86 : 78);
      const chemin = { sens: "#ar-sens", mot: "#ar-mot", inter: "#ar-inter" }[e[2]];
      if (stop) stop(); point.setAttribute("opacity", 0);
      if (chemin && !calme()) {
        const p = s.querySelector(chemin), L = p.getTotalLength(); point.setAttribute("opacity", 1);
        stop = boucle(el, t => { const u = Math.min(1, t / 1.3), q = p.getPointAtLength(L * u); point.setAttribute("cx", q.x); point.setAttribute("cy", q.y); if (u >= 1) return false; });
      }
    };
    let auto = null;
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-a]"); if (!b) return;
      if (auto) { clearTimeout(auto); auto = null; }
      if (b.dataset.a === "zero") { k = -1; allume(k); }
      if (b.dataset.a === "pas") { k = (k + 1) % ETAPES.length; allume(k); }
      if (b.dataset.a === "go") {
        k = 0; allume(k);
        if (!calme()) { const suite = () => { if (!el.isConnected) return; if (k < ETAPES.length - 1) { k++; allume(k); auto = setTimeout(suite, 1900); } }; auto = setTimeout(suite, 1900); }
        else z.msg.innerHTML += " <i>(Animations réduites : avance avec « Étape suivante ».)</i>";
      }
    };
    doubleDefi(z.defi, [
      { q: "On sectionne la <b>racine dorsale</b> d'un nerf rachidien. Que devient le réflexe myotatique ?", opts: ["Il disparaît", "Il est conservé", "Il est plus fort"], ok: 0, expl: "La racine dorsale contient les fibres <b>sensitives</b> : le message parti du fuseau n'arrive plus à la moelle, donc plus de réflexe (et perte de sensibilité)." },
      { q: "On sectionne la <b>racine ventrale</b>. Le patient sent-il encore qu'on touche sa jambe ?", opts: ["Oui, mais il ne peut plus la bouger", "Non, et il ne peut plus la bouger", "Oui, et le réflexe est conservé"], ok: 0, expl: "La racine ventrale contient les <b>motoneurones</b> : la commande motrice est coupée, mais la voie sensitive (racine dorsale) est intacte." },
      { q: "Quel est le <b>centre nerveux</b> du réflexe myotatique ?", opts: ["La moelle épinière", "Le cortex moteur", "Le ganglion rachidien"], ok: 0, expl: "Le réflexe myotatique est <b>médullaire</b> : la synapse sensitif → motoneurone est dans la substance grise de la moelle." },
      { q: "Quel est le <b>récepteur</b> du réflexe myotatique ?", opts: ["Le fuseau neuromusculaire", "La plaque motrice", "Le tendon"], ok: 0, expl: "Le fuseau neuromusculaire, dans le muscle, est sensible à l'<b>étirement</b>." },
      { q: "Où se trouvent les <b>corps cellulaires des neurones sensitifs</b> ?", opts: ["Dans le ganglion rachidien", "Dans la substance grise", "Dans le muscle"], ok: 0, expl: "Le ganglion rachidien, sur la racine dorsale, contient les corps cellulaires des neurones sensitifs." },
      { q: "Pourquoi le muscle antagoniste se relâche-t-il pendant le réflexe ?", opts: ["Un interneurone inhibiteur bloque son motoneurone", "Il est trop fatigué", "Le fuseau l'inhibe directement"], ok: 0, expl: "Le neurone sensitif excite aussi un <b>interneurone inhibiteur</b> qui empêche le motoneurone de l'antagoniste d'émettre des messages." },
      { q: "Le message qui va du fuseau vers la moelle est un message…", opts: ["afférent (sensitif)", "efférent (moteur)", "hormonal"], ok: 0, expl: "<b>Afférent</b> = qui arrive au centre nerveux. Efférent = qui en part vers l'effecteur." },
      { q: "À quoi servent les réflexes myotatiques au quotidien ?", opts: ["Au maintien de la posture", "À la digestion", "À la vision"], ok: 0, expl: "Ils corrigent en permanence l'étirement des muscles : c'est ce qui nous maintient debout." }
    ], ETAPES.map(e => e[0].replace(/^\d\. /, "")), "du coup de marteau jusqu'au relâchement de l'antagoniste.");
  }

  /* ==================================================================
     2. Potentiel d'action et codage en fréquence
     ================================================================== */
  function trace(I, x0, x1, y, h, dureeMs = 40) {
    /* renvoie les points d'un enregistrement : repos −70 mV, seuil, PA à +30 mV */
    const v2y = v => y + (40 - v) / 120 * h, pts = [], seuil = 3, n = I >= seuil ? Math.round(I - 2) : 0, debut = 5, fin = dureeMs - 3;
    const pics = Array.from({ length: n }, (_, k) => debut + 1 + k * (fin - debut - 2) / Math.max(1, n));
    for (let t = 0; t <= dureeMs; t += 0.1) {
      let v = -70;
      if (t >= debut && t <= fin && I > 0 && n === 0) v = -70 + Math.min(I * 6, 17) * (1 - Math.exp(-(t - debut) / 1.5));
      pics.forEach(p => { const d = t - p; if (d >= 0 && d < 0.5) v = -70 + 100 * d / 0.5; else if (d >= 0.5 && d < 1.5) v = 30 - 110 * (d - 0.5); else if (d >= 1.5 && d < 3) v = Math.max(v, -80 + 10 * (d - 1.5) / 1.5); });
      pts.push([x0 + (x1 - x0) * t / dureeMs, v2y(v)]);
    }
    return { d: "M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L"), n, v2y };
  }
  function potentielAction(el) {
    const z = cadre(el, "⚡ Potentiel d'action : le message nerveux est codé en fréquence", "Règle l'intensité de la stimulation et observe l'enregistrement d'un neurone (axe des temps : 40 ms).");
    z.scene.innerHTML = svg("0 0 500 250", "Enregistrement du potentiel de membrane d'un neurone", "Courbe du potentiel de membrane en fonction du temps, avec la ligne de repos à −70 mV et le seuil.", `
      <rect x="50" y="10" width="440" height="200" fill="#fbfef8" stroke="#c9d8c0"/>
      <g class="pa-axes"></g><path class="pa-seuil" stroke="#c2410c" stroke-dasharray="6 5" stroke-width="1.6"/>
      <path class="pa-courbe" fill="none" stroke="#1f63d6" stroke-width="2.4"/>
      <rect class="pa-stim" y="222" height="12" fill="#ffc634" stroke="#9a6800"/><text x="50" y="246" class="sv-lab sm">stimulation</text>`);
    const s = z.scene.querySelector("svg");
    const t0 = trace(0, 50, 490, 10, 200);
    s.querySelector(".pa-axes").innerHTML = [30, 0, -50, -70].map(v => `<line x1="46" x2="490" y1="${t0.v2y(v)}" y2="${t0.v2y(v)}" stroke="#e3ecd9"/><text x="42" y="${t0.v2y(v) + 5}" text-anchor="end" class="sv-lab sm">${v}</text>`).join("") + `<text x="8" y="16" class="sv-lab sm">mV</text>`;
    s.querySelector(".pa-seuil").setAttribute("d", `M50 ${t0.v2y(-50)} H490`);
    z.ctrl.innerHTML = `<label class="sv-range">Intensité de la stimulation : <b class="pa-v">0</b> / 10<input type="range" min="0" max="10" step="1" value="0" aria-describedby="${el.id || ""}"></label>`;
    const r = z.ctrl.querySelector("input"), c = s.querySelector(".pa-courbe");
    let stop = null;
    const dessine = () => {
      const I = +r.value, t = trace(I, 50, 490, 10, 200); z.ctrl.querySelector(".pa-v").textContent = I;
      c.setAttribute("d", t.d); const st = s.querySelector(".pa-stim"); st.setAttribute("x", 50 + 440 * 5 / 40); st.setAttribute("width", I ? 440 * 32 / 40 : 0);
      if (!calme()) { const L = c.getTotalLength(); c.style.strokeDasharray = L; if (stop) stop(); stop = boucle(el, u => { const k = Math.min(1, u / .9); c.style.strokeDashoffset = L * (1 - k); if (k >= 1) { c.style.strokeDasharray = ""; return false; } }); }
      z.msg.innerHTML = I === 0 ? "Pas de stimulation : le neurone est au <b>potentiel de repos, −70 mV</b> (intérieur négatif)." :
        t.n === 0 ? `Stimulation <b>trop faible</b> : la membrane se dépolarise un peu mais <b>n'atteint pas le seuil</b>. Aucun potentiel d'action (loi du <b>tout ou rien</b>).` :
        `<b>${t.n} potentiel${t.n > 1 ? "s" : ""} d'action</b> en ~32 ms, soit environ <b>${Math.round(t.n / 0.032)} PA/s</b>. Chaque PA monte toujours à <b>+30 mV</b> : seule la <b>fréquence</b> change avec l'intensité.`;
    };
    r.oninput = dessine; dessine();
    const mini = I => { const t = trace(I, 30, 230, 6, 70); return `<path d="${t.d}" fill="none" stroke="#1f63d6" stroke-width="1.8"/><line x1="30" x2="230" y1="${t.v2y(-50)}" y2="${t.v2y(-50)}" stroke="#c2410c" stroke-dasharray="4 4"/>`; };
    defis(z.defi, () => {
      if (Math.random() < .35) return pioche([
        { q: "Que se passe-t-il quand on augmente l'intensité d'une stimulation au-delà du seuil ?", opts: ["Les PA sont plus nombreux par seconde", "Les PA deviennent plus grands", "Les PA durent plus longtemps"], ok: 0, expl: "L'amplitude d'un PA est constante (+30 mV) : le message est <b>codé en fréquence</b> de PA." },
        { q: "La valeur du potentiel de repos d'un neurone est d'environ…", opts: ["−70 mV", "+30 mV", "0 mV"], ok: 0, expl: "Au repos, l'intérieur est négatif par rapport à l'extérieur : −70 mV." },
        { q: "Un potentiel d'action correspond à…", opts: ["une inversion brève de la polarité de la membrane", "une libération d'hormone", "un arrêt du neurone"], ok: 0, expl: "L'intérieur devient brièvement positif (de −70 à +30 mV), puis tout revient au repos." },
        { q: "« Loi du tout ou rien » signifie que…", opts: ["sous le seuil : aucun PA ; au-dessus : des PA toujours identiques", "plus on stimule, plus le PA est grand", "un neurone ne répond qu'une fois"], ok: 0, expl: "Le seuil décide : pas de PA en dessous, des PA identiques au-dessus." }
      ])();
      let a = hasard(0, 10), b = hasard(0, 10); while (b === a || (a >= 3 && b >= 3 && Math.abs(a - b) < 2)) b = hasard(0, 10);
      const pa = x => x >= 3 ? Math.round(x - 2) : 0, A = pa(a), B = pa(b);
      const ok = A === B ? 2 : A > B ? 0 : 1;
      return { q: "Deux fibres A et B sont enregistrées pendant 40 ms. Laquelle a reçu la stimulation la plus intense ?", garder: true,
        fig: `<div class="sv-duo">${["A", "B"].map((n, i) => svg("0 0 240 84", "Enregistrement " + n, `Fibre ${n} : ${[A, B][i]} potentiels d'action.`, `<text x="6" y="44" class="sv-lab">${n}</text>${mini([a, b][i])}`)).join("")}</div>`,
        opts: ["La fibre A", "La fibre B", "On ne peut pas savoir"], ok,
        expl: ok === 2 ? "Aucune des deux ne fait de PA : les deux stimulations sont sous le seuil, on ne peut pas les comparer avec ces enregistrements." : `La fibre ${ok ? "B" : "A"} émet <b>plus de PA par unité de temps</b> : intensité plus forte (codage en fréquence).` };
    });
  }

  /* ==================================================================
     3. La synapse (et les substances qui la perturbent)
     ================================================================== */
  function synapse(el) {
    const z = cadre(el, "🔗 La synapse chimique (et les drogues)", "Envoie un message, observe la libération du neurotransmetteur, puis teste l'effet de substances qui perturbent la synapse.");
    const MODES = { normal: "Synapse normale", mime: "Substance qui imite le neurotransmetteur", bloque: "Substance qui bloque les récepteurs", recapture: "Substance qui empêche l'élimination du neurotransmetteur" };
    const post = (mode, n) => mode === "bloque" ? 0 : mode === "mime" ? 5 : mode === "recapture" ? Math.min(8, 2 * n) : n;
    const ligne = (n, x0, x1, y) => { let d = `M${x0} ${y}`; const pas = (x1 - x0) / (n + 1); for (let k = 1; k <= n; k++) { const x = x0 + pas * k; d += ` L${x - 3} ${y} L${x} ${y - 22} L${x + 3} ${y + 4} L${x + 6} ${y}`; } return d + ` L${x1} ${y}`; };
    z.scene.innerHTML = svg("0 0 500 270", "Schéma d'une synapse chimique", "En haut le bouton synaptique avec des vésicules de neurotransmetteur, au milieu la fente synaptique, en bas la membrane post-synaptique avec ses récepteurs. À droite, les messages avant et après la synapse.", `
      <path d="M40 0 L40 70 Q40 120 120 120 L200 120 Q280 120 280 70 L280 0 Z" fill="#fde7c8" stroke="#b5762c" stroke-width="2"/>
      <text x="160" y="28" text-anchor="middle" class="sv-lab">Neurone pré-synaptique</text>
      <g class="sy-ves">${[[90, 70], [130, 85], [175, 70], [215, 88], [150, 55], [235, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff6dc" stroke="#b5762c"/><circle cx="${x - 4}" cy="${y - 3}" r="2.6" fill="#7b3fc0"/><circle cx="${x + 4}" cy="${y + 3}" r="2.6" fill="#7b3fc0"/>`).join("")}</g>
      <text x="290" y="140" class="sv-lab sm">fente synaptique</text>
      <rect x="40" y="160" width="240" height="110" fill="#e4f1fb" stroke="#1f63d6" stroke-width="2"/>
      <text x="160" y="250" text-anchor="middle" class="sv-lab">Cellule post-synaptique</text>
      <g class="sy-rec">${[70, 115, 160, 205, 250].map(x => `<path d="M${x - 9} 160 v-9 h5 v6 h8 v-6 h5 v9" fill="#9ec5f0" stroke="#1f63d6" data-x="${x}"/>`).join("")}</g>
      <g class="sy-nt"></g><g class="sy-drogue"></g>
      <text x="330" y="40" class="sv-lab sm">Message pré-synaptique</text><path class="sy-pre" fill="none" stroke="#b5762c" stroke-width="2"/>
      <text x="330" y="190" class="sv-lab sm">Message post-synaptique</text><path class="sy-post" fill="none" stroke="#1f63d6" stroke-width="2"/>`);
    const s = z.scene.querySelector("svg");
    z.ctrl.innerHTML = `<label class="sv-range">Fréquence des PA qui arrivent : <b class="sy-v">2</b><input type="range" min="1" max="4" value="2"></label>
      <label class="sv-sel">Situation : <select>${Object.entries(MODES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
      <button type="button" class="btn sm">▶ Envoyer le message</button>`;
    const r = z.ctrl.querySelector("input"), sel = z.ctrl.querySelector("select");
    let stop = null;
    const joue = () => {
      const n = +r.value, mode = sel.value, m = post(mode, n); z.ctrl.querySelector(".sy-v").textContent = n;
      s.querySelector(".sy-pre").setAttribute("d", ligne(n, 330, 490, 90));
      s.querySelector(".sy-post").setAttribute("d", ligne(m, 330, 490, 240));
      s.querySelector(".sy-drogue").innerHTML = mode === "bloque" ? [70, 115, 160, 205, 250].map(x => `<rect x="${x - 6}" y="146" width="12" height="9" fill="#2a2a2a"/>`).join("") :
        mode === "mime" ? [70, 160, 250].map(x => `<polygon points="${x},142 ${x + 6},152 ${x - 6},152" fill="#d62f6b"/>`).join("") : "";
      s.querySelectorAll(".sy-rec path").forEach(p => p.setAttribute("fill", m ? "#6fd17d" : "#9ec5f0"));
      const nb = mode === "recapture" ? n * 6 : n * 4, g = s.querySelector(".sy-nt");
      const parts = Array.from({ length: nb }, () => ({ x: hasard(70, 250), y0: 120, y1: mode === "bloque" ? 140 : 152, d: Math.random() * .8 }));
      if (stop) stop();
      if (calme()) { g.innerHTML = parts.map(p => `<circle cx="${p.x}" cy="${p.y1 - 4}" r="3" fill="#7b3fc0"/>`).join(""); }
      else stop = boucle(el, t => { g.innerHTML = parts.map(p => { const u = Math.max(0, Math.min(1, (t - p.d) / 1)); return `<circle cx="${p.x}" cy="${(p.y0 + (p.y1 - 4 - p.y0) * u).toFixed(1)}" r="3" fill="#7b3fc0" opacity="${mode === "recapture" ? 1 : u >= 1 ? Math.max(0, 1 - (t - p.d - 1)) : 1}"/>`; }).join(""); if (t > 3) return false; });
      z.msg.innerHTML = {
        normal: `${n} PA arrivent → des vésicules libèrent le <b>neurotransmetteur</b> par exocytose → il se fixe sur les <b>récepteurs</b> → ${m} PA post-synaptiques. Plus il arrive de PA, plus il y a de neurotransmetteur libéré : <b>codage en concentration</b>.`,
        mime: `La substance se fixe <b>sur les récepteurs à la place du neurotransmetteur</b> : la cellule post-synaptique s'active même sans message (ex. : la nicotine imite l'acétylcholine).`,
        bloque: `La substance <b>occupe les récepteurs sans les activer</b> : le neurotransmetteur ne peut plus se fixer, aucun message ne passe (ex. : le curare paralyse les muscles).`,
        recapture: `Le neurotransmetteur <b>reste dans la fente</b> : son action est amplifiée et prolongée (ex. : la cocaïne empêche la recapture de la dopamine → circuit de la récompense suractivé → addiction).`
      }[mode];
    };
    z.ctrl.querySelector("button").onclick = joue; r.oninput = sel.onchange = joue; joue();
    defis(z.defi, () => {
      if (Math.random() < .4) return pioche([
        { q: "Dans une synapse, le message passe d'une cellule à l'autre grâce à…", opts: ["un neurotransmetteur libéré dans la fente", "un courant électrique qui saute la fente", "une hormone transportée par le sang"], ok: 0, expl: "La synapse est <b>chimique</b> : le message électrique devient un message chimique (neurotransmetteur), puis de nouveau électrique." },
        { q: "Au niveau de la synapse, le message nerveux est codé en…", opts: ["concentration de neurotransmetteur", "amplitude des PA", "vitesse de l'influx"], ok: 0, expl: "Plus la fréquence des PA est élevée, plus il y a de neurotransmetteur libéré : <b>codage biochimique en concentration</b>." },
        { q: "Le neurotransmetteur de la synapse neuromusculaire est…", opts: ["l'acétylcholine", "la dopamine", "l'insuline"], ok: 0, expl: "L'acétylcholine se fixe sur les récepteurs de la membrane de la cellule musculaire." },
        { q: "Pourquoi presque toutes les drogues rendent-elles dépendant ?", opts: ["Elles augmentent la dopamine dans le circuit de la récompense", "Elles détruisent tous les neurones", "Elles bloquent la moelle épinière"], ok: 0, expl: "Plus de dopamine = sensation de plaisir qui pousse à recommencer : c'est l'<b>addiction</b>." }
      ])();
      const modes = Object.keys(MODES), mode = modes[hasard(0, 3)], n = hasard(1, 4), m = post(mode, n);
      return { q: `Un neurone reçoit <b>${n}</b> PA. On enregistre <b>${m}</b> PA dans la cellule post-synaptique. Quelle est la situation ?`,
        fig: `<div class="sv-duo">${svg("0 0 240 70", "Message pré-synaptique", n + " potentiels d'action", `<text x="4" y="14" class="sv-lab sm">avant la synapse</text><path d="${ligne(n, 10, 230, 58)}" fill="none" stroke="#b5762c" stroke-width="2"/>`)}${svg("0 0 240 70", "Message post-synaptique", m + " potentiels d'action", `<text x="4" y="14" class="sv-lab sm">après la synapse</text><path d="${ligne(m, 10, 230, 58)}" fill="none" stroke="#1f63d6" stroke-width="2"/>`)}</div>`,
        opts: modes.map(k => MODES[k]), ok: modes.indexOf(mode),
        expl: { normal: "Autant de PA après qu'avant : la synapse transmet normalement.", mime: "Activité forte et constante, sans lien avec le message reçu : la substance active elle-même les récepteurs.", bloque: "Aucun PA après la synapse : les récepteurs sont bloqués.", recapture: "Deux fois plus de PA : le neurotransmetteur s'accumule dans la fente et agit plus longtemps." }[mode] };
    });
  }

  /* ==================================================================
     4. Le motoneurone intègre : sommation spatiale et temporelle
     ================================================================== */
  function sommation(el) {
    const z = cadre(el, "➕ Le motoneurone fait la somme : sommation spatiale et temporelle", "Envoie des messages par les neurones E1, E2 (excitateurs) et I (inhibiteur). Le motoneurone n'envoie un message au muscle que si son potentiel atteint le seuil.");
    z.scene.innerHTML = svg("0 0 500 240", "Un motoneurone et trois neurones qui lui envoient des messages", "À gauche, trois neurones (E1, E2 excitateurs, I inhibiteur) font synapse sur le corps cellulaire du motoneurone. À droite, l'évolution de son potentiel de membrane avec le seuil.", `
      <path d="M10 40 H70" stroke="#2a7d34" stroke-width="4"/><circle cx="76" cy="40" r="7" fill="#2a7d34"/><text x="10" y="30" class="sv-lab">E1</text>
      <path d="M10 100 H70" stroke="#2a7d34" stroke-width="4"/><circle cx="76" cy="100" r="7" fill="#2a7d34"/><text x="10" y="90" class="sv-lab">E2</text>
      <path d="M10 160 H70" stroke="#7b3fc0" stroke-width="4"/><circle cx="76" cy="160" r="7" fill="#7b3fc0"/><text x="10" y="150" class="sv-lab">I</text>
      <circle class="so-corps" cx="120" cy="100" r="34" fill="#f2a7a0" stroke="#b83232" stroke-width="2"/><text x="120" y="105" text-anchor="middle" class="sv-lab sm">moto-</text><text x="120" y="118" text-anchor="middle" class="sv-lab sm">neurone</text>
      <path d="M84 44 L100 76 M84 100 H86 M84 156 L100 124" stroke="#b83232" stroke-width="3"/>
      <path d="M154 100 H200" stroke="#b83232" stroke-width="5"/><text x="160" y="140" class="sv-lab sm">vers le</text><text x="160" y="153" class="sv-lab sm">muscle</text>
      <rect x="215" y="10" width="275" height="200" fill="#fbfef8" stroke="#c9d8c0"/>
      <line class="so-seuil" x1="215" x2="490" stroke="#c2410c" stroke-dasharray="6 5"/><text x="487" y="0" class="sv-lab sm so-tseuil" text-anchor="end">seuil</text>
      <path class="so-courbe" fill="none" stroke="#1f63d6" stroke-width="2.2"/>
      <text x="220" y="228" class="sv-lab sm">← 2 secondes →</text><text x="212" y="0" class="sv-lab sm so-trepos" text-anchor="end">−70</text>
      <g class="so-flash"></g>`);
    const s = z.scene.querySelector("svg"), Y = v => 10 + (40 - v) / 120 * 200;
    s.querySelector(".so-seuil").setAttribute("y1", Y(-55)); s.querySelector(".so-seuil").setAttribute("y2", Y(-55)); s.querySelector(".so-tseuil").setAttribute("y", Y(-55) - 4); s.querySelector(".so-trepos").setAttribute("y", Y(-70) + 4);
    z.ctrl.innerHTML = `<button type="button" class="btn sm" data-e="E1">⚡ E1</button> <button type="button" class="btn sm" data-e="E2">⚡ E2</button> <button type="button" class="btn alt sm" data-e="I">⛔ I</button> <button type="button" class="btn alt sm" data-e="E1+E2">E1 + E2 en même temps</button> <button type="button" class="btn alt sm" data-e="E1+I">E1 + I en même temps</button>
      <ul class="sv-missions"><li data-m="t">Mission 1 : déclencher un PA <b>avec un seul neurone</b> (sommation temporelle)</li><li data-m="s">Mission 2 : déclencher un PA <b>avec deux neurones différents</b> (sommation spatiale)</li><li data-m="i">Mission 3 : envoyer E1 + I et observer qu'<b>aucun PA</b> ne part</li></ul>`;
    let V = -70, hist = [], evts = [], tps = 0, stop = null, dernier = -9, missions = new Set();
    const TAU = .4, W = 2;
    const reussir = (k, txt) => { if (missions.has(k)) return; missions.add(k); const li = z.ctrl.querySelector(`[data-m="${k}"]`); li.classList.add("fait"); li.insertAdjacentHTML("beforeend", " ✅"); z.msg.innerHTML = txt; if (missions.size === 3) fete(el, 1); };
    const demarrer = () => {
      if (stop) return;
      let prec = null;
      stop = boucle(el, t => {
        const dt = prec === null ? 0 : Math.min(.05, t - prec); prec = t; tps += dt;
        V = -70 + (V + 70) * Math.exp(-dt / TAU);
        hist.push([tps, V]); hist = hist.filter(h => h[0] > tps - W);
        const pts = hist.map(h => `${(215 + 275 * (1 - (tps - h[0]) / W)).toFixed(1)} ${Y(h[1]).toFixed(1)}`);
        s.querySelector(".so-courbe").setAttribute("d", pts.length ? "M" + pts.join(" L") : "");
        if (tps - dernier > W + .3 && Math.abs(V + 70) < .2) { stop = null; return false; }
      });
    };
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-e]"); if (!b) return;
      const srcs = b.dataset.e.split("+"); dernier = tps;
      srcs.forEach(x => { V += x === "I" ? -12 : 12; evts.push([tps, x]); });
      evts = evts.filter(v => v[0] > tps - .6);
      if (srcs.includes("I") && srcs.includes("E1")) reussir("i", "E1 excite (+12 mV) mais I inhibe (−12 mV) : les effets s'annulent, le potentiel reste sous le seuil. <b>Pas de PA</b>.");
      if (V >= -55) {
        hist.push([tps, V], [tps + .001, 30], [tps + .004, -80]); V = -75;
        const sources = new Set(evts.filter(v => v[1] !== "I").map(v => v[1]));
        const g = s.querySelector(".so-flash"); g.innerHTML = `<path d="M200 100 H212" stroke="#ffc634" stroke-width="8"/><text x="160" y="180" class="sv-lab sm">🦵 message moteur !</text>`; setTimeout(() => { if (g.isConnected) g.innerHTML = ""; }, 1200);
        if (sources.size >= 2) reussir("s", "Deux neurones différents ont envoyé un message <b>en même temps</b> : leurs effets s'additionnent. C'est la <b>sommation spatiale</b>.");
        else reussir("t", "Un seul neurone a envoyé des messages <b>rapprochés</b> (moins d\'une demi-seconde d\'écart) : le second arrive avant que l'effet du premier ait disparu. C'est la <b>sommation temporelle</b>.");
        evts = [];
      } else if (!srcs.includes("I") || srcs.length === 1) z.msg.innerHTML = srcs.includes("I") ? "Synapse <b>inhibitrice</b> : le potentiel s'éloigne du seuil (hyperpolarisation)." : "Une seule stimulation excitatrice : le potentiel monte un peu, mais <b>reste sous le seuil</b>. Recommence plus vite, ou à deux.";
      demarrer();
      if (calme()) { /* pas de défilement continu : on fige la courbe une seconde plus tard */ }
    };
    demarrer();
    defis(z.defi, pioche([
      { q: "La <b>sommation temporelle</b>, c'est…", opts: ["plusieurs messages rapprochés venant du même neurone", "plusieurs messages simultanés venant de neurones différents", "un message qui dure longtemps"], ok: 0, expl: "Temporelle = dans le temps, un seul neurone qui « insiste »." },
      { q: "La <b>sommation spatiale</b>, c'est…", opts: ["plusieurs messages simultanés venant de neurones différents", "un seul neurone qui envoie deux messages", "un message qui va loin"], ok: 0, expl: "Spatiale = dans l'espace, plusieurs synapses différentes en même temps." },
      { q: "Une synapse inhibitrice…", opts: ["éloigne le potentiel du motoneurone du seuil", "déclenche un PA", "libère de l'acétylcholine sur le muscle"], ok: 0, expl: "Elle empêche la création d'un message nerveux dans le motoneurone." },
      { q: "Le motoneurone reçoit des messages…", opts: ["du cortex moteur et des neurones sensitifs", "uniquement du muscle", "uniquement du cortex moteur"], ok: 0, expl: "Il reçoit les ordres volontaires (faisceaux descendants depuis le cortex moteur) et les messages sensitifs (réflexes)." },
      { q: "Le message que le motoneurone envoie au muscle est…", opts: ["unique, codé en fréquence de PA", "la somme de tous les messages recopiés", "codé en amplitude"], ok: 0, expl: "Le corps cellulaire <b>intègre</b> tout ce qu'il reçoit et émet un message unique, codé en fréquence." },
      { q: "Une cellule musculaire reçoit des messages de…", opts: ["un seul motoneurone", "plusieurs motoneurones", "aucun neurone"], ok: 0, expl: "Un motoneurone peut innerver plusieurs cellules musculaires, mais chaque cellule n'est commandée que par un seul motoneurone." }
    ]));
  }

  /* ==================================================================
     5. Le sarcomère : coulissage actine / myosine
     ================================================================== */
  function sarcomere(el) {
    const z = cadre(el, "💪 Dans le sarcomère : actine, myosine, calcium et ATP", "Les filaments ne raccourcissent pas : ils <b>coulissent</b>. Teste ce qu'il faut pour que ça marche.");
    z.scene.innerHTML = svg("0 0 500 230", "Un sarcomère vu au microscope, schématisé", "Deux stries Z verticales, des filaments fins d'actine accrochés aux stries Z, des filaments épais de myosine au centre avec leurs têtes. Des accolades indiquent la bande A, la bande H et les demi-bandes I.", `<g class="sa"></g>`);
    const g = z.scene.querySelector(".sa");
    z.ctrl.innerHTML = `<label class="sv-chk"><input type="checkbox" class="sa-ca" checked> Ions Ca²⁺ libérés</label> <label class="sv-chk"><input type="checkbox" class="sa-atp" checked> ATP disponible</label>
      <button type="button" class="btn sm" data-a="c">⚡ Message nerveux : contracter</button> <button type="button" class="btn alt sm" data-a="r">😌 Relâcher</button>
      <p class="sa-mes note"></p>`;
    let s = 0, cible = 0, stop = null, bloque = false, phase = 0;
    const dessine = () => {
      const c = 250, L = 150 - 35 * s, act = 125, myo = 100, rows = [60, 100, 140];
      const tete = (x, y, sens) => { const a = (phase % 1) < .5 ? 25 : -10; return `<line x1="${x}" y1="${y}" x2="${x + sens * 10 * Math.cos(a * Math.PI / 180)}" y2="${y - 12}" stroke="#b83232" stroke-width="3"/>`; };
      let h = `<rect x="${c - L}" y="30" width="${2 * L}" height="140" fill="#fff4f2"/>`;
      h += `<line x1="${c - L}" x2="${c - L}" y1="25" y2="175" stroke="#3d2e22" stroke-width="5"/><line x1="${c + L}" x2="${c + L}" y1="25" y2="175" stroke="#3d2e22" stroke-width="5"/>`;
      rows.forEach(y => {
        h += `<line x1="${c - L}" x2="${c - L + act}" y1="${y - 14}" y2="${y - 14}" stroke="#1f63d6" stroke-width="3"/><line x1="${c - L}" x2="${c - L + act}" y1="${y + 14}" y2="${y + 14}" stroke="#1f63d6" stroke-width="3"/>`;
        h += `<line x1="${c + L - act}" x2="${c + L}" y1="${y - 14}" y2="${y - 14}" stroke="#1f63d6" stroke-width="3"/><line x1="${c + L - act}" x2="${c + L}" y1="${y + 14}" y2="${y + 14}" stroke="#1f63d6" stroke-width="3"/>`;
        h += `<rect x="${c - myo}" y="${y - 5}" width="${2 * myo}" height="10" rx="4" fill="#e57373"/>`;
        for (let x = c - myo + 10; x < c - 14; x += 22) h += tete(x, y - 4, -1);
        for (let x = c + 14; x < c + myo - 4; x += 22) h += tete(x, y - 4, 1);
      });
      const H = Math.max(0, 2 * (L - act)), I = L - myo;
      const acc = (x1, x2, y, txt, col) => x2 - x1 < 4 ? "" : `<path d="M${x1} ${y} v-6 M${x1} ${y - 3} H${x2} M${x2} ${y} v-6" stroke="${col}" stroke-width="1.6" fill="none"/><text x="${(x1 + x2) / 2}" y="${y + 12}" text-anchor="middle" class="sv-lab sm" fill="${col}">${txt}</text>`;
      h += acc(c - myo, c + myo, 200, "bande A (myosine)", "#b83232") + (H > 4 ? acc(c - H / 2, c + H / 2, 22, "bande H", "#9a6800") : "") + acc(c - L, c - myo, 200, "½ I", "#1f63d6") + acc(c + myo, c + L, 200, "½ I", "#1f63d6");
      h += `<text x="${c - L}" y="20" text-anchor="middle" class="sv-lab sm">strie Z</text>`;
      g.innerHTML = h;
      const um = v => virg(v / 125, 2); /* échelle : 125 unités = 1 µm (bande A = 1,6 µm) */
      z.ctrl.querySelector(".sa-mes").innerHTML = `Sarcomère : <b>${um(2 * L)} µm</b> · bande A : <b>${um(2 * myo)} µm</b> (ne change pas) · bande H : <b>${um(H)} µm</b> · bande I : <b>${um(2 * I)} µm</b>`;
    };
    const aller = () => {
      if (stop) stop();
      if (calme()) { s = cible; dessine(); return; }
      stop = boucle(el, t => { const v = .6; s += Math.sign(cible - s) * Math.min(Math.abs(cible - s), v / 60); phase += .06; dessine(); if (Math.abs(cible - s) < 1e-3) { s = cible; phase = 0; dessine(); return false; } });
    };
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-a]"); if (!b) return;
      const ca = z.ctrl.querySelector(".sa-ca").checked, atp = z.ctrl.querySelector(".sa-atp").checked;
      if (b.dataset.a === "c") {
        if (!ca) { z.msg.innerHTML = "Sans <b>ions calcium</b> libérés dans le cytoplasme, les têtes de myosine ne peuvent pas se fixer sur l'actine : <b>pas de contraction</b>."; return; }
        if (!atp) { z.msg.innerHTML = "Les têtes de myosine se fixent sur l'actine, mais sans <b>ATP</b> elles ne peuvent ni pivoter ni se détacher : le muscle reste <b>bloqué</b> (c'est la rigidité cadavérique)."; bloque = true; return; }
        bloque = false; cible = 1; aller(); z.msg.innerHTML = "Ca²⁺ libéré → les têtes de myosine se fixent sur l'actine, <b>pivotent grâce à l'ATP</b>, se détachent, recommencent : les filaments d'actine <b>coulissent</b> vers le centre. Le sarcomère raccourcit, la bande A reste identique.";
      } else {
        if (bloque || !atp) { z.msg.innerHTML = "Sans ATP, les têtes restent accrochées : le muscle <b>ne peut pas se relâcher</b>. Remets de l'ATP."; bloque = !atp; return; }
        cible = 0; aller(); z.msg.innerHTML = "Le calcium est repompé dans le réticulum sarcoplasmique : les têtes se détachent, le sarcomère reprend sa longueur.";
      }
    };
    dessine();
    defis(z.defi, pioche([
      { q: "Pendant la contraction, quelle longueur <b>ne change pas</b> ?", opts: ["La bande A", "La bande H", "Le sarcomère"], ok: 0, expl: "La bande A correspond à la longueur des filaments de myosine, qui ne raccourcissent pas." },
      { q: "Pendant la contraction, la bande H…", opts: ["diminue", "augmente", "ne change pas"], ok: 0, expl: "Les filaments d'actine glissent vers le centre et se rapprochent : la zone sans actine (bande H) se réduit." },
      { q: "Quel ion déclenche la fixation des têtes de myosine sur l'actine ?", opts: ["Ca²⁺", "Na⁺", "Cl⁻"], ok: 0, expl: "Le PA musculaire fait sortir le Ca²⁺ du réticulum sarcoplasmique ; l'augmentation du Ca²⁺ libre permet l'interaction actine-myosine." },
      { q: "À quoi sert l'ATP dans la contraction ?", opts: ["Au pivotement des têtes de myosine", "À fabriquer l'actine", "À transmettre le message dans le nerf"], ok: 0, expl: "L'énergie de l'ATP permet le pivotement de la tête de myosine, puis son détachement." },
      { q: "Le sarcomère est…", opts: ["l'unité contractile de la myofibrille", "une cellule nerveuse", "un organite qui produit l'ATP"], ok: 0, expl: "Une myofibrille est une succession de sarcomères, délimités par deux stries Z." },
      { q: "Dans certaines myopathies, la <b>dystrophine</b> est absente. Conséquence ?", opts: ["Les cellules musculaires dégénèrent", "Le muscle se contracte plus fort", "Le cerveau ne commande plus rien"], ok: 0, expl: "La dystrophine relie l'actine à la matrice extracellulaire ; sans elle, les contractions répétées abîment la cellule, qui dégénère." },
      { q: "Ordre de taille, du plus grand au plus petit :", opts: ["muscle → faisceau → cellule (fibre) → myofibrille → sarcomère", "muscle → sarcomère → cellule → faisceau", "cellule → muscle → myofibrille → faisceau"], ok: 0, expl: "Organe → faisceau → cellule musculaire → myofibrille → sarcomère → filaments." }
    ]));
  }

  /* ==================================================================
     6. Respiration ou fermentation ?
     ================================================================== */
  function voiesAtp(el) {
    const z = cadre(el, "🔋 D'où vient l'ATP ? Respiration ou fermentation", "Choisis l'effort : suis le glucose et compte l'ATP produit.");
    z.scene.innerHTML = svg("0 0 500 250", "Une cellule musculaire et ses deux voies de production d'ATP", "Le glucose entre dans le cytoplasme et devient du pyruvate (glycolyse). Avec dioxygène, le pyruvate entre dans la mitochondrie (cycle de Krebs, chaîne respiratoire). Sans, il devient du lactate (fermentation).", `
      <rect x="10" y="10" width="480" height="230" rx="30" fill="#fff4f2" stroke="#b83232" stroke-width="2"/><text x="24" y="34" class="sv-lab">Cellule musculaire (cytoplasme)</text>
      <text x="30" y="132" class="sv-lab">Glucose</text><text x="30" y="148" class="sv-lab sm">(6 C)</text>
      <path d="M100 128 H170" stroke="#3d2e22" stroke-width="2" marker-end="url(#fl)"/><text x="105" y="118" class="sv-lab sm">glycolyse</text>
      <text x="178" y="132" class="sv-lab">2 pyruvates</text><text x="178" y="148" class="sv-lab sm">(3 C)</text>
      <g class="va-r"><ellipse cx="380" cy="80" rx="95" ry="50" fill="#ffe0b8" stroke="#b5762c" stroke-width="2"/><path d="M300 80 q10 -25 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#b5762c" stroke-width="2"/>
        <text x="380" y="48" text-anchor="middle" class="sv-lab sm">mitochondrie</text><text x="380" y="108" text-anchor="middle" class="sv-lab sm">Krebs (matrice) + chaîne</text><text x="380" y="121" text-anchor="middle" class="sv-lab sm">respiratoire (crêtes)</text>
        <path d="M268 118 L296 100" stroke="#3d2e22" stroke-width="2" marker-end="url(#fl)"/><text x="410" y="152" class="sv-lab sm" text-anchor="middle">+ O₂ → CO₂ + H₂O</text></g>
      <g class="va-f"><path d="M268 140 L310 190" stroke="#3d2e22" stroke-width="2" marker-end="url(#fl)"/><text x="315" y="206" class="sv-lab">2 lactates</text><text x="315" y="222" class="sv-lab sm">sans O₂, dans le cytoplasme</text></g>
      <defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#3d2e22"/></marker></defs>
      <circle class="va-pt" r="8" fill="#ffc634" stroke="#3d2e22" opacity="0"/>
      <g class="va-atp"></g>`);
    const s = z.scene.querySelector("svg");
    z.ctrl.innerHTML = `<button type="button" class="btn sm" data-v="r">🏃 Effort long (footing, marathon)</button> <button type="button" class="btn sm" data-v="f">💥 Effort bref et intense (sprint)</button>`;
    let stop = null;
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-v]"); if (!b) return; const r = b.dataset.v === "r";
      s.querySelector(".va-r").style.opacity = r ? 1 : .3; s.querySelector(".va-f").style.opacity = r ? .3 : 1;
      const total = r ? 36 : 2, pt = s.querySelector(".va-pt"), atp = s.querySelector(".va-atp");
      const chemin = r ? [[60, 160], [210, 160], [290, 105], [380, 80]] : [[60, 160], [210, 160], [300, 185], [340, 200]];
      const fin = () => { atp.innerHTML = `<text x="30" y="200" class="sv-lab">ATP produits : ${total} par glucose${r ? " (environ)" : ""}</text>`; };
      if (stop) stop();
      if (calme()) { pt.setAttribute("opacity", 0); fin(); }
      else { pt.setAttribute("opacity", 1); stop = boucle(el, t => { const u = Math.min(1, t / 2.4), k = Math.min(2, Math.floor(u * 3)), f = u * 3 - k, a = chemin[k], c = chemin[k + 1];
        pt.setAttribute("cx", a[0] + (c[0] - a[0]) * f); pt.setAttribute("cy", a[1] + (c[1] - a[1]) * f);
        atp.innerHTML = `<text x="30" y="200" class="sv-lab">ATP produits : ${Math.round((k === 0 ? 2 * f : k === 1 ? 2 : 2 + (total - 2) * f) || 0)}</text>`; if (u >= 1) { fin(); return false; } }); }
      z.msg.innerHTML = r ? "Effort long : le dioxygène arrive en quantité suffisante. Le glucose est <b>complètement oxydé</b> : glycolyse (cytoplasme), cycle de Krebs (matrice), chaîne respiratoire (crêtes). Rendement élevé, mais voie plus lente." :
        "Effort bref et intense : il faut de l'ATP <b>tout de suite</b>. La fermentation lactique est <b>rapide</b>, n'a pas besoin de dioxygène, mais l'oxydation du glucose est <b>incomplète</b> : seulement 2 ATP par glucose, et production de lactate.";
    };
    const tri = [["Se déroule en partie dans la mitochondrie", 0], ["Nécessite du dioxygène", 0], ["Produit du lactate", 1], ["Rend une trentaine d'ATP par glucose", 0], ["Rend 2 ATP par glucose", 1], ["Commence par la glycolyse", 2], ["Voie principale d'un sprint de 10 secondes", 1], ["Voie principale d'un marathon", 0], ["Rejette du CO₂ et de l'eau", 0], ["Oxyde complètement le glucose", 0], ["Oxyde incomplètement le glucose", 1], ["Utilise la chaîne respiratoire des crêtes mitochondriales", 0], ["Produit du pyruvate", 2], ["Fonctionne sans dioxygène", 1], ["Régénère de l'ATP", 2], ["Produit du pouvoir réducteur NADH,H⁺ réoxydé grâce à O₂", 0]];
    defis(z.defi, () => { const [t, ok] = tri[hasard(0, tri.length - 1)]; return { q: `« ${t} » : c'est vrai pour…`, garder: true, opts: ["la respiration", "la fermentation", "les deux"], ok, expl: ["Respiration : oxydation complète du glucose grâce au dioxygène, dans le cytoplasme puis la mitochondrie.", "Fermentation lactique : rapide, sans O₂, dans le cytoplasme, peu d'ATP et du lactate.", "Les deux voies commencent par la glycolyse dans le cytoplasme et servent à régénérer l'ATP."][ok] }; }, "🎯 Trie");
  }

  /* ==================================================================
     7. Simulateur de glycémie
     ================================================================== */
  function simGlycemie(evts, mode) {
    /* modèle simple et qualitatif (pas un modèle médical) : pas de 3 min sur 14 h */
    const dt = .05, N = 14 / dt, res = [], c0 = .25;
    let G = mode === "t1" ? 1.6 : mode === "t2" ? 1.2 : 1, I = mode === "t2" ? .4 : 0, Gc = 0, Gly = .6;
    const beta = mode === "t1" ? 0 : mode === "t2" ? 2.2 : 1, sens = mode === "t2" ? .25 : 1;
    for (let k = 0; k <= N; k++) {
      const t = k * dt; let absorb = 0, effort = 0;
      evts.forEach(e => { const d = t - e.t; if (d < 0) return; if (e.k === "repas") absorb += 2.0 * d * Math.exp(-d / .6) / .36; if (e.k === "effort" && d < 1) effort += .6; });
      const cibleI = beta * Math.max(0, G - 1) * 2, cibleGc = mode === "t1" ? 0 : Math.max(0, 1 - G) * 5;
      I += (cibleI - I) * Math.min(1, dt / .2); Gc += (cibleGc - Gc) * Math.min(1, dt / .2);
      const stocke = 1.2 * sens * I, libere = Gly > .02 ? c0 + 1.2 * Gc + (mode === "t2" ? .15 : 0) : 0, rein = Math.max(0, G - 1.8) * .8;
      Gly = Math.max(0, Math.min(1, Gly + (stocke - libere + c0) * .12 * dt));
      G = Math.max(.4, Math.min(3, G + (absorb - c0 - effort * G - stocke + libere - rein) * dt));
      res.push({ t, G, I, Gc, Gly });
    }
    return res;
  }
  function glycemie(el) {
    const z = cadre(el, "🍬 Simulateur de glycémie : insuline, glucagon et diabètes", "Ajoute des repas et des efforts dans la journée, choisis la personne, puis déplace le curseur pour voir ce que font le pancréas et le foie. (Modèle simplifié pour comprendre, pas un outil médical.)");
    z.scene.innerHTML = svg("0 0 500 270", "Courbes de glycémie et d'hormones sur une journée", "Glycémie en vert (g/L) sur 14 heures, avec la zone normale autour de 1 g/L ; insuline en bleu et glucagon en orange, en pointillés.", `
      <rect x="44" y="10" width="446" height="190" fill="#fbfef8" stroke="#c9d8c0"/>
      <rect class="gl-zone" x="44" width="446" fill="#dff3dc"/><g class="gl-ax"></g>
      <path class="gl-ins" fill="none" stroke="#1f63d6" stroke-width="2" stroke-dasharray="5 4"/>
      <path class="gl-glu" fill="none" stroke="#e07b00" stroke-width="2" stroke-dasharray="5 4"/>
      <path class="gl-g" fill="none" stroke="#2a7d34" stroke-width="3"/>
      <g class="gl-ev"></g><line class="gl-cur" y1="10" y2="200" stroke="#3d2e22" stroke-width="1.5"/>
      <text x="44" y="262" class="sv-lab sm" fill="#2a7d34">— glycémie</text><text x="150" y="262" class="sv-lab sm" fill="#1f63d6">- - insuline</text><text x="250" y="262" class="sv-lab sm" fill="#e07b00">- - glucagon</text>`);
    const s = z.scene.querySelector("svg"), X = t => 44 + 446 * t / 14, Y = g => 200 - 190 * g / 2.5;
    s.querySelector(".gl-zone").setAttribute("y", Y(1.2)); s.querySelector(".gl-zone").setAttribute("height", Y(.8) - Y(1.2));
    s.querySelector(".gl-ax").innerHTML = [0, .5, 1, 1.5, 2, 2.5].map(g => `<text x="40" y="${Y(g) + 4}" text-anchor="end" class="sv-lab sm">${virg(g, 1)}</text>`).join("") + [0, 2, 4, 6, 8, 10, 12, 14].map(h => `<text x="${X(h)}" y="216" text-anchor="${h === 14 ? "end" : "middle"}" class="sv-lab sm">${h + 7} h</text>`).join("") + `<text x="4" y="12" class="sv-lab sm">g/L</text>`;
    z.ctrl.innerHTML = `<label class="sv-sel">Personne : <select class="gl-m"><option value="n">Sans diabète</option><option value="t1">Diabète de type 1</option><option value="t2">Diabète de type 2</option></select></label>
      <label class="sv-range">Heure : <b class="gl-h">8 h</b><input class="gl-t" type="range" min="0" max="14" step="0.25" value="1"></label>
      <button type="button" class="btn sm" data-k="repas">🍽️ Repas à cette heure</button> <button type="button" class="btn alt sm" data-k="effort">🏃 Effort à cette heure</button> <button type="button" class="btn alt sm" data-k="vide">🗑️ Vider la journée</button>
      <div class="gl-etat"></div>`;
    let evts = [{ k: "repas", t: 1 }, { k: "repas", t: 5.5 }, { k: "effort", t: 9 }, { k: "repas", t: 12 }];
    const maj = () => {
      const mode = z.ctrl.querySelector(".gl-m").value, res = simGlycemie(evts, mode), tc = +z.ctrl.querySelector(".gl-t").value;
      const path = f => "M" + res.map(r => `${X(r.t).toFixed(1)} ${f(r).toFixed(1)}`).join(" L");
      s.querySelector(".gl-g").setAttribute("d", path(r => Y(r.G)));
      s.querySelector(".gl-ins").setAttribute("d", path(r => Y(Math.min(2.4, r.I * .9))));
      s.querySelector(".gl-glu").setAttribute("d", path(r => Y(Math.min(2.4, r.Gc * 1.6))));
      s.querySelector(".gl-ev").innerHTML = evts.map(e => `<text x="${X(e.t)}" y="${e.k === "repas" ? 30 : 48}" text-anchor="middle">${e.k === "repas" ? "🍽️" : "🏃"}</text>`).join("");
      const c = s.querySelector(".gl-cur"); c.setAttribute("x1", X(tc)); c.setAttribute("x2", X(tc));
      z.ctrl.querySelector(".gl-h").textContent = `${Math.floor(tc + 7)} h ${String(Math.round((tc % 1) * 60)).padStart(2, "0")}`;
      const r = res[Math.round(tc / .05)], jauge = (v, max, coul) => `<span class="gl-j"><span style="width:${Math.round(Math.min(1, v / max) * 100)}%;background:${coul}"></span></span>`;
      const etat = r.G > 1.2 ? "hyper" : r.G < .8 ? "hypo" : "ok";
      z.ctrl.querySelector(".gl-etat").innerHTML = `<div class="gl-grille"><span>Glycémie</span><b>${virg(r.G, 2)} g/L</b>
        <span>Insuline (cellules β)</span>${jauge(r.I, 2.4, "#1f63d6")}<span>Glucagon (cellules α)</span>${jauge(r.Gc, 1.5, "#e07b00")}<span>Glycogène du foie</span>${jauge(r.Gly, 1, "#7a5230")}</div>`;
      z.msg.innerHTML = (mode === "t1" ? "<b>Diabète de type 1</b> : les cellules β ont été détruites par le système immunitaire (maladie auto-immune) → <b>plus d'insuline</b>, le glucose n'est plus stocké. " :
        mode === "t2" ? "<b>Diabète de type 2</b> : les cellules cibles répondent mal à l'insuline (<b>insulinorésistance</b>). Le pancréas compense en sécrétant beaucoup d'insuline, mais la glycémie reste trop haute. " : "") +
        (etat === "hyper" ? "À cette heure : <b>hyperglycémie</b>. " + (mode === "t1" ? "Aucune insuline n'est sécrétée." : "Les cellules β sécrètent de l'<b>insuline</b> : le glucose entre dans le foie et les muscles et y est stocké en <b>glycogène</b> (glycogénogenèse). Hormone <b>hypoglycémiante</b>.") :
          etat === "hypo" ? "À cette heure : <b>hypoglycémie</b>. Les cellules α sécrètent du <b>glucagon</b> : le foie dégrade son glycogène (<b>glycogénolyse</b>) et libère du glucose dans le sang. Hormone <b>hyperglycémiante</b>." :
          "À cette heure : glycémie proche de <b>1 g/L</b>, la valeur de consigne.");
    };
    z.ctrl.oninput = z.ctrl.onchange = maj;
    z.ctrl.onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; if (b.dataset.k === "vide") evts = []; else evts.push({ k: b.dataset.k, t: +z.ctrl.querySelector(".gl-t").value }); maj(); };
    maj();
    const mini = mode => { const res = simGlycemie([{ k: "repas", t: 1 }], mode).filter(r => r.t <= 6), x = t => 30 + 200 * t / 6, y = v => 110 - 100 * v / 2.5;
      return svg("0 0 240 120", "Courbes du patient mystère", "Glycémie et insuline après un repas.", `<rect x="30" y="10" width="200" height="100" fill="#fbfef8" stroke="#c9d8c0"/><rect x="30" y="${y(1.2)}" width="200" height="${y(.8) - y(1.2)}" fill="#dff3dc"/><text x="26" y="${y(1) + 4}" text-anchor="end" class="sv-lab sm">1</text><text x="26" y="${y(2) + 4}" text-anchor="end" class="sv-lab sm">2</text>
        <path d="M${res.map(r => `${x(r.t).toFixed(1)} ${y(r.G).toFixed(1)}`).join(" L")}" fill="none" stroke="#2a7d34" stroke-width="2.5"/><path d="M${res.map(r => `${x(r.t).toFixed(1)} ${y(Math.min(2.4, r.I * .9)).toFixed(1)}`).join(" L")}" fill="none" stroke="#1f63d6" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="30" y="7" class="sv-lab sm" fill="#2a7d34">glycémie (g/L)</text><text x="150" y="7" class="sv-lab sm" fill="#1f63d6">insuline</text>`); };
    defis(z.defi, () => {
      if (Math.random() < .45) return pioche([
        { q: "Quelle hormone est <b>hypoglycémiante</b> ?", opts: ["L'insuline", "Le glucagon", "L'adrénaline"], ok: 0, expl: "L'insuline fait entrer le glucose dans les cellules du foie et des muscles, où il est stocké en glycogène." },
        { q: "Quelles cellules sécrètent le glucagon ?", opts: ["Les cellules α des îlots de Langerhans", "Les cellules β des îlots de Langerhans", "Les hépatocytes"], ok: 0, expl: "α → glucagon ; β → insuline. Les deux sont dans les îlots de Langerhans du pancréas endocrine." },
        { q: "La glycogénolyse, c'est…", opts: ["la dégradation du glycogène en glucose", "la fabrication de glycogène", "la destruction de l'insuline"], ok: 0, expl: "« lyse » = coupure. Elle est stimulée par le glucagon et libère du glucose dans le sang." },
        { q: "Quel organe peut libérer du glucose <b>dans le sang</b> ?", opts: ["Le foie", "Les muscles", "Les deux"], ok: 0, expl: "Le foie libère du glucose dans le sang ; les muscles gardent le leur pour leur propre consommation (expérience du foie lavé de Claude Bernard)." },
        { q: "Une hormone agit sur une cellule cible parce que…", opts: ["la cellule possède des récepteurs spécifiques de cette hormone", "toutes les cellules réagissent à toutes les hormones", "l'hormone entre par hasard"], ok: 0, expl: "La fixation hormone-récepteur modifie le fonctionnement de la cellule cible." },
        { q: "La glycémie normale à jeun est proche de…", opts: ["1 g/L", "10 g/L", "0,1 g/L"], ok: 0, expl: "C'est la valeur de consigne autour de laquelle la glycémie est régulée." }
      ])();
      const modes = ["n", "t1", "t2"], m = modes[hasard(0, 2)];
      return { q: "Voici les courbes d'un patient mystère après un repas (à 8 h). De quoi s'agit-il ?", fig: `<div class="sv-duo">${mini(m)}</div>`, garder: true,
        opts: ["Personne sans diabète", "Diabète de type 1", "Diabète de type 2"], ok: modes.indexOf(m),
        expl: { n: "La glycémie monte puis revient vers 1 g/L grâce à un pic d'insuline adapté.", t1: "Glycémie très haute et <b>insuline nulle</b> : les cellules β ne produisent plus d'insuline.", t2: "Glycémie haute <b>malgré beaucoup d'insuline</b> : les cellules cibles y sont résistantes." }[m] };
    });
  }

  /* ==================================================================
     8. Stress aigu, stress chronique
     ================================================================== */
  function stress(el) {
    const z = cadre(el, "😰 Le stress : deux voies et un rétrocontrôle", "Déclenche un stress et observe la voie rapide (adrénaline) puis la voie lente (cortisol). Compare stress aigu et stress chronique.");
    z.scene.innerHTML = svg("0 0 500 285", "Les deux voies de la réponse au stress", "Un agent stresseur active le système limbique et l'hypothalamus. Voie rapide nerveuse vers la médullosurrénale qui libère l'adrénaline. Voie lente : CRH de l'hypothalamus, ACTH de l'hypophyse, cortisol de la corticosurrénale. Le cortisol freine l'hypothalamus et l'hypophyse.", `
      <defs><marker id="fs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#3d2e22"/></marker></defs>
      <g class="st-b" data-n="0"><rect x="170" y="6" width="160" height="30" rx="10" fill="#ffe1e1" stroke="#b83232"/><text x="250" y="26" text-anchor="middle" class="sv-lab">⚡ Agent stresseur</text></g>
      <g class="st-b" data-n="1"><rect x="115" y="56" width="270" height="34" rx="10" fill="#efe4ff" stroke="#7b3fc0"/><text x="250" y="78" text-anchor="middle" class="sv-lab">Système limbique / hypothalamus</text></g>
      <path d="M250 36 V54" stroke="#3d2e22" stroke-width="2" marker-end="url(#fs)"/>
      <g class="st-b" data-n="2"><path d="M180 90 C120 110 90 130 90 160" stroke="#3d2e22" stroke-width="2.5" fill="none" marker-end="url(#fs)"/><text x="40" y="118" class="sv-lab sm">messages</text><text x="40" y="131" class="sv-lab sm">nerveux</text>
        <rect x="20" y="162" width="140" height="30" rx="10" fill="#fff4cc" stroke="#9a6800"/><text x="90" y="182" text-anchor="middle" class="sv-lab">Médullosurrénale</text>
        <path d="M90 192 V214" stroke="#3d2e22" stroke-width="2" marker-end="url(#fs)"/><text x="90" y="232" text-anchor="middle" class="sv-lab st-h" data-h="adr">ADRÉNALINE</text>
        <text x="90" y="256" text-anchor="middle" class="sv-lab sm">cœur ↑ · respiration ↑</text><text x="90" y="270" text-anchor="middle" class="sv-lab sm">glucose libéré ↑</text></g>
      <g class="st-b" data-n="3"><path d="M300 90 V108" stroke="#3d2e22" stroke-width="2" marker-end="url(#fs)"/><text x="310" y="104" class="sv-lab sm st-h" data-h="crh">CRH</text>
        <rect x="250" y="110" width="110" height="28" rx="10" fill="#e4f1fb" stroke="#1f63d6"/><text x="305" y="129" text-anchor="middle" class="sv-lab">Hypophyse</text>
        <path d="M305 138 V160" stroke="#3d2e22" stroke-width="2" marker-end="url(#fs)"/><text x="314" y="155" class="sv-lab sm st-h" data-h="acth">ACTH</text>
        <rect x="235" y="162" width="140" height="30" rx="10" fill="#fff4cc" stroke="#9a6800"/><text x="305" y="182" text-anchor="middle" class="sv-lab">Corticosurrénale</text>
        <path d="M305 192 V214" stroke="#3d2e22" stroke-width="2" marker-end="url(#fs)"/><text x="305" y="232" text-anchor="middle" class="sv-lab st-h" data-h="cor">CORTISOL</text>
        <text x="305" y="256" text-anchor="middle" class="sv-lab sm">glycémie ↑ · immunité ↓</text><text x="305" y="270" text-anchor="middle" class="sv-lab sm">digestion ↓</text></g>
      <g class="st-b st-retro" data-n="4"><path d="M360 228 C470 228 470 80 362 74" stroke="#c2410c" stroke-width="2.5" fill="none" stroke-dasharray="7 5" marker-end="url(#fs)"/><text x="436" y="150" class="sv-lab sm" fill="#c2410c" text-anchor="end">rétrocontrôle</text><text x="436" y="164" class="sv-lab sm" fill="#c2410c" text-anchor="end">négatif (−)</text></g>`);
    const s = z.scene.querySelector("svg");
    z.ctrl.innerHTML = `<button type="button" class="btn sm" data-s="aigu">⚡ Stress aigu (un exposé)</button> <button type="button" class="btn alt sm" data-s="chro">🔁 Stress chronique (des semaines de pression)</button>
      <div class="st-graph"></div>`;
    const courbes = chro => {
      const x = t => 40 + 440 * t / 180, y = v => 130 - 110 * v, pts = f => "M" + Array.from({ length: 181 }, (_, t) => `${x(t).toFixed(1)} ${y(f(t)).toFixed(1)}`).join(" L");
      const adr = t => chro ? .55 + .35 * Math.max(0, Math.sin(t / 6)) : Math.exp(-((t - 4) ** 2) / 20) * .9 + .05 * Math.exp(-t / 30);
      const cor = t => chro ? Math.min(.95, .2 + .7 * (1 - Math.exp(-t / 30))) : .15 + .75 * (t / 30) * Math.exp(1 - t / 30);
      return svg("0 0 500 160", "Évolution de l'adrénaline et du cortisol", chro ? "Stress chronique : les deux hormones restent élevées." : "Stress aigu : pic d'adrénaline en quelques minutes, pic de cortisol vers 30 minutes, puis retour à la normale.", `
        <rect x="40" y="16" width="440" height="116" fill="#fbfef8" stroke="#c9d8c0"/><path d="${pts(adr)}" fill="none" stroke="#9a6800" stroke-width="2.4"/><path d="${pts(cor)}" fill="none" stroke="#7b3fc0" stroke-width="2.4"/>
        ${[0, 30, 60, 90, 120, 150, 180].map(t => `<text x="${x(t)}" y="148" text-anchor="${t === 180 ? "end" : "middle"}" class="sv-lab sm">${t} min</text>`).join("")}
        <text x="44" y="12" class="sv-lab sm" fill="#9a6800">— adrénaline</text><text x="170" y="12" class="sv-lab sm" fill="#7b3fc0">— cortisol</text>`);
    };
    let tm = [];
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-s]"); if (!b) return; const chro = b.dataset.s === "chro";
      tm.forEach(clearTimeout); tm = [];
      const blocs = s.querySelectorAll(".st-b"); blocs.forEach(x => x.classList.remove("sv-on"));
      s.querySelector(".st-retro").style.opacity = chro ? .25 : 1;
      if (calme()) blocs.forEach(x => x.classList.add("sv-on"));
      else blocs.forEach((x, i) => tm.push(setTimeout(() => x.isConnected && x.classList.add("sv-on"), 500 * i)));
      z.ctrl.querySelector(".st-graph").innerHTML = courbes(chro);
      z.msg.innerHTML = chro ? "<b>Stress chronique</b> : l'agent stresseur dure trop. Le rétrocontrôle du cortisol devient <b>moins efficace</b> : adrénaline et cortisol restent élevés pendant des semaines. Trop de cortisol modifie le cerveau (moins de dendrites…) : troubles de l'attention, de la mémoire. La <b>résilience</b> n'a pas lieu." :
        "<b>Stress aigu</b> : en quelques secondes, la voie nerveuse fait libérer l'<b>adrénaline</b> (phase d'alarme). Plus tard, l'axe hypothalamus → hypophyse → corticosurrénale libère le <b>cortisol</b> (phase de résistance). Le cortisol freine ensuite sa propre production (<b>rétrocontrôle négatif</b>) : retour à l'équilibre, c'est la <b>résilience</b>.";
    };
    /* défi : compléter le schéma */
    const H = { adr: "Adrénaline", crh: "CRH", acth: "ACTH", cor: "Cortisol" };
    z.defi.innerHTML = `<div class="sv-dchoix"><button type="button" class="btn sm" data-d="schema">🧩 Compléter le schéma</button> <button type="button" class="btn alt sm" data-d="q">🎯 Questions-défis</button></div><div class="sv-dz"></div>`;
    const dz = z.defi.querySelector(".sv-dz");
    z.defi.querySelector('[data-d="schema"]').onclick = () => {
      s.querySelectorAll(".st-h").forEach((t, i) => { t.dataset.vrai = t.textContent; t.textContent = "?" + (i + 1); });
      const opts = melange(Object.values(H));
      dz.innerHTML = `<div class="sv-defi-box"><p class="sv-dq"><b>🧩 Retrouve les 4 hormones cachées</b> (?1 à ?4) dans le schéma.</p>
        ${[...s.querySelectorAll(".st-h")].map((t, i) => `<label class="sv-sel">?${i + 1} : <select data-h="${t.dataset.h}"><option value="">—</option>${opts.map(o => `<option>${o}</option>`).join("")}</select></label>`).join(" ")}
        <p><button type="button" class="btn sm sv-ok">Vérifier</button></p><p class="sv-fb" aria-live="polite"></p></div>`;
      dz.querySelector(".sv-ok").onclick = () => {
        const sel = [...dz.querySelectorAll("select")], bons = sel.filter(x => x.value === H[x.dataset.h]).length;
        sel.forEach(x => x.classList.toggle("ko", x.value !== H[x.dataset.h]));
        dz.querySelector(".sv-fb").innerHTML = bons === 4 ? "✅ Parfait ! Voie rapide : adrénaline (médullosurrénale). Voie lente : CRH → ACTH → cortisol (corticosurrénale)." : `${bons} / 4 justes. Les cases en rouge sont à revoir.`;
        if (bons === 4) { s.querySelectorAll(".st-h").forEach(t => t.textContent = t.dataset.vrai); fete(dz.firstElementChild, 1); }
      };
    };
    z.defi.querySelector('[data-d="q"]').onclick = () => { s.querySelectorAll(".st-h").forEach(t => { if (t.dataset.vrai) t.textContent = t.dataset.vrai; }); defis(dz, pioche([
      { q: "Quelle glande libère l'adrénaline ?", opts: ["La médullosurrénale", "La corticosurrénale", "L'hypophyse"], ok: 0, expl: "La partie centrale (médulla) de la glande surrénale, stimulée par des messages nerveux." },
      { q: "Quelle hormone l'hypophyse libère-t-elle pendant un stress ?", opts: ["L'ACTH", "La CRH", "Le cortisol"], ok: 0, expl: "Hypothalamus → CRH → hypophyse → ACTH → corticosurrénale → cortisol." },
      { q: "Le cortisol freine l'hypothalamus et l'hypophyse. On appelle ça…", opts: ["un rétrocontrôle négatif", "une sommation spatiale", "une plasticité cérébrale"], ok: 0, expl: "Ce rétrocontrôle permet le retour à l'équilibre : la résilience." },
      { q: "Les benzodiazépines activent les récepteurs au GABA. Effet ?", opts: ["Anxiolytique et myorelaxant", "Excitant", "Hyperglycémiant"], ok: 0, expl: "Le GABA est un neurotransmetteur inhibiteur. Ces médicaments ont aussi des effets secondaires (sédation, troubles de l'attention) : prise encadrée." },
      { q: "Quelle réponse arrive en premier face à un stress ?", opts: ["L'adrénaline (voie nerveuse)", "Le cortisol (voie hormonale)", "Les deux en même temps"], ok: 0, expl: "La voie nerveuse est quasi immédiate (phase d'alarme) ; la cascade CRH → ACTH → cortisol est plus lente (phase de résistance)." },
      { q: "Une pratique sans médicament qui aide à lutter contre le stress chronique :", opts: ["Le sport ou la méditation", "Boire plus de café", "Dormir moins"], ok: 0, expl: "Elles favorisent la résilience sans effets secondaires." }
    ])); dz.querySelector(".sv-go").click(); };
  }

  /* ==================================================================
     9. Chronologie relative : ordonner les événements d'une coupe
     ================================================================== */
  const COUPES = [
    { nom: "Coupe 1 : strates, granite et faille",
      desc: "Trois couches sédimentaires S1 (en bas), S2, S3, traversées par un granite G. Une faille F décale le tout. Au-dessus, une couche S4 horizontale recouvre la faille sans être décalée.",
      dessin: () => { const bloc = `<rect x="20" y="70" width="460" height="56" fill="#f1d79a"/><rect x="20" y="126" width="460" height="52" fill="#c9a26b"/><rect x="20" y="178" width="460" height="100" fill="#a77a4c"/>
          <path d="M210 280 L210 240 C210 190 240 150 280 150 C330 150 350 200 350 240 L350 280 Z" fill="#f4b6c2" stroke="#c0607a"/>${[[250, 200], [290, 180], [320, 215], [270, 225]].map(([x, y]) => `<text x="${x}" y="${y}" class="sv-lab sm" fill="#c0607a">+</text>`).join("")}`;
        return `<defs><clipPath id="cpg"><polygon points="20,70 302,70 262,240 20,240"/></clipPath><clipPath id="cpd"><polygon points="302,70 480,70 480,240 262,240"/></clipPath></defs>
          <g clip-path="url(#cpg)">${bloc}</g><g clip-path="url(#cpd)"><g transform="translate(0 -28)">${bloc}</g></g>
          <line x1="302" y1="70" x2="262" y2="240" stroke="#3d2e22" stroke-width="3"/><rect x="20" y="40" width="460" height="30" fill="#e9eef3" stroke="#8a9aa8"/>${[60, 140, 220, 300, 380, 440].map(x => `<circle cx="${x}" cy="55" r="3" fill="#8a9aa8"/>`).join("")}
          <text x="30" y="60" class="sv-lab">S4</text><text x="30" y="104" class="sv-lab">S3</text><text x="30" y="158" class="sv-lab">S2</text><text x="30" y="214" class="sv-lab">S1</text><text x="232" y="226" class="sv-lab" fill="#8a2f4a">G</text><text x="310" y="96" class="sv-lab">F</text>`; },
      ordre: ["S1", "S2", "S3", "G", "F", "S4"],
      expl: "<b>Superposition</b> : S1 < S2 < S3 (la couche du dessous est plus ancienne). <b>Recoupement</b> : G recoupe S1, S2 et S3, il est plus récent. F décale S1–S3 et G : elle est encore plus récente. S4 recouvre F sans être décalée : elle s'est déposée après la faille (et après une érosion)." },
    { nom: "Coupe 2 : galets, filon et coulées",
      desc: "Un granite G à la base. Au-dessus, un conglomérat S1 contenant des galets de granite, puis une couche S2. Un filon F, vertical, traverse G, S1 et S2. Une coulée de lave C recouvre le tout.",
      dessin: () => `<path d="M20 240 L20 190 C120 170 360 170 480 190 L480 240 Z" fill="#f4b6c2" stroke="#c0607a"/>${[[80, 220], [200, 210], [330, 225], [420, 210]].map(([x, y]) => `<text x="${x}" y="${y}" class="sv-lab sm" fill="#c0607a">+</text>`).join("")}
          <path d="M20 190 C120 170 360 170 480 190 L480 130 L20 130 Z" fill="#e8cf9e"/>${[[60, 160], [110, 150], [170, 165], [240, 152], [300, 162], [380, 150], [440, 168]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#f4b6c2" stroke="#c0607a"/>`).join("")}
          <rect x="20" y="80" width="460" height="50" fill="#d8b47c"/><rect x="236" y="80" width="22" height="160" fill="#555b66"/>
          <path d="M20 80 L20 46 C150 36 330 56 480 44 L480 80 Z" fill="#4a3f3f"/>
          <text x="30" y="68" class="sv-lab" fill="#fff">C</text><text x="30" y="110" class="sv-lab">S2</text><text x="30" y="146" class="sv-lab">S1</text><text x="30" y="230" class="sv-lab" fill="#8a2f4a">G</text><text x="241" y="100" class="sv-lab" fill="#fff">F</text>`,
      ordre: ["G", "S1", "S2", "F", "C"],
      expl: "<b>Inclusion</b> : S1 contient des galets de G, donc G existait déjà (G plus ancien que S1). <b>Superposition</b> : S1 < S2 < C. <b>Recoupement</b> : le filon F recoupe G, S1 et S2, il est plus récent qu'eux ; il s'arrête sous la coulée C, qui est donc plus récente que F." },
    { nom: "Coupe 3 : coulées volcaniques et dyke",
      desc: "Trois coulées de lave empilées L1 (en bas), L2, L3. Un dyke D traverse L1 et L2 mais s'arrête sous L3. Une faille Fa décale L1, L2, L3.",
      dessin: () => { const bloc = `<rect x="20" y="60" width="460" height="60" fill="#6e5a5a"/><rect x="20" y="120" width="460" height="60" fill="#8a6f60"/><rect x="20" y="180" width="460" height="90" fill="#a88a72"/><rect x="140" y="120" width="20" height="150" fill="#c2410c"/>`;
        return `<defs><clipPath id="cpg3"><polygon points="20,60 350,60 390,240 20,240"/></clipPath><clipPath id="cpd3"><polygon points="350,60 480,60 480,240 390,240"/></clipPath></defs>
          <g clip-path="url(#cpg3)">${bloc}</g><g clip-path="url(#cpd3)"><g transform="translate(0 -24)">${bloc}</g></g><line x1="350" y1="60" x2="390" y2="240" stroke="#fff" stroke-width="3"/>
          <text x="30" y="96" class="sv-lab" fill="#fff">L3</text><text x="30" y="156" class="sv-lab" fill="#fff">L2</text><text x="30" y="216" class="sv-lab">L1</text><text x="144" y="160" class="sv-lab" fill="#fff">D</text><text x="372" y="140" class="sv-lab" fill="#fff">Fa</text>`; },
      ordre: ["L1", "L2", "D", "L3", "Fa"],
      expl: "<b>Superposition</b> appliquée aux coulées : L1 < L2 < L3. Le dyke D recoupe L1 et L2 mais pas L3 : il s'est mis en place entre L2 et L3. La faille Fa décale les trois coulées : elle est la plus récente." }
  ];
  function chronoRelative(el) {
    const z = cadre(el, "🪨 Chronologie relative : qui est le plus ancien ?", "Observe la coupe, puis clique les éléments <b>du plus ancien au plus récent</b>. Les principes de superposition, de recoupement et d'inclusion te guident.");
    let k = 0;
    const go = () => {
      const c = COUPES[k];
      z.scene.innerHTML = `<p class="sv-coupe-nom"><b>${c.nom}</b></p>` + svg("0 0 500 250", c.nom, c.desc, `<rect x="20" y="20" width="460" height="220" fill="#eef6ff"/>${c.dessin()}`);
      z.ctrl.innerHTML = `<button type="button" class="btn alt sm">🔄 Autre coupe</button>`;
      z.ctrl.querySelector("button").onclick = () => { k = (k + 1) % COUPES.length; go(); };
      z.msg.innerHTML = "";
      ordre(z.defi, c.ordre, "du plus ancien (en premier) au plus récent.", `<p class="sv-expl">${c.expl}</p>`)();
    };
    go();
  }

  /* ==================================================================
     10. Radiochronologie : la décroissance radioactive
     ================================================================== */
  const CHRONOS = [
    { id: "c", nom: "¹⁴C → ¹⁴N", T: 5730, u: "ans", usage: "restes d'êtres vivants récents (< 50 000 ans) : os, charbon de bois" },
    { id: "k", nom: "⁴⁰K → ⁴⁰Ar", T: 1.3e9, u: "ans", usage: "roches volcaniques : l'argon (gaz) s'échappe de la lave, il y en a 0 au départ" },
    { id: "u", nom: "²³⁵U → ²⁰⁷Pb", T: 7.04e8, u: "ans", usage: "roches magmatiques et métamorphiques, même très anciennes (zircons)" },
    { id: "r", nom: "⁸⁷Rb → ⁸⁷Sr", T: 4.88e10, u: "ans", usage: "roches magmatiques anciennes (granites), méthode de l'isochrone" }
  ];
  const age = (a) => a >= 1e9 ? virg(a / 1e9, 2) + " Ga" : a >= 1e6 ? virg(a / 1e6, 0) + " Ma" : Math.round(a).toLocaleString("fr-FR") + " ans";
  function radioactivite(el) {
    const z = cadre(el, "☢️ Radiochronologie : un chronomètre naturel", "Fais avancer le temps : chaque atome père (plein) se désintègre au hasard en atome fils (rond vide). La proportion de pères est divisée par 2 à chaque période T.");
    const seuils = Array.from({ length: 100 }, () => Math.random());
    z.scene.innerHTML = `<div class="ra-duo">${svg("0 0 220 220", "Échantillon de 100 atomes", "Grille de 100 atomes : les pleins sont des isotopes pères, les ronds vides des isotopes fils.", `<g class="ra-at"></g>`)}${svg("0 0 280 220", "Courbe de décroissance", "Pourcentage d'isotope père en fonction du temps, en nombre de périodes.", `<rect x="40" y="10" width="230" height="170" fill="#fbfef8" stroke="#c9d8c0"/><g class="ra-ax"></g><path class="ra-c" fill="none" stroke="#7b3fc0" stroke-width="2.4"/><circle class="ra-pt" r="6" fill="#ffc634" stroke="#3d2e22"/>`)}</div>`;
    const s2 = z.scene.querySelectorAll("svg")[1], X = n => 40 + 230 * n / 5, Y = p => 180 - 170 * p;
    s2.querySelector(".ra-ax").innerHTML = [0, 1, 2, 3, 4, 5].map(n => `<text x="${X(n)}" y="196" text-anchor="middle" class="sv-lab sm">${n}T</text>`).join("") + [0, .25, .5, 1].map(p => `<text x="36" y="${Y(p) + 4}" text-anchor="end" class="sv-lab sm">${p * 100}%</text><line x1="40" x2="270" y1="${Y(p)}" y2="${Y(p)}" stroke="#eef2e8"/>`).join("");
    s2.querySelector(".ra-c").setAttribute("d", "M" + Array.from({ length: 101 }, (_, i) => `${X(i / 20).toFixed(1)} ${Y(Math.pow(.5, i / 20)).toFixed(1)}`).join(" L"));
    z.ctrl.innerHTML = `<label class="sv-sel">Chronomètre : <select>${CHRONOS.map(c => `<option value="${c.id}">${c.nom}</option>`).join("")}</select></label>
      <label class="sv-range">Temps écoulé : <b class="ra-v">0</b><input type="range" min="0" max="5" step="0.05" value="0"></label>`;
    const maj = () => {
      const n = +z.ctrl.querySelector("input").value, c = CHRONOS.find(x => x.id === z.ctrl.querySelector("select").value), p = Math.pow(.5, n);
      z.scene.querySelector(".ra-at").innerHTML = seuils.map((u, i) => { const x = 16 + (i % 10) * 21, y = 16 + Math.floor(i / 10) * 21; return u < p ? `<circle cx="${x}" cy="${y}" r="8" fill="#7b3fc0"/>` : `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#e07b00" stroke-width="2.4"/>`; }).join("");
      const pt = s2.querySelector(".ra-pt"); pt.setAttribute("cx", X(n)); pt.setAttribute("cy", Y(p));
      z.ctrl.querySelector(".ra-v").textContent = `${virg(n, 2)} T = ${age(n * c.T)}`;
      const peres = seuils.filter(u => u < p).length;
      z.msg.innerHTML = `${c.nom} : période <b>T = ${age(c.T)}</b>. Il reste <b>${virg(p * 100, 1)} %</b> d'isotope père (ici ${peres} atomes sur 100). Rapport fils / père ≈ ${peres ? virg((100 - peres) / peres, 2) : "∞"}. <br><span class="note">Utilisé pour : ${c.usage}.</span>`;
    };
    z.ctrl.oninput = z.ctrl.onchange = maj; maj();
    defis(z.defi, () => {
      if (Math.random() < .4) return pioche([
        { q: "La <b>période</b> (demi-vie) d'un isotope radioactif, c'est…", opts: ["le temps pour que la quantité d'isotope père soit divisée par 2", "le temps pour que tout l'isotope disparaisse", "l'âge de la roche"], ok: 0, expl: "Après 1 T il reste 50 %, après 2 T 25 %, après 3 T 12,5 %…" },
        { q: "L'âge obtenu par datation absolue est celui de…", opts: ["la fermeture du système", "la formation de la Terre", "la découverte de la roche"], ok: 0, expl: "Le chronomètre démarre quand l'objet n'échange plus rien avec l'extérieur : cristallisation complète d'un magma, mort d'un organisme." },
        { q: "Pourquoi la méthode K/Ar est-elle pratique pour dater une lave ?", opts: ["L'argon (gaz) s'échappe pendant l'éruption : il y en a 0 au départ", "Le potassium est très rare", "L'argon est radioactif"], ok: 0, expl: "Tout l'argon mesuré vient donc de la désintégration du potassium : le calcul est simple." },
        { q: "Pour dater un foyer de grotte (charbon de bois, ≈ 30 000 ans), on choisit…", opts: ["le ¹⁴C", "le ⁸⁷Rb/⁸⁷Sr", "l'²³⁵U/²⁰⁷Pb"], ok: 0, expl: "Le ¹⁴C (T = 5 730 ans) convient aux restes organiques de moins de ~50 000 ans. Les autres ont des périodes bien trop longues." },
        { q: "Comment choisit-on le chronomètre ?", opts: ["Selon l'âge supposé de l'objet, estimé par chronologie relative", "Au hasard", "Toujours le ¹⁴C"], ok: 0, expl: "La période doit être adaptée à l'âge à mesurer." },
        { q: "Un granite d'environ 2 Ga : chronomètre adapté ?", opts: ["U/Pb (ou Rb/Sr)", "¹⁴C", "Aucun"], ok: 0, expl: "Les méthodes à longue période (U/Pb, Rb/Sr) datent les roches magmatiques anciennes." }
      ])();
      const c = CHRONOS[hasard(0, 3)], n = hasard(1, 4), p = Math.pow(.5, n) * 100;
      const opts = [1, 2, 3, 4].map(k => age(k * c.T));
      return { q: `Un échantillon daté par ${c.nom} (T = ${age(c.T)}) contient encore <b>${virg(p, 2)} %</b> de l'isotope père initial. Quel est son âge ?`, garder: true, opts, ok: n - 1,
        expl: `${virg(p, 2)} % = (1/2)<sup>${n}</sup> → ${n} période${n > 1 ? "s" : ""} écoulée${n > 1 ? "s" : ""} : ${n} × ${age(c.T)} = <b>${age(n * c.T)}</b>.` };
    });
  }

  /* ==================================================================
     11. Méthode Rb/Sr : la droite isochrone (type ECE)
     ================================================================== */
  function isochrone(el) {
    const z = cadre(el, "📈 Méthode Rb/Sr : tracer l'isochrone et calculer l'âge", "Comme à l'ECE : on mesure plusieurs minéraux d'une même roche. Trace la droite, lis son coefficient directeur a, puis calcule t = ln(a + 1) / λ avec λ = 1,42 × 10⁻¹¹ an⁻¹. (Données simulées.)");
    const LAMBDA = 1.42e-11;
    let D;
    const nouveau = () => {
      const t = hasard(25, 60) * 1e7, r0 = .704 + Math.random() * .006, a = Math.exp(LAMBDA * t) - 1;
      const xs = melange([.3, .9, 1.6, 2.4, 3.3, 4.5, 6].map(x => x * (.9 + Math.random() * .2))).slice(0, 6).sort((u, v) => u - v);
      D = { t, r0, a, pts: xs.map(x => [x, r0 + a * x + (Math.random() - .5) * a * .06]), trace: false };
      dessine();
      z.ctrl.querySelector(".is-tab").innerHTML = `<table class="sv-tab"><caption>Mesures (minéraux de la roche)</caption><tr><th>Minéral</th><th>⁸⁷Rb/⁸⁶Sr</th><th>⁸⁷Sr/⁸⁶Sr</th></tr>${D.pts.map((p, i) => `<tr><td>M${i + 1}</td><td>${virg(p[0], 2)}</td><td>${p[1].toFixed(4).replace(".", ",")}</td></tr>`).join("")}</table>`;
      z.ctrl.querySelector(".is-rep").value = ""; z.msg.innerHTML = ""; z.ctrl.querySelector(".is-fb").innerHTML = "";
    };
    const dessine = () => {
      const xmax = 7, ymin = .7, ymax = Math.max(...D.pts.map(p => p[1])) + .002, X = x => 50 + 430 * x / xmax, Y = y => 200 - 180 * (y - ymin) / (ymax - ymin);
      let h = `<rect x="50" y="20" width="430" height="180" fill="#fbfef8" stroke="#c9d8c0"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(x => `<text x="${X(x)}" y="216" text-anchor="middle" class="sv-lab sm">${x}</text>`).join("") +
        [ymin, (ymin + ymax) / 2, ymax].map(y => `<text x="46" y="${Y(y) + 4}" text-anchor="end" class="sv-lab sm">${y.toFixed(3).replace(".", ",")}</text>`).join("") +
        `<text x="480" y="234" text-anchor="end" class="sv-lab sm">⁸⁷Rb/⁸⁶Sr</text><text x="56" y="14" class="sv-lab sm">⁸⁷Sr/⁸⁶Sr</text>`;
      if (D.trace) { const n = D.pts.length, mx = D.pts.reduce((s, p) => s + p[0], 0) / n, my = D.pts.reduce((s, p) => s + p[1], 0) / n, a = D.pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / D.pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), b = my - a * mx;
        D.af = a; D.bf = b; h += `<line x1="${X(0)}" y1="${Y(b)}" x2="${X(xmax)}" y2="${Y(b + a * xmax)}" stroke="#c2410c" stroke-width="2"/>`; }
      h += D.pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#1f63d6"/>`).join("");
      z.scene.innerHTML = svg("0 0 500 240", "Graphique ⁸⁷Sr/⁸⁶Sr en fonction de ⁸⁷Rb/⁸⁶Sr", "Points des minéraux de la roche" + (D.trace ? " et droite de régression." : "."), h);
    };
    z.ctrl.innerHTML = `<div class="is-tab"></div><button type="button" class="btn sm" data-a="t">📏 Tracer la droite de régression</button> <button type="button" class="btn alt sm" data-a="n">🎲 Nouvelle roche</button>
      <p><label>Âge que tu trouves (en Ma) : <input type="number" class="is-rep" inputmode="decimal" style="width:7em"></label> <button type="button" class="btn sm" data-a="v">Vérifier</button></p><p class="is-fb" aria-live="polite"></p>`;
    z.ctrl.onclick = e => {
      const b = e.target.closest("[data-a]"); if (!b) return;
      if (b.dataset.a === "n") nouveau();
      if (b.dataset.a === "t") { D.trace = true; dessine(); z.msg.innerHTML = `Les points sont <b>alignés</b> : les minéraux ont le même âge (système fermé en même temps). Droite : y = a·x + b avec <b>a = ${D.af.toFixed(6).replace(".", ",")}</b> et b = ${D.bf.toFixed(4).replace(".", ",")} (b = rapport ⁸⁷Sr/⁸⁶Sr initial, le même pour tous les minéraux).`; }
      if (b.dataset.a === "v") {
        if (!D.trace) { z.ctrl.querySelector(".is-fb").innerHTML = "Trace d'abord la droite pour lire a."; return; }
        const t = Math.log(D.af + 1) / LAMBDA / 1e6, rep = parseFloat(String(z.ctrl.querySelector(".is-rep").value).replace(",", ".")), ok = Math.abs(rep - t) / t < .04;
        z.ctrl.querySelector(".is-fb").innerHTML = (ok ? "✅ Bravo ! " : "❌ Pas encore. ") + `Calcul : t = ln(a + 1) / λ = ln(1 + ${D.af.toFixed(6).replace(".", ",")}) / 1,42×10⁻¹¹ ≈ <b>${Math.round(t)} Ma</b>.`;
        if (ok) fete(el, 1);
      }
    };
    nouveau();
  }

  /* ==================================================================
     Montage automatique des animations
     ================================================================== */
  const ANIMS = { "arc-reflexe": arcReflexe, "potentiel-action": potentielAction, "synapse": synapse, "sommation": sommation, "sarcomere": sarcomere, "voies-atp": voiesAtp, "glycemie": glycemie, "stress": stress, "chronologie-relative": chronoRelative, "radioactivite": radioactivite, "isochrone": isochrone };
  const montes = new WeakSet();
  function monter(racine) {
    (racine || document).querySelectorAll("[data-anim]").forEach(el => {
      if (montes.has(el)) return; const f = ANIMS[el.dataset.anim]; if (!f) return;
      montes.add(el); el.classList.add("card", "sv-anim", "pg-ne-pas-lire");
      try { f(el); } catch (e) { el.innerHTML = `<p class="note">⚠️ Cette animation n'a pas pu démarrer.</p>`; console.error(e); }
    });
  }
  const demarrer = () => { const m = document.getElementById("contenu"); if (!m) return; let attente = 0; new MutationObserver(() => { if (attente) return; attente = requestAnimationFrame(() => { attente = 0; monter(m); }); }).observe(m, { childList: true, subtree: true }); monter(m); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
  return { tp, monter, ANIMS: Object.keys(ANIMS) };
})();
