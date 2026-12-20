/* =====================================================================
   Pédagogie (créé le 2026-12-05) : des aides pour TOUS les profils d'élèves.
   - 🎒 Mes aides : taille du texte, lecture aérée, règle de lecture, mode calme,
     lecture à voix haute (voix de l'appareil uniquement), minuteur, respiration.
   - 🪜 Cours pas à pas : une partie à la fois + pause rappel (écrire ce qu'on retient).
   - 🌱 Révision du jour : répétition espacée + mélange des matières + niveau de confiance,
     avec un potager qui pousse.
   - 🏡 La cabane des méthodes : les méthodes qui marchent + « Mon profil d'apprenti ».
   Tout reste dans le navigateur (localStorage), rien n'est envoyé.
   Personnage guide : Ti Kamé (création originale du site).
   ===================================================================== */
(function () {
  "use strict";
  let A = null; // outils fournis par app.js (store, esc, md, MATIERES, chapitre…)
  const LS = (k, d) => { try { const v = localStorage.getItem("rs:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const LSset = (k, v) => { try { localStorage.setItem("rs:" + k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calme = () => document.documentElement.classList.contains("pg-calme") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const BASE = (document.currentScript && document.currentScript.src || "pedago/pedago.js").replace(/pedago\.js.*$/, "");
  const KAME = p => `${BASE}ti-kame-${p}.svg?v=1`;

  /* =================================================================
     1. 🎒 MES AIDES (sur toutes les pages)
     ================================================================= */
  const AIDES0 = { taille: 0, aere: false, regle: false, calme: false, son: false };
  const aides = () => Object.assign({}, AIDES0, LS("aides", {}));
  function appliquer() {
    const a = aides(), h = document.documentElement;
    [1, 2, 3].forEach(n => h.classList.toggle("pg-t" + n, a.taille === n));
    h.classList.toggle("pg-aere", a.aere); h.classList.toggle("pg-calme", a.calme);
    regle(a.regle);
    const s = document.getElementById("pgSac"); if (s) s.querySelectorAll("[data-a]").forEach(x => { const k = x.dataset.a; if (x.type === "checkbox") x.checked = !!a[k]; });
    const t = document.getElementById("pgTaille"); if (t) t.textContent = ["Normal", "Grand", "Très grand", "Énorme"][a.taille];
  }
  function reglerAides(chg) { LSset("aides", Object.assign(aides(), chg)); appliquer(); }

  /* règle de lecture : une bande qui suit la souris ou le doigt */
  let bande = null;
  function regle(on) {
    if (on && !bande) {
      bande = document.createElement("div"); bande.id = "pgRegle"; bande.setAttribute("aria-hidden", "true"); document.body.appendChild(bande);
      const suivre = y => { bande.style.top = (y - 22) + "px"; };
      bande._m = e => suivre(e.clientY); bande._t = e => e.touches[0] && suivre(e.touches[0].clientY - 50);
      addEventListener("mousemove", bande._m, { passive: true }); addEventListener("touchmove", bande._t, { passive: true });
      suivre(innerHeight / 2);
    } else if (!on && bande) { removeEventListener("mousemove", bande._m); removeEventListener("touchmove", bande._t); bande.remove(); bande = null; }
  }

  /* ---------- lecture à voix haute (voix installées sur l'appareil seulement) ---------- */
  /* La meilleure voix française de l'appareil : « Premium », « Améliorée », « Natural »… d'abord.
     Une voix « en ligne » (le texte part chez Google ou Microsoft) seulement si l'élève l'a choisie lui-même. */
  const noteVoix = v => (/premium/i.test(v.name) ? 6 : 0) + (/enhanced|am[ée]lior|natural|neural|naturelle/i.test(v.name) ? 4 : 0) + (/am[ée]lie|thomas|audrey|aur[ée]lie|denise|henri|vivienne|remy|eloise/i.test(v.name) ? 1 : 0) + (/fr-FR/i.test(v.lang) ? 1 : 0) + (/compact|eddy|flo|grandma|grandpa|jacques|reed|rocko|sandy|shelley/i.test(v.name) ? -4 : 0);
  const voixFr = () => ("speechSynthesis" in window ? speechSynthesis.getVoices() : []).filter(v => /^fr/i.test(v.lang)).sort((a, b) => (b.localService - a.localService) || noteVoix(b) - noteVoix(a));
  /* 🦎 Voix de Ti Kamé : chaque phrase des cours est enregistrée à l'avance (contenu/voix/<empreinte>.mp3, même voix que les podcasts).
     Une phrase sans enregistrement (cours modifié, texte sélectionné…) est lue par la voix de l'appareil. */
  const hache = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, "0"); };
  const decoupe = t => (t.replace(/\s+/g, " ").match(/[^.!?;:]+[.!?;:]*\s*/g) || [t]).map(x => x.trim()).filter(Boolean);
  const DOSV = BASE + "../contenu/voix/";
  let kameSet = null, kameP = null;
  const kameListe = () => kameP || (kameP = fetch(DOSV + "index.json").then(r => r.ok ? r.json() : []).catch(() => []).then(a => (kameSet = new Set(a))));
  const voixKame = () => LS("voixMode", "kame") === "kame";
  const voix = {
    v: null, jeton: 0, el: null,
    async kame(morceaux, fin, j) {
      const liste = await kameListe(); const el = this.el;
      const vit = Math.max(.6, Math.min(1.6, LS("voixVit", .95) / .95));
      for (let i = 0; i < morceaux.length; i++) {
        if (j !== this.jeton) return;
        const m = morceaux[i], h = hache(m), suiv = morceaux[i + 1];
        if (suiv && liste.has(hache(suiv))) fetch(DOSV + hache(suiv) + ".mp3").catch(() => {});
        if (liste.has(h)) {
          await new Promise(ok => { el.onended = el.onerror = ok; el.src = DOSV + h + ".mp3"; el.playbackRate = vit; const pr = el.play(); if (pr) pr.catch(ok); });
        } else {
          const v = this.choisir(); if (!v) continue;
          await new Promise(ok => { const u = new SpeechSynthesisUtterance(m); u.voice = v; u.lang = v.lang; u.rate = LS("voixVit", .95); u.onend = u.onerror = ok; speechSynthesis.speak(u); });
        }
      }
      if (j === this.jeton && fin) fin();
    },
    choisir() {
      if (!("speechSynthesis" in window)) return null;
      const toutes = voixFr(), nom = LS("voixNom", ""), perso = toutes.find(v => v.name === nom && (v.localService || LS("voixEnLigne", false)));
      return (this.v = perso || toutes.find(v => v.localService) || null);
    },
    lire(texte, fin) {
      this.stop();
      if (voixKame() && "Audio" in window) {
        /* on « débloque » le lecteur pendant le clic (obligatoire sur iPhone), puis on enchaîne les phrases */
        if (!this.el) this.el = new Audio();
        this.el.src = DOSV + "silence.mp3"; const pr = this.el.play(); if (pr) pr.catch(() => {});
        this.kame(decoupe(texte), fin, this.jeton); return true;
      }
      const v = this.choisir();
      if (!v) { alerteDouce("🔇 Aucune voix française installée sur cet appareil. Sur iPhone/iPad : Réglages › Accessibilité › Contenu énoncé › Voix. Sur Windows : Paramètres › Heure et langue › Voix."); return false; }
      const morceaux = texte.replace(/\s+/g, " ").match(/[^.!?;:]+[.!?;:]*\s*/g) || [texte];
      const vit = LS("voixVit", .95);
      morceaux.forEach((m, i) => { const u = new SpeechSynthesisUtterance(m.trim()); u.voice = v; u.lang = v.lang; u.rate = vit; u.pitch = 1; if (i === morceaux.length - 1 && fin) u.onend = fin; speechSynthesis.speak(u); });
      return true;
    },
    stop() { this.jeton++; if (this.el) { this.el.onended = this.el.onerror = null; this.el.pause(); } if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  };
  if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener("voiceschanged", () => voix.choisir()); }
  /* formules : on les lit « à la française » à partir du code LaTeX caché par KaTeX */
  function parler(t) {
    for (let i = 0; i < 4; i++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, " $1 sur $2 ").replace(/\\sqrt\{([^{}]*)\}/g, " racine de $1 ");
    t = t.replace(/\\lim(\\limits)?_\{([^{}]*)\}/g, " limite quand $2, de ").replace(/\\lim(\\limits)?/g, " limite ")
      .replace(/\^\{?2\}?/g, " au carré ").replace(/\^\{?3\}?/g, " au cube ").replace(/\^\{([^{}]*)\}|\^(\S)/g, " puissance $1$2 ")
      .replace(/_\{([^{}]*)\}|_(\S)/g, " indice $1$2 ").replace(/'/g, " prime ")
      .replace(/\+\s*\\infty/g, " plus l'infini ").replace(/-\s*\\infty/g, " moins l'infini ").replace(/\\infty/g, " l'infini ")
      .replace(/\\(to|rightarrow|longrightarrow)/g, " tend vers ").replace(/\\(times|cdot)/g, " fois ").replace(/\\(leq|le|leqslant)\b/g, " inférieur ou égal à ").replace(/\\(geq|ge|geqslant)\b/g, " supérieur ou égal à ")
      .replace(/\\neq/g, " différent de ").replace(/\\in\b/g, " appartient à ").replace(/\\mathbb\{R\}/g, " R ").replace(/\\Delta/g, " delta ").replace(/\\pi/g, " pi ").replace(/\\approx/g, " environ ")
      .replace(/\\(left|right|displaystyle|limits|,|;|!|quad|qquad)/g, " ").replace(/\\text\{([^{}]*)\}/g, " $1 ").replace(/\\([a-zA-Z]+)/g, " $1 ")
      .replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ").replace(/=/g, " égal ").replace(/\+/g, " plus ").replace(/(\S)\s*-\s*/g, "$1 moins ").replace(/^\s*-/, " moins ")
      .replace(/\//g, " sur ").replace(/[{}]/g, " ");
    return " " + t.replace(/\s+/g, " ").trim() + " ";
  }
  function texteLisible(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll(".katex").forEach(k => { const a = k.querySelector("annotation"); k.replaceWith(document.createTextNode(a ? parler(a.textContent) : k.textContent)); });
    c.querySelectorAll("button,svg,.pg-ne-pas-lire,script,style").forEach(x => x.remove());
    c.querySelectorAll("h1,h2,h3,h4,p,li,tr,summary,legend").forEach(x => x.append(document.createTextNode(". ")));
    return c.textContent.replace(/\.\s*\./g, ".").replace(/\s+/g, " ").trim();
  }

  /* ---------- minuteur de concentration ---------- */
  let audio = null, tic = null;
  const minut = { get() { try { return JSON.parse(sessionStorage.getItem("rs:minut") || "null"); } catch (e) { return null; } }, set(v) { try { v ? sessionStorage.setItem("rs:minut", JSON.stringify(v)) : sessionStorage.removeItem("rs:minut"); } catch (e) {} } };
  function lancerMinuteur(min, phase) {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    minut.set({ fin: Date.now() + min * 6e4, dur: min * 6e4, phase: phase || "travail", min }); suivreMinuteur();
  }
  function carillon() {
    if (!audio) return;
    [660, 880, 990].forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(audio.destination);
      const t = audio.currentTime + i * .28; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .9); o.start(t); o.stop(t + 1); });
  }
  function suivreMinuteur() {
    clearInterval(tic); let pill = document.getElementById("pgMinut");
    const m = minut.get(); if (!m) { pill && pill.remove(); return; }
    if (!pill) { pill = document.createElement("div"); pill.id = "pgMinut"; pill.setAttribute("role", "timer"); document.body.appendChild(pill); }
    const maj = () => {
      const r = Math.max(0, m.fin - Date.now()), mm = Math.floor(r / 6e4), ss = Math.floor(r % 6e4 / 1e3), pct = 1 - r / m.dur;
      pill.innerHTML = `<span class="pg-feuille" style="--p:${pct}" aria-hidden="true"></span><span>${m.phase === "pause" ? "☕ Pause" : "📚 Concentration"} <b>${mm}:${String(ss).padStart(2, "0")}</b></span><button type="button" aria-label="Arrêter le minuteur">✕</button>`;
      pill.querySelector("button").onclick = () => { minut.set(null); suivreMinuteur(); };
      if (r <= 0) {
        clearInterval(tic); carillon();
        if (m.phase === "travail") { alerteDouce(`🌿 Bravo, ${m.min} minutes de concentration ! Fais une pause de 5 minutes : bois un verre d'eau, étire-toi, regarde au loin.`); lancerMinuteur(5, "pause"); }
        else { alerteDouce("📚 La pause est finie. On reprend tranquillement ?"); minut.set(null); suivreMinuteur(); }
      }
    };
    maj(); tic = setInterval(maj, 1000);
  }

  /* ---------- respiration guidée (cohérence cardiaque : 5 s / 5 s) ---------- */
  function respirer() {
    const d = document.createElement("div"); d.className = "pg-voile"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Respirer une minute");
    d.innerHTML = `<div class="pg-modale card"><h2>🫧 Une minute pour respirer</h2><p class="note">Avant un contrôle ou quand tu te sens stressé·e : inspire quand la bulle grossit, expire quand elle rapetisse.</p>
      <div class="pg-bulle${calme() ? " fixe" : ""}" aria-hidden="true"></div><p class="pg-consigne" aria-live="polite">Prêt·e ?</p><p class="pg-reste note"></p>
      <button class="btn alt" type="button">Fermer</button></div>`;
    document.body.appendChild(d); const fermer = () => { clearInterval(it); d.remove(); };
    d.querySelector("button").onclick = fermer; d.addEventListener("keydown", e => e.key === "Escape" && fermer()); d.querySelector("button").focus();
    let t = 0; const cons = d.querySelector(".pg-consigne"), reste = d.querySelector(".pg-reste");
    const it = setInterval(() => { const ph = Math.floor(t / 5) % 2; cons.textContent = t >= 60 ? "C'est fini. Bravo 🌿" : ph ? `Expire doucement… ${5 - t % 5}` : `Inspire par le nez… ${5 - t % 5}`; reste.textContent = t < 60 ? `encore ${60 - t} s` : ""; if (t >= 60) clearInterval(it); t++; }, 1000);
  }

  function alerteDouce(txt) {
    let b = document.getElementById("pgAlerte"); if (!b) { b = document.createElement("div"); b.id = "pgAlerte"; b.setAttribute("role", "status"); document.body.appendChild(b); }
    b.innerHTML = `<img src="${KAME("salut")}" alt=""><p>${txt}</p><button type="button" aria-label="Fermer">✕</button>`; b.hidden = false;
    b.querySelector("button").onclick = () => { b.hidden = true; };
  }

  function sac() {
    if (document.getElementById("pgSac")) return;
    const w = document.createElement("div"); w.id = "pgSac";
    w.innerHTML = `<button type="button" class="pg-sac-btn" aria-expanded="false" aria-controls="pgSacPanneau"><span aria-hidden="true">🎒</span><span class="pg-sac-txt">Mes aides</span></button>
      <div id="pgSacPanneau" class="pg-sac-panneau" hidden role="group" aria-label="Mes aides pour apprendre">
        <h2>🎒 Mes aides</h2>
        <p class="note">Règle le site comme il te va. Tout reste sur cet appareil.</p>
        <div class="pg-ligne"><span>🔠 Taille du texte : <b id="pgTaille">Normal</b></span><span><button type="button" class="btn alt sm" data-t="-1" aria-label="Texte plus petit">A−</button> <button type="button" class="btn alt sm" data-t="1" aria-label="Texte plus grand">A+</button></span></div>
        <label class="pg-ligne"><span>📖 <b>Lecture aérée</b><small>plus d'espace entre lettres, mots et lignes (aide pour la dyslexie)</small></span><input type="checkbox" class="pg-inter" data-a="aere"></label>
        <label class="pg-ligne"><span>📏 <b>Règle de lecture</b><small>une bande suit ta souris ou ton doigt pour ne pas perdre la ligne</small></span><input type="checkbox" class="pg-inter" data-a="regle"></label>
        <label class="pg-ligne"><span>🍃 <b>Mode calme</b><small>coupe les animations et les décors qui distraient</small></span><input type="checkbox" class="pg-inter" data-a="calme"></label>
        <label class="pg-ligne"><span>🔔 <b>Petits sons de fête</b><small>une mélodie douce à la fin d'un exercice</small></span><input type="checkbox" class="pg-inter" data-a="son"></label>
        <div class="pg-ligne"><span>🔊 <b>Écouter</b><small>sélectionne un texte (ou rien pour la page), puis appuie</small></span><span><button type="button" class="btn sm" id="pgLire">🔊 Lire</button> <button type="button" class="btn alt sm" id="pgStop" aria-label="Arrêter la lecture">⏹</button></span></div>
        <div class="pg-ligne pg-voix"><span>🗣️ <b>Voix</b><small id="pgVoixInfo">la plus naturelle de ton appareil</small></span><span><select id="pgVoixSel" aria-label="Choisir la voix"></select> <button type="button" class="btn alt sm" id="pgTest" aria-label="Tester la voix">▶</button></span></div>
        <details class="pg-astuce"><summary>Une voix plus naturelle ?</summary><p><b>iPhone / iPad</b> : Réglages › Accessibilité › Contenu énoncé › Voix › Français, puis télécharge <b>Amélie</b> ou <b>Thomas</b> en version <b>Premium</b> ou <b>Améliorée</b>. Elle apparaîtra ici.</p><p><b>Windows</b> : Paramètres › Heure et langue › Voix › Ajouter des voix › Français. Avec <b>Edge</b>, tu peux aussi choisir ci-dessus une voix 🌐 <b>en ligne</b> (Denise, Henri…), très naturelle, mais le texte lu passe alors par Microsoft.</p></details>
        <div class="pg-ligne"><span>🐢 Vitesse de la voix</span><select id="pgVit" aria-label="Vitesse de la voix"><option value="0.8">lente</option><option value="0.95">normale</option><option value="1.15">rapide</option></select></div>
        <div class="pg-ligne"><span>⏳ <b>Minuteur</b><small>travail concentré puis 5 min de pause</small></span><span><button type="button" class="btn alt sm" data-min="15">15 min</button> <button type="button" class="btn alt sm" data-min="25">25 min</button></span></div>
        <div class="pg-ligne"><span>🫧 <b>Respirer 1 minute</b><small>contre le stress avant un contrôle</small></span><button type="button" class="btn alt sm" id="pgRespi">Go</button></div>
        <p class="pg-liens"><a href="${BASE}../#methodes">🏡 La cabane des méthodes</a> · <a href="${BASE}../#revision">🌱 Révision du jour</a></p>
      </div>`;
    document.body.appendChild(w);
    const b = w.querySelector(".pg-sac-btn"), pan = w.querySelector(".pg-sac-panneau");
    const ouvrir = o => { pan.hidden = !o; b.setAttribute("aria-expanded", o); };
    b.onclick = () => ouvrir(pan.hidden);
    document.addEventListener("click", e => { if (!pan.hidden && !w.contains(e.target)) ouvrir(false); });
    w.addEventListener("keydown", e => { if (e.key === "Escape" && !pan.hidden) { ouvrir(false); b.focus(); } });
    pan.querySelectorAll("[data-t]").forEach(x => x.onclick = () => reglerAides({ taille: Math.max(0, Math.min(3, aides().taille + +x.dataset.t)) }));
    pan.querySelectorAll("input[data-a]").forEach(x => x.onchange = () => reglerAides({ [x.dataset.a]: x.checked }));
    pan.querySelectorAll("[data-min]").forEach(x => x.onclick = () => { lancerMinuteur(+x.dataset.min); ouvrir(false); });
    pan.querySelector("#pgRespi").onclick = () => { ouvrir(false); respirer(); };
    const vit = pan.querySelector("#pgVit"); vit.value = String(LS("voixVit", .95)); if (!vit.value) vit.value = "0.95"; vit.onchange = () => LSset("voixVit", +vit.value);
    pan.querySelector("#pgStop").onclick = () => voix.stop();
    const sel = pan.querySelector("#pgVoixSel"), info = pan.querySelector("#pgVoixInfo");
    const remplir = () => {
      const l = voixFr(), cur = voix.choisir(), k = voixKame();
      sel.innerHTML = `<option value="__kame"${k ? " selected" : ""}>🦎 Ti Kamé (la voix des podcasts)</option>` + (l.length ? l.map(v => `<option value="${esc(v.name)}"${!k && cur && v.name === cur.name ? " selected" : ""}>${v.localService ? "" : "🌐 "}${esc(v.name.replace(/^Microsoft |^Google /, "").replace(/ - French.*| Online.*/i, ""))}${v.localService ? "" : " (en ligne)"}</option>`).join("") : "");
      info.textContent = k ? "enregistrée sur ce site : rien n'est envoyé" : !cur ? "aucune voix française sur cet appareil" : cur.localService ? "installée sur ton appareil : rien n'est envoyé" : "🌐 en ligne : le texte lu passe par " + (/google/i.test(cur.name) ? "Google" : "Microsoft");
    };
    remplir(); if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", remplir);
    sel.onchange = () => { if (sel.value === "__kame") { LSset("voixMode", "kame"); remplir(); return; } LSset("voixMode", "appareil"); const v = voixFr().find(x => x.name === sel.value); if (!v) return; if (!v.localService) LSset("voixEnLigne", true); LSset("voixNom", v.name); remplir(); };
    pan.querySelector("#pgTest").onclick = () => voix.lire(voixKame() ? "Bonjour ! Je suis Ti Kamé, et je vais te lire le cours. On révise ensemble, tranquillement." : "Bonjour ! Je suis la voix qui va te lire le cours. On révise ensemble, tranquillement.");
    let selection = "";
    document.addEventListener("selectionchange", () => { const s = String(getSelection() || "").trim(); if (s && !pan.contains(getSelection().anchorNode)) selection = s; });
    pan.querySelector("#pgLire").onmousedown = e => e.preventDefault();
    pan.querySelector("#pgLire").onclick = () => {
      const sel = getSelection(); let t = "";
      if (sel && sel.rangeCount && String(sel).trim()) { const d = document.createElement("div"); d.appendChild(sel.getRangeAt(0).cloneContents()); t = texteLisible(d); }
      else if (selection) t = selection;
      else t = texteLisible(document.getElementById("panneau") || document.getElementById("contenu") || document.querySelector("main") || document.body);
      selection = ""; voix.lire(t);
    };
    appliquer(); suivreMinuteur();
  }

  /* =================================================================
     2. 🪜 COURS PAS À PAS (onglet Cours)
     ================================================================= */
  const BAC = /dissertation|sujets? type|sujets? de bac|explication de texte/i;
  function coursOutils(p, m, c) {
    const art = p.querySelector("article.cours"); if (!art || !c.cours) return;
    const niv = art.querySelector("h2") ? "H2" : art.querySelector("h3") ? "H3" : null;
    /* découpe en parties */
    const parties = []; let cur = { titre: "Introduction", nodes: [] };
    [...art.children].forEach(n => { if (n.tagName === niv) { if (cur.nodes.length) parties.push(cur); cur = { titre: n.textContent.trim(), nodes: [n] }; } else cur.nodes.push(n); });
    if (cur.nodes.length) parties.push(cur);
    const cours = parties.filter(x => !BAC.test(x.titre));
    const barre = document.createElement("div"); barre.className = "pg-barre card";
    barre.innerHTML = `<span class="pg-barre-t">Comment veux-tu apprendre ?</span>
      <button type="button" class="btn alt sm on" data-mode="tout" aria-pressed="true">📜 Tout le cours</button>
      ${cours.length > 1 ? `<button type="button" class="btn alt sm" data-mode="pas" aria-pressed="false">🪜 Pas à pas</button>` : ""}
      ${cours.length > 1 ? `<button type="button" class="btn alt sm" data-mode="plan" aria-pressed="false">🗺️ Le plan d'abord</button>` : ""}
      <button type="button" class="btn alt sm" data-mode="ecouter">🔊 Écouter</button>`;
    art.parentNode.insertBefore(barre, art);
    const zone = document.createElement("div"); zone.className = "pg-zone"; art.parentNode.insertBefore(zone, art.nextSibling);
    const cle = `etapes:${m.id}/${c.id}`;
    const jeu = gamifier(art, cours, parties.filter(x => BAC.test(x.titre)), m, c);
    const modes = barre.querySelectorAll("[data-mode]");
    const choisir = mode => {
      if (mode === "ecouter") {
        const bt = barre.querySelector("[data-mode=ecouter]");
        if (bt.dataset.lit) { voix.stop(); delete bt.dataset.lit; bt.textContent = "🔊 Écouter"; return; }
        const cible = zone.querySelector(".pg-etape-corps") || art;
        if (voix.lire(texteLisible(cible), () => { delete bt.dataset.lit; bt.textContent = "🔊 Écouter"; })) { bt.dataset.lit = 1; bt.textContent = "⏹ Arrêter"; }
        return;
      }
      voix.stop(); const be = barre.querySelector("[data-mode=ecouter]"); delete be.dataset.lit; be.textContent = "🔊 Écouter";
      modes.forEach(b => { if (b.dataset.mode !== "ecouter") { b.classList.toggle("on", b.dataset.mode === mode); b.setAttribute("aria-pressed", b.dataset.mode === mode); } });
      art.hidden = mode === "pas"; zone.innerHTML = ""; if (jeu) jeu.forEach(x => { x.hidden = mode === "pas"; });
      if (mode === "plan") planCours(zone, cours, art);
      if (mode === "pas") pasAPas(zone, cours, c, cle, 0);
    };
    modes.forEach(b => b.onclick = () => choisir(b.dataset.mode));
    podcast(barre, m, c);
  }
  /* 🎧 Podcast du chapitre : affiché seulement si contenu/<matière>/podcasts/<chapitre>.mp3 existe */
  function podcast(barre, m, c) {
    const src = `contenu/${m.id}/podcasts/${c.id}`;
    fetch(src + ".mp3", { method: "HEAD", cache: "no-cache" }).then(r => {
      if (!r.ok || !barre.isConnected) return;
      const k = document.createElement("section"); k.className = "card pg-pod";
      k.innerHTML = `<img class="pg-pod-kame" src="${KAME("lecture")}" alt="">
        <div class="pg-pod-c"><h2>🎧 Le Journal des Révisions</h2>
        <p class="note">Ti Kamé te présente l'essentiel du chapitre en 2 ou 3 minutes. Idéal dans le bus, avant de lire le cours ou pour réviser la veille.</p>
        <audio controls preload="none" src="${src}.mp3"></audio>
        <div class="pg-pod-v" role="group" aria-label="Vitesse d'écoute">Vitesse : ${[0.8, 1, 1.25, 1.5].map(v => `<button type="button" class="btn alt sm${v === 1 ? " on" : ""}" data-v="${v}" aria-pressed="${v === 1}">×${String(v).replace(".", ",")}</button>`).join("")}</div>
        <details class="pg-pod-t"><summary>📄 Lire le texte du podcast</summary><div class="pg-pod-txt">Chargement…</div></details>
        <p class="pg-pod-m">Voix de synthèse Piper (« siwis », licence CC BY 4.0). Le fichier est lu depuis ce site, rien n'est envoyé ailleurs.</p></div>`;
      barre.parentNode.insertBefore(k, barre);
      const au = k.querySelector("audio");
      k.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
        au.playbackRate = +b.dataset.v;
        k.querySelectorAll("[data-v]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      });
      au.addEventListener("play", () => voix.stop());
      au.addEventListener("ended", () => {
        const cle = `podcasts`, vus = LS(cle, {});
        if (!vus[`${m.id}/${c.id}`]) { vus[`${m.id}/${c.id}`] = Date.now(); LSset(cle, vus); fete(null, 1, "Podcast écouté !"); }
      });
      k.querySelector("details").addEventListener("toggle", e => {
        const d = k.querySelector(".pg-pod-txt"); if (!e.target.open || d.dataset.ok) return;
        fetch(src + ".txt").then(r => r.ok ? r.text() : Promise.reject()).then(t => { d.dataset.ok = 1; d.innerHTML = t.trim().split(/\n+/).map(l => `<p>${esc(l)}</p>`).join(""); }).catch(() => { d.textContent = "Texte indisponible."; });
      });
    }).catch(() => {});
  }
  /* ✏️ EXERCICES : niveau progressif, ⭐ prépa, 💡 indices un par un, ⏳ minuteur lancé en cliquant sur Ti Kamé */
  let exoMinut = null;
  function exos(p, liste) {
    const cartes = [...p.querySelectorAll("section.exo[data-i], section.etude[data-i]")];
    if (!cartes.length) return;
    const n = liste.length;
    const niveau = i => { const r = n <= 1 ? 0 : i / (n - 1); return r < .3 ? ["🌱", "Échauffement", "n1"] : r < .7 ? ["🌿", "Entraînement", "n2"] : ["🌳", "Approfondissement", "n3"]; };
    const intro = document.createElement("div"); intro.className = "card pg-exo-intro";
    intro.innerHTML = `<img src="${KAME("salut")}" alt=""><p>Les exercices vont du plus facile au plus difficile. Bloqué ? Ouvre un <b>💡 indice</b> avant la correction. Les exercices <b>⭐ Prépa</b> visent la classe prépa. Pour te chronométrer, <b>clique sur moi</b> dans un exercice : je retourne mon sablier !</p>`;
    p.prepend(intro);
    cartes.forEach(sec => {
      const i = +sec.dataset.i, x = liste[i]; if (!x) return;
      const [ic, nom, cl] = niveau(i), min = x.duree || (cl === "n1" ? 5 : cl === "n2" ? 10 : 20);
      const h2 = sec.querySelector("h2");
      h2.insertAdjacentHTML("beforebegin", `<div class="pg-exo-tete"><span class="pg-niv ${cl}">${ic} ${nom}</span>${window.PdfExo ? `<button type="button" class="pg-pdf" aria-label="Version PDF de l'exercice ${i + 1}, avec grilles grand carreau">📄 PDF</button>` : ""}${x.prepa ? `<span class="pg-prepa" title="Exercice de niveau classe préparatoire">⭐ Prépa</span>` : ""}<span class="pg-exo-num">${i + 1} / ${n}</span>
        <button type="button" class="pg-chrono" aria-label="Lancer le minuteur de ${min} minutes avec Ti Kamé"><img src="${KAME("salut")}" alt=""><span class="pg-sablier" aria-hidden="true">⏳</span><span class="pg-chrono-t">${min} min</span></button></div>`);
      if (x.indices && x.indices.length) {
        const zone = document.createElement("div"); zone.className = "pg-indices";
        zone.innerHTML = `<button type="button" class="btn alt sm pg-ind-btn">💡 Indice 1 / ${x.indices.length}</button><ol class="pg-ind-liste"></ol>`;
        const avant = sec.querySelector("details, .voir, label.note") ; avant ? avant.before(zone) : sec.appendChild(zone);
        let k = 0; const bt = zone.querySelector(".pg-ind-btn"), ol = zone.querySelector("ol");
        bt.onclick = () => { if (k >= x.indices.length) return; const li = document.createElement("li"); li.innerHTML = A.md ? A.md(x.indices[k], true) : esc(x.indices[k]); ol.appendChild(li); k++;
          bt.textContent = k < x.indices.length ? `💡 Indice ${k + 1} / ${x.indices.length}` : "💡 Plus d'indice : à toi de jouer !"; bt.disabled = k >= x.indices.length;
          if (window.renderMathInElement) try { renderMathInElement(li, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); } catch (e) {} };
      }
      const bp = sec.querySelector(".pg-pdf");
      if (bp) bp.onclick = () => {
        const mid = document.body.dataset.matiere, mat = (A.MATIERES || []).find(m => m.id === mid);
        const h1 = document.querySelector("main h1");
        PdfExo.ouvrir({ site: (document.getElementById("brandTitle") || {}).textContent || "Révisions", matiere: mat ? mat.nom : "", chapitre: h1 ? h1.textContent.trim() : "",
          num: i + 1, total: n, niveau: nom + (x.prepa ? " · ⭐ Prépa" : ""), titre: x.titre, enonceHtml: A.md(x.enonce) });
      };
      const ch = sec.querySelector(".pg-chrono");
      ch.onclick = () => chronoExo(sec, ch, min);
    });
  }
  function chronoExo(sec, ch, min) {
    const t = ch.querySelector(".pg-chrono-t");
    if (exoMinut && exoMinut.ch === ch) { /* 2e clic : arrêter */
      clearInterval(exoMinut.id); exoMinut = null; ch.classList.remove("on"); t.textContent = min + " min"; ch.setAttribute("aria-label", `Lancer le minuteur de ${min} minutes avec Ti Kamé`); return; }
    if (exoMinut) { clearInterval(exoMinut.id); exoMinut.ch.classList.remove("on"); exoMinut.ch.querySelector(".pg-chrono-t").textContent = exoMinut.min + " min"; }
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    ch.classList.remove("flip"); void ch.offsetWidth; ch.classList.add("flip", "on");
    ch.setAttribute("aria-label", "Arrêter le minuteur");
    const fin = Date.now() + min * 6e4;
    const maj = () => {
      const r = Math.max(0, fin - Date.now()), s = Math.ceil(r / 1000);
      t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      if (r <= 0) { clearInterval(exoMinut.id); exoMinut = null; ch.classList.remove("on"); t.textContent = "⏰ fini"; carillon();
        alerteDouce(`⏰ Les ${min} minutes sont passées ! Si tu bloques encore, ouvre un 💡 indice, puis la correction.`); }
    };
    exoMinut = { ch, min, id: setInterval(maj, 500) }; maj();
  }
  function planCours(zone, cours, art) {
    zone.innerHTML = `<div class="card pg-plan"><h2>🗺️ Le plan du cours</h2><p class="note">Lire le plan avant le cours aide ton cerveau à ranger les idées. Pour chaque partie, demande-toi : « qu'est-ce que je sais déjà là-dessus ? »</p>
      <ol>${cours.map((x, i) => `<li><a href="#" data-i="${i}">${esc(x.titre)}</a></li>`).join("")}</ol></div>`;
    zone.querySelectorAll("[data-i]").forEach(a => a.onclick = e => { e.preventDefault(); const n = cours[a.dataset.i].nodes[0]; n.scrollIntoView({ behavior: calme() ? "auto" : "smooth" }); n.tabIndex = -1; n.focus({ preventScroll: true }); });
  }
  function pasAPas(zone, cours, c, cle, i) {
    const notes = LS(cle, {});
    if (i >= cours.length) {
      const fragiles = cours.map((x, j) => [x, notes[j]]).filter(([x, n]) => n !== undefined && n < 2);
      zone.innerHTML = `<div class="card pg-fin"><img class="pg-kame" src="${KAME("victoire")}" alt="Ti Kamé lève les bras, content">
        <div><h2>Tu as fini le cours ! 🎉</h2>
        ${fragiles.length ? `<p>Parties à relire en priorité (tu t'es noté·e « une partie » ou « pas grand-chose ») :</p><ul>${fragiles.map(([x]) => `<li>${esc(x.titre)}</li>`).join("")}</ul>` : `<p>Tu as bien retenu toutes les parties. Super !</p>`}
        <p><b>Le bon réflexe maintenant :</b> se tester. Fais le QCM ou les flashcards, puis reviens demain dans la <a href="#revision">🌱 Révision du jour</a>.</p>
        <button type="button" class="btn alt" id="pgRe">Recommencer</button></div></div>`;
      zone.querySelector("#pgRe").onclick = () => pasAPas(zone, cours, c, cle, 0);
      zone.scrollIntoView({ block: "start" }); fete(zone.querySelector(".pg-fin"), 1 - fragiles.length / Math.max(1, cours.length), "Cours terminé ! 🎉"); return;
    }
    const x = cours[i], pct = Math.round(i / cours.length * 100);
    zone.innerHTML = `<div class="pg-etape">
      <div class="pg-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${cours.length}" aria-valuenow="${i + 1}" aria-label="Partie ${i + 1} sur ${cours.length}"><span style="width:${pct}%"></span><b>Partie ${i + 1} / ${cours.length}</b></div>
      <article class="card cours pg-etape-corps"></article>
      <div class="card pg-rappel">
        <h3>🧠 Pause rappel</h3>
        <p>Cache le cours et écris, <b>avec tes mots</b>, ce que tu as retenu de cette partie. Même faux, ça aide : c'est en cherchant dans sa mémoire qu'on retient.</p>
        <button type="button" class="btn" id="pgCache">🙈 Cacher le cours et essayer</button>
        <div class="pg-essai" hidden><label for="pgTxt" class="note">Ce que je retiens :</label><textarea id="pgTxt" rows="4" placeholder="Par exemple : la dérivée donne la pente de la tangente…"></textarea>
          <button type="button" class="btn" id="pgVoir">👀 Comparer avec le cours</button></div>
        <div class="pg-auto" hidden><p><b>Compare.</b> Tu avais retenu…</p>
          <div class="pg-choix"><button type="button" class="btn alt" data-n="2">😄 Presque tout</button><button type="button" class="btn alt" data-n="1">🤔 Une partie</button><button type="button" class="btn alt" data-n="0">😕 Pas grand-chose</button></div></div>
      </div>
      <div class="pg-nav"><button type="button" class="btn alt" id="pgPrec" ${i ? "" : "disabled"}>← Partie précédente</button><button type="button" class="btn" id="pgSuiv">${i === cours.length - 1 ? "Terminer ✓" : "Partie suivante →"}</button></div></div>`;
    const corps = zone.querySelector(".pg-etape-corps"); x.nodes.forEach(n => corps.appendChild(n.cloneNode(true)));
    const essai = zone.querySelector(".pg-essai"), auto = zone.querySelector(".pg-auto");
    zone.querySelector("#pgCache").onclick = e => { corps.hidden = true; e.target.hidden = true; essai.hidden = false; zone.querySelector("#pgTxt").focus(); };
    zone.querySelector("#pgVoir").onclick = () => { corps.hidden = false; auto.hidden = false; zone.querySelector("#pgVoir").hidden = true; corps.scrollIntoView({ block: "start", behavior: calme() ? "auto" : "smooth" }); };
    auto.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { const n = LS(cle, {}); n[i] = +b.dataset.n; LSset(cle, n); pasAPas(zone, cours, c, cle, i + 1); });
    zone.querySelector("#pgPrec").onclick = () => pasAPas(zone, cours, c, cle, i - 1);
    zone.querySelector("#pgSuiv").onclick = () => pasAPas(zone, cours, c, cle, i + 1);
    if (i) zone.scrollIntoView({ block: "start", behavior: calme() ? "auto" : "smooth" });
  }

  /* =================================================================
     3. 🌱 RÉVISION DU JOUR (répétition espacée + entrelacement)
     ================================================================= */
  const INTERVALLES = [0, 1, 3, 7, 16, 35]; // jours avant de revoir, selon la boîte
  const STADES = ["Pas encore semé", "Graine", "Pousse", "Plant", "Fleur", "Fruit (maîtrisé)"];
  const jourN = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  function plante(b, t) {
    const terre = `<ellipse cx="12" cy="20" rx="9" ry="3.4" fill="#a7774a"/><ellipse cx="12" cy="19.2" rx="7" ry="2.2" fill="#c08c5c"/>`;
    const tige = h => `<path d="M12 19V${19 - h}" stroke="#4f8a3b" stroke-width="1.8" stroke-linecap="round"/>`;
    const f = (x, y, r) => `<path d="M12 ${y}c${r * 3} -${r * 2} ${r * 6} 0 ${r * 7} ${r}c-${r * 3} ${r * 2} -${r * 6} ${r} -${r * 7} -${r}z" transform="${x < 0 ? `scale(-1 1) translate(-24 0)` : ""}" fill="#8cc977" stroke="#4f8a3b" stroke-width=".9"/>`;
    const g = [terre,
      terre + `<ellipse cx="12" cy="17.6" rx="2" ry="1.4" fill="#e8c27c" stroke="#8a5a34" stroke-width=".8"/>`,
      terre + tige(5) + f(1, 15, .55) + f(-1, 15, .55),
      terre + tige(10) + f(1, 15, .7) + f(-1, 13, .7) + f(1, 10, .55) + f(-1, 9.5, .45),
      terre + tige(11) + f(1, 15, .7) + f(-1, 13, .7) + `<g transform="translate(12 7)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-3" rx="2" ry="2.8" fill="#f6b9c9" stroke="#d9849a" stroke-width=".6" transform="rotate(${a})"/>`).join("")}<circle r="1.7" fill="#ffd770"/></g>`,
      terre + `<path d="M12 19v-7" stroke="#8a5a34" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="8" r="6.6" fill="#79b866" stroke="#4f8a3b" stroke-width=".9"/><circle cx="8.5" cy="7" r="1.4" fill="#e0453a"/><circle cx="14.5" cy="5.5" r="1.4" fill="#e0453a"/><circle cx="13" cy="10.5" r="1.4" fill="#e0453a"/>`][b];
    return `<svg class="pg-plante" viewBox="0 0 24 24" role="img" aria-label="${t || STADES[b]}">${g}</svg>`;
  }
  async function tousLesItems() {
    const items = [];
    for (const m of A.MATIERES) {
      for (const cid of await A.listeChapitres(m.id)) {
        let c; try { c = await A.chapitre(m.id, cid); } catch (e) { continue; }
        if (c.type === "presentation") continue;
        c.cartes.forEach(x => items.push({ id: hash(m.id + "/" + cid + "|f|" + x.r), t: "f", m, cid, ct: c.titre, x }));
        c.qcm.forEach(x => items.push({ id: hash(m.id + "/" + cid + "|q|" + x.q), t: "q", m, cid, ct: c.titre, x }));
      }
    }
    return items;
  }
  const srs = () => LS("srs", {});
  function entrelacer(l) {
    const out = [], pool = l.slice();
    while (pool.length) { const last = out[out.length - 1]; let k = pool.findIndex(x => !last || (x.m.id !== last.m.id && x.cid !== last.cid)); if (k < 0) k = pool.findIndex(x => !last || x.cid !== last.cid); if (k < 0) k = 0; out.push(pool.splice(k, 1)[0]); }
    return out;
  }
  async function pageRevision(main) {
    document.title = "Révision du jour";
    main.innerHTML = `${A.fil([["Accueil", "#"], ["Révision du jour", ""]])}<p class="note">Je prépare ton potager… 🌱</p>`;
    const items = await tousLesItems(), st = srs(), auj = jourN(), prof = LS("apprenti", {});
    let filtre = sessionStorage.getItem("rs:revMat") || "", taille = +(sessionStorage.getItem("rs:revTaille") || { 10: 8, 20: 15, 45: 30 }[prof.temps] || 15);
    const calc = () => { const l = items.filter(x => !filtre || x.m.id === filtre); return { l, dues: l.filter(x => st[x.id] && st[x.id][1] <= auj), neufs: l.filter(x => !st[x.id]) }; };
    const dessiner = () => {
      const { l, dues, neufs } = calc(); const n = Math.min(taille, dues.length + neufs.length);
      main.innerHTML = `${A.fil([["Accueil", "#"], ["Révision du jour", ""]])}
      <h1 class="tmat" style="--c:#4f8a3b">🌱 Révision du jour</h1><div class="rule"></div>
      <div class="pg-dialogue"><img class="pg-kame" src="${KAME("lecture")}" alt="Ti Kamé lit un livre"><div class="cosy-bulle pg-bulle-txt"><span class="cosy-nom">Ti Kamé</span>
        <p>${dues.length ? `<b>${dues.length} carte${dues.length > 1 ? "s" : ""}</b> de ton potager ont soif aujourd'hui` : "Aucune carte à arroser aujourd'hui"}${neufs.length ? `, et <b>${neufs.length}</b> graines attendent d'être semées` : ""}.</p>
        <p class="note">Ici, je mélange les chapitres et je te redonne chaque question <b>juste avant que tu l'oublies</b> : demain, puis dans 3 jours, 1 semaine, 2 semaines, 1 mois… C'est la méthode la plus efficace pour retenir longtemps.</p></div></div>
      <div class="card pg-lanceur">
        <div class="pg-choix" role="group" aria-label="Matière"><span class="note">Matière :</span>${[["", "🌈 Tout mélanger"]].concat(A.MATIERES.map(m => [m.id, m.icone + " " + m.nom])).map(([id, nom]) => `<button type="button" class="btn alt sm${filtre === id ? " on" : ""}" aria-pressed="${filtre === id}" data-mat="${esc(id)}">${esc(nom)}</button>`).join("")}</div>
        <div class="pg-choix" role="group" aria-label="Durée"><span class="note">Durée :</span>${[[8, "⏱️ 5 min"], [15, "⏱️ 10 min"], [30, "⏱️ 20 min"]].map(([k, t]) => `<button type="button" class="btn alt sm${taille === k ? " on" : ""}" aria-pressed="${taille === k}" data-taille="${k}">${t}</button>`).join("")}</div>
        ${n ? `<button type="button" class="btn pg-go" id="pgGo">🌱 Commencer (${n} question${n > 1 ? "s" : ""})</button>` : `<p>🌿 Ton potager est arrosé pour aujourd'hui. Reviens demain !</p><button type="button" class="btn alt" id="pgBonus">🎁 Session bonus quand même</button>`}
        <details class="pg-comment"><summary>Comment ça marche ?</summary>
          <ul><li><b>Flashcard</b> : réfléchis d'abord dans ta tête, retourne, puis dis honnêtement si tu savais.</li>
          <li><b>QCM</b> : réponds, puis dis si tu étais <b>sûr·e</b> ou si tu <b>hésitais</b>. Une erreur faite en étant sûr·e, c'est un <b>piège</b> : on le revoit en priorité.</li>
          <li>Bonne réponse : la plante grandit (🌱 → 🌿 → 🌸 → 🍒) et revient plus tard. Erreur : elle redevient une graine et revient demain.</li>
          <li>Les matières sont mélangées exprès : ton cerveau apprend à reconnaître <i>quelle</i> méthode utiliser, comme le jour du bac.</li></ul></details>
      </div>
      <h2>🧺 Mon potager de souvenirs</h2>
      <div class="pg-potager">${potager(items, st)}</div>`;
      main.querySelectorAll("[data-mat]").forEach(b => b.onclick = () => { filtre = b.dataset.mat; sessionStorage.setItem("rs:revMat", filtre); dessiner(); });
      main.querySelectorAll("[data-taille]").forEach(b => b.onclick = () => { taille = +b.dataset.taille; sessionStorage.setItem("rs:revTaille", taille); dessiner(); });
      const go = main.querySelector("#pgGo"), bonus = main.querySelector("#pgBonus");
      if (go) go.onclick = () => {
        const place = Math.min(neufs.length, Math.ceil(taille / 3));
        const d = dues.sort((a, b) => st[a.id][1] - st[b.id][1] || st[a.id][0] - st[b.id][0]).slice(0, taille - place);
        session(main, entrelacer(shuffle(d.concat(shuffle(neufs).slice(0, taille - d.length)))));
      };
      if (bonus) bonus.onclick = () => session(main, entrelacer(shuffle(l).sort((a, b) => (st[a.id] || [0])[0] - (st[b.id] || [0])[0]).slice(0, taille)));
    };
    dessiner();
  }
  function potager(items, st) {
    return A.MATIERES.map(m => {
      const l = items.filter(x => x.m.id === m.id); if (!l.length) return "";
      const comptes = [0, 0, 0, 0, 0, 0]; l.forEach(x => comptes[st[x.id] ? st[x.id][0] : 0]++);
      const rangee = []; for (let b = 5; b >= 0; b--) for (let k = 0; k < comptes[b]; k++) rangee.push(b);
      const pct = Math.round(l.filter(x => st[x.id] && st[x.id][0] >= 4).length / l.length * 100);
      return `<div class="card pg-parcelle" style="--c:${esc(m.couleur)}"><h3>${esc(m.icone)} ${esc(m.nom)} <span class="note">· ${pct} % en fleur ou en fruit</span></h3>
        <div class="pg-rang" aria-hidden="true">${rangee.slice(0, 80).map(b => plante(b)).join("")}${rangee.length > 80 ? `<span class="note">+${rangee.length - 80}</span>` : ""}</div>
        <p class="pg-legende">${comptes.map((n, b) => n ? `<span>${plante(b)} ${STADES[b]} : <b>${n}</b></span>` : "").join("")}</p></div>`;
    }).join("");
  }
  function session(main, file) {
    const st = srs(), auj = jourN(), res = { ok: 0, pieges: [], fragiles: [], ko: 0 }, vus = new Set(), deja = new Set(), total = file.length;
    let i = 0;
    const noter = (it, verdict) => { // verdict : 2 = su et sûr, 1 = fragile, 0 = raté
      const s = st[it.id] || [0, auj]; let b = s[0];
      if (deja.has(it.id)) { /* 2e passage dans la même séance : on ne fait pas monter la plante */ if (verdict === 0) b = 1; }
      else if (verdict === 2) b = Math.min(5, Math.max(1, b + 1));
      else if (verdict === 1) b = Math.max(1, b);
      else b = 1;
      st[it.id] = [b, auj + (verdict === 0 ? 1 : INTERVALLES[b])]; LSset("srs", st);
      if (!deja.has(it.id)) { if (verdict === 2) res.ok++; else if (verdict === 1) res.fragiles.push(it); else res.ko++; }
      if (verdict === 0 && !deja.has(it.id)) { deja.add(it.id); file.splice(Math.min(file.length, i + 4), 0, it); } // on la redonne un peu plus loin
      deja.add(it.id); vus.add(it);
    };
    const suivant = () => { i++; afficher(); };
    const afficher = () => {
      if (i >= file.length) return fin();
      const it = file[i], s = st[it.id], b = s ? s[0] : 0, pct = Math.round(i / file.length * 100);
      main.innerHTML = `${A.fil([["Accueil", "#"], ["Révision du jour", "#revision"], ["Séance", ""]])}
        <div class="pg-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${file.length}" aria-valuenow="${i + 1}" aria-label="Question ${i + 1} sur ${file.length}"><span style="width:${pct}%"></span><b>${i + 1} / ${file.length}</b></div>
        <section class="card pg-item" style="--c:${esc(it.m.couleur)}">
          <div class="pg-haut"><span class="pg-chip">${esc(it.m.icone)} ${esc(it.m.nom)} · ${esc(it.ct)}</span><span class="pg-stade">${plante(b)} ${STADES[b]}</span></div>
          <div class="pg-q"></div><div class="pg-act" aria-live="polite"></div>
        </section>
        <p class="pg-quitter"><a href="#revision">Arrêter la séance</a> <span class="note">(ce qui est fait est gardé)</span></p>`;
      const q = main.querySelector(".pg-q"), act = main.querySelector(".pg-act");
      if (it.t === "f") {
        q.innerHTML = `<p class="pg-type">🃏 Flashcard</p><div class="pg-recto">${A.md(it.x.r, true)}</div>`;
        act.innerHTML = `<p class="note">🤔 Réponds d'abord dans ta tête (ou à voix haute), puis retourne la carte.</p><button type="button" class="btn" id="pgRet">Retourner la carte</button>`;
        act.querySelector("#pgRet").onclick = () => {
          q.insertAdjacentHTML("beforeend", `<div class="pg-verso">${A.md(it.x.v, true)}</div>`);
          act.innerHTML = `<p><b>Honnêtement, tu savais ?</b></p><div class="pg-choix"><button type="button" class="btn alt" data-v="0">😕 Je ne savais pas</button><button type="button" class="btn alt" data-v="1">🤔 À moitié</button><button type="button" class="btn" data-v="2">😄 Je savais</button></div>`;
          act.querySelector("[data-v='2']").focus();
          act.querySelectorAll("[data-v]").forEach(x => x.onclick = () => { noter(it, +x.dataset.v); suivant(); });
        };
        act.querySelector("#pgRet").focus();
      } else {
        const o = shuffle(it.x.o); let choisi = null;
        q.innerHTML = `<p class="pg-type">✅ QCM</p><p class="pg-recto">${A.md(it.x.q, true)}</p><div class="opts">${o.map((x, j) => `<button type="button" class="opt" data-j="${j}">${A.md(x.t, true)}</button>`).join("")}</div>`;
        q.querySelectorAll(".opt").forEach(bt => bt.onclick = () => {
          if (q.dataset.done) return; choisi = o[bt.dataset.j]; q.querySelectorAll(".opt").forEach(x => { x.classList.toggle("pg-sel", x === bt); x.setAttribute("aria-pressed", x === bt); });
          act.innerHTML = `<p><b>Avant de voir la correction : tu es sûr·e de toi ?</b></p><div class="pg-choix"><button type="button" class="btn alt" data-c="1">💪 Sûr·e</button><button type="button" class="btn alt" data-c="0">🤏 J'hésite</button></div>`;
          act.querySelectorAll("[data-c]").forEach(x => x.onclick = () => {
            q.dataset.done = 1; const sur = x.dataset.c === "1", bon = choisi.ok;
            q.querySelectorAll(".opt").forEach(y => { y.disabled = true; const oo = o[y.dataset.j]; if (oo.ok) y.classList.add("ok"); else if (oo === choisi) y.classList.add("ko"); });
            const premier = !deja.has(it.id);
            if (!bon && sur && premier) res.pieges.push(it);
            if (!bon && A.erreur) A.erreur(it.m.id + "/" + it.cid, it.x.q);
            noter(it, bon ? (sur ? 2 : 1) : 0);
            act.innerHTML = `<p><b>${bon ? (sur ? "✅ Bravo, et tu le savais !" : "✅ Juste ! Tu hésitais : on la reverra bientôt pour la consolider.") : (sur ? "🪤 Piège ! Tu étais sûr·e, mais c'est faux. Lis bien l'explication : ce genre d'erreur se corrige très bien une fois repérée." : "❌ Raté. Pas grave : elle revient un peu plus loin.")}</b></p>${it.x.e ? `<p>${A.md(it.x.e, true)}</p>` : ""}<button type="button" class="btn" id="pgSuite">Suivant →</button>`;
            act.querySelector("#pgSuite").onclick = suivant; act.querySelector("#pgSuite").focus();
          });
          act.querySelector("[data-c]").focus();
        });
      }
      main.querySelector(".pg-prog").scrollIntoView({ block: "nearest" });
    };
    const fin = () => {
      /* les flashcards devenues « Plant » ou plus comptent comme connues (XP du profil) */
      const parChap = {}; vus.forEach(it => { const k = it.m.id + "/" + it.cid; (parChap[k] = parChap[k] || []).push(it); });
      Object.keys(parChap).forEach(k => { const cle = "cartes:" + k, conn = A.store.get(cle, []);
        parChap[k].filter(it => it.t === "f" && st[it.id] && st[it.id][0] >= 3 && !conn.includes(it.x.r)).forEach(it => conn.push(it.x.r)); A.store.set(cle, conn); });
      const bien = res.ok / Math.max(1, total);
      main.innerHTML = `${A.fil([["Accueil", "#"], ["Révision du jour", "#revision"], ["Bilan", ""]])}
        <div class="card pg-fin"><img class="pg-kame" src="${KAME("victoire")}" alt="Ti Kamé lève les bras, content"><div>
        <h1>${bien >= .8 ? "Quelle récolte ! 🍒" : bien >= .5 ? "Ton potager pousse bien ! 🌿" : "Chaque graine compte 🌱"}</h1>
        <p>Séance terminée : <b>${res.ok}</b> réussie${res.ok > 1 ? "s" : ""} du premier coup sur <b>${total}</b>.</p>
        ${res.pieges.length ? `<div class="pg-pieges"><h2>🪤 Tes pièges (faux alors que tu étais sûr·e)</h2><p class="note">Ce sont les erreurs les plus utiles à corriger. Relis-les une fois ce soir.</p><ul>${res.pieges.map(it => `<li>${A.md(it.x.q, true)}<br><span class="note">Réponse : ${A.md((it.x.o.find(o => o.ok) || {}).t || "", true)}</span></li>`).join("")}</ul></div>` : ""}
        ${res.fragiles.length ? `<p>🤏 <b>${res.fragiles.length}</b> réponse${res.fragiles.length > 1 ? "s" : ""} fragile${res.fragiles.length > 1 ? "s" : ""} (juste mais en hésitant) : elles reviennent vite pour se consolider.</p>` : ""}
        <p class="note">Le meilleur moment pour la prochaine séance : <b>demain</b>. Dormir entre deux révisions aide ton cerveau à ranger ce que tu as appris.</p>
        <p><a class="btn" href="#revision">🧺 Voir mon potager</a> <a class="btn alt" href="#">Accueil</a></p></div></div>`;
      main.focus({ preventScroll: true }); scrollTo(0, 0); fete(main.querySelector(".pg-fin"), bien);
    };
    afficher();
  }

  /* =================================================================
     4. 🏡 LA CABANE DES MÉTHODES + « Mon profil d'apprenti »
     ================================================================= */
  const METHODES = [
    ["🧠", "Se tester plutôt que relire", "Relire donne l'impression de savoir. Chercher la réponse dans sa tête, c'est ça qui fait retenir (effet test).", [["#revision", "🌱 Révision du jour"], ["", "✅ QCM et 🃏 flashcards de chaque chapitre"]], "Ferme ton cahier et écris tout ce dont tu te souviens du dernier cours. Puis vérifie."],
    ["📅", "Espacer les révisions", "Trois fois 15 minutes sur une semaine valent mieux qu'une heure la veille. On revoit juste avant d'oublier.", [["#revision", "🌱 Révision du jour (elle calcule les dates pour toi)"]], "Fais une séance de 5 minutes aujourd'hui, et une demain."],
    ["🔀", "Mélanger les chapitres", "Faire 10 exercices du même type, c'est facile mais trompeur. En mélangeant, tu apprends à choisir la bonne méthode, comme le jour du bac.", [["#revision", "🌈 « Tout mélanger » dans la Révision du jour"], ["#maths", "🎓 Sujets de bac (maths)"]], "Cette semaine, fais un QCM de deux chapitres différents à la suite."],
    ["🗣️", "Expliquer avec ses mots", "Si tu sais l'expliquer simplement à un petit frère ou une petite sœur, tu as compris. Sinon, tu sais où ça bloque.", [["", "🪜 Cours pas à pas (pause rappel)"], ["#maths", "🧑‍🏫 Mode Feynman des Sujets de bac"]], "Explique la dernière notion à voix haute, en 1 minute, sans notes."],
    ["❓", "Se demander « pourquoi ? »", "Relier une notion à ce que tu sais déjà (« pourquoi c'est vrai ? », « à quoi ça sert ? ») la rend solide.", [["", "🗺️ Le plan d'abord, dans chaque cours"]], "Pour chaque définition du cours, trouve un « parce que »."],
    ["🔍", "Partir d'exemples résolus", "Quand on débute, étudier un exemple corrigé étape par étape, puis refaire un exercice semblable seul, c'est plus efficace que de chercher dans le vide.", [["", "✏️ Exercices corrigés"], ["#maths", "🪜 Corrigé méthode et 🎬 animations (maths)"]], "Lis un exercice corrigé, cache-le, et refais-le sans regarder."],
    ["🖼️", "Associer image et mots", "Un schéma + une phrase, c'est deux chemins vers le même souvenir. Dessine même si tu « ne sais pas dessiner ».", [["", "🌼 Cartes mentales (menu 🎮 Jouer d'un chapitre)"]], "Transforme une partie du cours en schéma avec 5 mots maximum."],
    ["🪤", "Aimer ses erreurs", "Une erreur repérée et corrigée s'oublie moins qu'une bonne réponse au hasard. Surtout celles faites en étant sûr·e de soi.", [["#profil", "🙂 Mon profil : mes erreurs fréquentes"], ["#revision", "🪤 Les pièges de la Révision du jour"]], "Relis tes 3 erreurs les plus fréquentes et réexplique la bonne réponse."],
    ["😴", "Dormir, bouger, faire des pauses", "C'est pendant le sommeil que le cerveau range ce qu'on a appris. Une nuit blanche avant un contrôle fait perdre des points.", [["sac", "⏳ Minuteur et 🫧 respiration dans 🎒 Mes aides"]], "Ce soir, pas d'écran 30 minutes avant de dormir."]
  ];
  const QUIZ = [
    ["frein", "Ce qui me freine le plus quand j'apprends :", [["lecture", "📖 Lire longtemps me fatigue, je perds la ligne"], ["concentration", "🐝 J'ai du mal à rester concentré·e"], ["memoire", "🫥 J'apprends, mais j'oublie vite"], ["comprendre", "🧩 Je ne comprends pas toujours, je ne sais pas par où commencer"], ["stress", "😰 Je stresse pendant les contrôles"], ["motivation", "🛋️ J'ai du mal à m'y mettre"]]],
    ["temps", "Le temps que je peux donner par jour :", [["10", "⏱️ 10 minutes"], ["20", "⏱️ 20 minutes"], ["45", "⏱️ 45 minutes ou plus"]]],
    ["but", "Mon objectif :", [["rattraper", "🧗 Rattraper mon retard"], ["consolider", "🧱 Consolider, avoir une bonne moyenne"], ["excellence", "🚀 Viser 16 et plus"]]],
    ["blocage", "Quand je bloque sur un exercice :", [["corrige", "👀 Je regarde vite la correction"], ["abandon", "🏳️ J'abandonne"], ["cherche", "🔎 Je cherche longtemps tout seul"]]]
  ];
  const CONSEILS = {
    lecture: ["Active la <b>lecture aérée</b> et la <b>règle de lecture</b>, et fais-toi lire le cours avec 🔊 <b>Écouter</b> en suivant des yeux.", { aere: true, regle: true }],
    concentration: ["Active le <b>mode calme</b>, lance le <b>minuteur 15 min</b>, et suis le cours en <b>🪜 Pas à pas</b> : une partie à la fois.", { calme: true }],
    memoire: ["Ton meilleur ami : la <b>🌱 Révision du jour</b>, un peu chaque jour. Ne relis pas : <b>teste-toi</b>.", {}],
    comprendre: ["Commence par <b>🗺️ le plan</b>, puis <b>🪜 Pas à pas</b>. En maths, utilise le <b>🪜 Corrigé méthode</b> et les <b>🎬 animations</b>. Et explique à voix haute.", {}],
    stress: ["Se tester souvent rend les contrôles familiers : fais des <b>QCM</b> comme des petits contrôles blancs. Avant l'épreuve : <b>🫧 respire 1 minute</b>.", {}],
    motivation: ["Commence petit : <b>5 minutes</b> de Révision du jour, tous les jours. Regarde ton <b>potager</b> pousser et ta <b>série 🔥</b> grimper.", {}]
  };
  const CONSEILS_BUT = { rattraper: "Ordre conseillé : 📖 Cours pas à pas → ✏️ exercices corrigés → ✅ QCM. Un chapitre à la fois.", consolider: "Chaque jour : 🌱 Révision du jour. Chaque semaine : un QCM complet et deux exercices.", excellence: "Entraîne-toi sur les 🎓 Sujets de bac en mode Feynman, et chasse tes 🪤 pièges : c'est là que se gagnent les derniers points." };
  const CONSEILS_BLOC = { corrige: "Règle des <b>5 minutes</b> : cherche 5 min, puis lis un seul indice, puis la correction… et <b>refais l'exercice le lendemain sans regarder</b>.", abandon: "Lis d'abord un <b>exercice corrigé</b> semblable, puis refais-le seul : un exemple résolu, c'est un tremplin.", cherche: "Chercher, c'est très bien ! Fixe-toi une limite (15 min), puis regarde la correction pour ne pas perdre de temps." };

  function pageMethodes(main) {
    document.title = "La cabane des méthodes";
    const pr = LS("apprenti", {});
    main.innerHTML = `${A.fil([["Accueil", "#"], ["La cabane des méthodes", ""]])}
      <h1 class="tmat" style="--c:#8a5a34">🏡 La cabane des méthodes</h1><div class="rule"></div>
      <div class="pg-dialogue"><img class="pg-kame" src="${KAME("salut")}" alt="Ti Kamé fait coucou"><div class="cosy-bulle pg-bulle-txt"><span class="cosy-nom">Ti Kamé</span>
        <p>Bienvenue dans ma cabane ! Moi aussi, je change de couleur selon le terrain : chacun apprend à sa façon.</p>
        <p>Mais attention à une idée reçue : être « visuel » ou « auditif » ne change pas la bonne méthode. Les chercheurs ont montré que <b>certaines méthodes marchent pour tout le monde</b>. Ce qui change, ce sont tes <b>besoins</b> : je t'aide à régler le site pour toi.</p></div></div>
      <section class="card pg-quiz" aria-labelledby="pgQz"><h2 id="pgQz">🧭 Mon profil d'apprenti</h2><p class="note">4 questions, 1 minute. Tes réponses restent sur cet appareil.</p>
        <form id="pgForm">${QUIZ.map(([k, q, ops]) => `<fieldset><legend>${q}</legend><div class="pg-choix">${ops.map(([v, t]) => `<label class="pg-puce"><input type="radio" name="${k}" value="${v}"${pr[k] === v ? " checked" : ""}> <span>${t}</span></label>`).join("")}</div></fieldset>`).join("")}
        <button class="btn" type="submit">✨ Voir mon plan</button></form><div id="pgPlan" aria-live="polite"></div></section>
      <h2>🧰 Les méthodes qui marchent</h2>
      <p class="mut">Elles viennent de la recherche en sciences de l'éducation et en psychologie cognitive (par exemple les travaux de Dunlosky, Roediger, Bjork). Clique sur une carte pour la retourner.</p>
      <div class="pg-methodes">${METHODES.map(([ic, nom, pq, ou, defi], i) => `<div class="pg-meth"><button type="button" class="pg-meth-face" aria-expanded="false" aria-controls="pgM${i}"><span class="pg-meth-ic" aria-hidden="true">${ic}</span><b>${nom}</b><span class="note">${pq}</span></button>
        <div class="pg-meth-dos" id="pgM${i}" hidden><p><b>Sur le site :</b></p><ul>${ou.map(([h, t]) => `<li>${h === "sac" ? `<a href="#" data-sac>${t}</a>` : h ? `<a href="${h}">${t}</a>` : t}</li>`).join("")}</ul><p class="pg-defi">🎯 <b>Petit défi :</b> ${defi}</p></div></div>`).join("")}</div>
      <section class="card pg-semaine"><h2>🗓️ Un contrôle arrive ? Le plan anti-stress</h2>
        <ol><li><b>J-7</b> : 📖 relis le plan du cours et fais le QCM une première fois. Note tes erreurs.</li>
        <li><b>J-5</b> : ✏️ refais les exercices corrigés <i>sans regarder</i> la correction, puis compare.</li>
        <li><b>J-3</b> : 🌱 Révision du jour sur la matière + 🃏 flashcards.</li>
        <li><b>J-2</b> : 🗣️ explique le chapitre à voix haute (à quelqu'un, ou à ton chat).</li>
        <li><b>J-1</b> : 🪤 revois seulement tes pièges, puis <b>dors bien</b>. Pas de nuit blanche !</li>
        <li><b>Jour J</b> : 🫧 respire 1 minute avant de commencer. Tu es prêt·e.</li></ol></section>`;
    const form = main.querySelector("#pgForm");
    form.onsubmit = e => { e.preventDefault(); const r = {}; QUIZ.forEach(([k]) => { const x = form.querySelector(`input[name=${k}]:checked`); if (x) r[k] = x.value; }); LSset("apprenti", r); plan(main.querySelector("#pgPlan"), r); };
    if (pr.frein) plan(main.querySelector("#pgPlan"), pr);
    main.querySelectorAll(".pg-meth-face").forEach(b => b.onclick = () => { const o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); b.parentNode.classList.toggle("ouverte", o); b.nextElementSibling.hidden = !o; });
    main.querySelectorAll("[data-sac]").forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); const s = document.querySelector("#pgSac .pg-sac-btn"); s && s.click(); });
  }
  function plan(zone, r) {
    if (!r.frein) { zone.innerHTML = `<p class="note">Réponds au moins à la première question 🙂</p>`; return; }
    const [txt, regl] = CONSEILS[r.frein];
    zone.innerHTML = `<div class="pg-plan-res"><h3>🌟 Ton plan</h3><ul>
      <li>${txt}</li>
      ${r.temps ? `<li>Avec <b>${r.temps} minutes</b> par jour : ${r.temps === "10" ? "une séance de 🌱 Révision du jour (5 min) + une partie de cours en 🪜 Pas à pas." : r.temps === "20" ? "🌱 Révision du jour (10 min) + un QCM ou deux exercices." : "🌱 Révision du jour (20 min) + un chapitre en profondeur ou un 🎓 Sujet de bac."}</li>` : ""}
      ${r.but ? `<li>${CONSEILS_BUT[r.but]}</li>` : ""}
      ${r.blocage ? `<li>${CONSEILS_BLOC[r.blocage]}</li>` : ""}
      <li>Et pour tout le monde : <b>se tester</b>, <b>espacer</b>, <b>mélanger</b>, <b>dormir</b>.</li></ul>
      <p>${Object.keys(regl).length ? `<button type="button" class="btn" id="pgAppl">✨ Activer mes aides</button> ` : ""}${r.frein === "concentration" ? `<button type="button" class="btn alt" id="pgMin">⏳ Lancer 15 min</button> ` : ""}${r.frein === "stress" ? `<button type="button" class="btn alt" id="pgResp">🫧 Respirer 1 minute</button> ` : ""}<a class="btn alt" href="#revision">🌱 Révision du jour</a></p></div>`;
    const ap = zone.querySelector("#pgAppl"); if (ap) ap.onclick = () => { reglerAides(regl); ap.textContent = "✅ Aides activées (modifiables dans 🎒 Mes aides)"; ap.disabled = true; };
    const mi = zone.querySelector("#pgMin"); if (mi) mi.onclick = () => lancerMinuteur(15);
    const rs = zone.querySelector("#pgResp"); if (rs) rs.onclick = respirer;
  }

  /* ---------- tuiles sur l'accueil ---------- */
  async function accueil(main) {
    const box = main.querySelector(".matieres"); if (!box || main.querySelector(".pg-accueil")) return;
    let dues = 0; try { const st = srs(), auj = jourN(); dues = Object.values(st).filter(s => s[1] <= auj).length; } catch (e) {}
    box.insertAdjacentHTML("afterend", `<div class="pg-accueil">
      <a class="card pg-tuile" href="#revision"><span class="pg-tuile-ic" aria-hidden="true">${plante(4)}</span><span><b>🌱 Révision du jour</b><span class="note">${dues ? `${dues} carte${dues > 1 ? "s" : ""} à arroser aujourd'hui` : "5 à 20 minutes, toutes matières mélangées"}</span></span></a>
      <a class="card pg-tuile" href="#methodes"><img src="${KAME("salut")}" alt="" class="pg-tuile-ic"><span><b>🏡 La cabane des méthodes</b><span class="note">Comment bien apprendre + ton profil d'apprenti</span></span></a></div>`);
  }


  /* =================================================================
     5. 🎉 FÊTE DE FIN (fin d'un QCM, d'un texte à trous, d'une étude, des exercices…)
     r = réussite entre 0 et 1. Pluie de feuilles/fleurs/fruits selon le score,
     tampon en bois dans la carte, Ti Kamé qui vient féliciter. Rien si mode calme
     (sauf le tampon et Ti Kamé, sans mouvement). Son seulement si activé dans Mes aides.
     ================================================================= */
  const MSG = [
    [.9, "Récolte parfaite ! 🍒", ["Tu es une vraie star du potager !", "Parfait ! Même Ti Tangue est jaloux.", "Incroyable, tout est mûr !"]],
    [.7, "Superbe ! 🌸", ["Ça fleurit de partout !", "Très beau travail, continue comme ça.", "Encore un petit effort et c'est la récolte !"]],
    [.5, "Bien joué ! 🌿", ["Ça pousse ! Revois tes erreurs et tu vas fleurir.", "La moitié est déjà verte, bravo !", "Tu es sur le bon chemin."]],
    [0, "Chaque graine compte 🌱", ["Les erreurs sont de l'engrais : relis la correction et réessaie demain.", "Pas grave ! C'est en se trompant qu'on apprend le mieux.", "Courage, on arrose et ça va pousser."]]
  ];
  function pluie(r) {
    const n = r >= .9 ? 46 : r >= .7 ? 34 : r >= .5 ? 22 : 10;
    const types = r >= .9 ? ["f", "fl", "fr", "et"] : r >= .7 ? ["f", "fl", "et"] : r >= .5 ? ["f", "fl"] : ["g"];
    const z = document.createElement("div"); z.className = "pg-pluie"; z.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) {
      const t = types[i % types.length], e = document.createElement("span");
      e.className = "pg-conf pg-c-" + t;
      e.style.left = Math.random() * 100 + "vw"; e.style.animationDelay = (Math.random() * .9).toFixed(2) + "s";
      e.style.setProperty("--d", (2.2 + Math.random() * 1.6).toFixed(2) + "s"); e.style.setProperty("--x", (Math.random() * 120 - 60).toFixed(0) + "px"); e.style.setProperty("--r", (Math.random() * 720 - 360).toFixed(0) + "deg");
      e.style.setProperty("--h", ["#8cc977", "#79b866", "#f6b9c9", "#ffd770", "#e0453a", "#8fd0dd"][Math.floor(Math.random() * 6)]);
      z.appendChild(e);
    }
    document.body.appendChild(z); setTimeout(() => z.remove(), 4800);
  }
  function son(r) {
    if (!aides().son) return;
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const notes = r >= .7 ? [523, 659, 784, 1047] : r >= .5 ? [523, 659, 784] : [392, 523];
    notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(audio.destination);
      const t = audio.currentTime + i * .13; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.start(t); o.stop(t + .55); });
  }
  function fete(carte, r, titre) {
    r = Math.max(0, Math.min(1, +r || 0));
    const [, t, phrases] = MSG.find(x => r >= x[0]), phrase = phrases[Math.floor(Math.random() * phrases.length)];
    if (carte) {
      carte.querySelectorAll(".pg-tampon").forEach(x => x.remove());
      carte.classList.add("pg-fete-carte");
      carte.insertAdjacentHTML("afterbegin", `<div class="pg-tampon pg-tampon-${r >= .7 ? "or" : r >= .5 ? "vert" : "bois"}" aria-hidden="true"><span>${r >= .9 ? "🍒" : r >= .7 ? "🌸" : r >= .5 ? "🌿" : "🌱"}</span><b>${r >= .9 ? "Parfait" : r >= .7 ? "Superbe" : r >= .5 ? "Bien" : "Courage"}</b></div>`);
    }
    if (!calme()) pluie(r);
    son(r);
    let k = document.getElementById("pgBravo");
    if (k) k.remove();
    document.querySelectorAll(".pg-bravo-ici").forEach(x => x.remove());
    const html = `<div class="pg-bravo-bulle"><b>${esc(titre || t)}</b><span>${esc(phrase)}</span></div><img src="${KAME(r >= .5 ? "victoire" : "salut")}" alt="Ti Kamé">`;
    clearTimeout(fete.t);
    /* dans une carte : Ti Kamé s'installe DANS la carte (rien ne recouvre le texte) */
    if (carte) { k = document.createElement("div"); k.className = "pg-bravo-ici"; k.dataset.t = Date.now(); k.setAttribute("role", "status"); k.innerHTML = html; carte.appendChild(k); return; }
    /* sinon : bulle flottante, seulement le temps de la lire */
    k = document.createElement("div"); k.id = "pgBravo"; k.setAttribute("role", "status"); k.innerHTML = html;
    k.onclick = () => k.remove();
    document.body.appendChild(k); fete.t = setTimeout(() => { k.classList.add("pg-part"); setTimeout(() => k.remove(), 600); }, 5200);
  }


  /* =================================================================
     6. 🏝️ COURS GAMIFIÉ (« Tout le cours ») : balade, notions à ramasser,
     cadeaux-questions, coffre et timbre du chapitre. rs:gami:<m>/<c>, rs:coquillages.
     ================================================================= */
  const TROUVAILLES = ["un coquillage nacré 🐚", "une feuille dorée 🍂", "une graine de letchi 🌰", "un caillou qui brille 💎", "une plume de papangue 🪶", "une étoile de mer ⭐", "une fleur de vanille 🌼", "un petit champignon 🍄", "une pomme cannelle 🍏", "un ticket de bus de Saint-Denis 🎫"];
  const CADEAU_SVG = `<svg viewBox="0 0 64 80" aria-hidden="true"><path d="M32 40C20 34 18 10 32 6c14 4 12 28 0 34z" fill="#f6b9c9" stroke="#d9849a" stroke-width="2"/><ellipse cx="27" cy="16" rx="3" ry="6" fill="#fff" opacity=".6"/><path d="M32 40q-3 8 0 16" fill="none" stroke="#8a5a34" stroke-width="1.5"/><rect x="16" y="54" width="32" height="22" rx="4" fill="#8cc977" stroke="#4f8a3b" stroke-width="2"/><rect x="13" y="50" width="38" height="8" rx="3" fill="#a3d68f" stroke="#4f8a3b" stroke-width="2"/><rect x="29" y="50" width="6" height="26" fill="#ffd770" stroke="#d6a93a" stroke-width="1.2"/><path d="M32 50c-6-8-14-6-10 0zM32 50c6-8 14-6 10 0z" fill="#ffd770" stroke="#d6a93a" stroke-width="1.5"/></svg>`;
  const COFFRE = ouvert => `<svg viewBox="0 0 120 100" aria-hidden="true">${ouvert ? `<path d="M20 44L28 14h64l8 30z" fill="#a56a3c" stroke="#5a3a20" stroke-width="3"/><circle cx="46" cy="40" r="7" fill="#ffd770"/><circle cx="62" cy="36" r="8" fill="#ffe9a8"/><circle cx="76" cy="41" r="6" fill="#ffd770"/><path d="M40 30l4-9 4 9" fill="#f6b9c9"/>` : `<path d="M20 44q0-26 40-26t40 26z" fill="#a56a3c" stroke="#5a3a20" stroke-width="3"/>`}<rect x="18" y="44" width="84" height="46" rx="6" fill="#8a5a34" stroke="#5a3a20" stroke-width="3"/><rect x="18" y="56" width="84" height="6" fill="#ffd770"/><rect x="52" y="50" width="16" height="18" rx="3" fill="#ffd770" stroke="#c99a2e" stroke-width="2"/><circle cx="60" cy="58" r="2.5" fill="#5a3a20"/></svg>`;
  const nbTimbres = () => { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("rs:gami:") && (JSON.parse(localStorage.getItem(k)) || {}).t) n++; } } catch (e) {} return n; };
  function coquillages(n) { const t = LS("coquillages", 0) + (n || 0); if (n) LSset("coquillages", t); return t; }
  function petitPlus(el, txt) {
    if (calme()) return; const r = el.getBoundingClientRect(), b = document.createElement("span");
    b.className = "pg-plus"; b.textContent = txt; b.style.left = (r.left + r.width / 2) + "px"; b.style.top = (r.top) + "px"; document.body.appendChild(b); setTimeout(() => b.remove(), 1100);
  }
  function gamifier(art, cours, bacs, m, c) {
    if (cours.length < 1) return null;
    const cle = `gami:${m.id}/${c.id}`, st = Object.assign({ n: [], g: [], s: [], t: false }, LS(cle, {})), save = () => LSset(cle, st);
    art.classList.add("pg-gami");
    const bacNodes = new Set(bacs.flatMap(x => x.nodes)), haut = n => { while (n && n.parentNode !== art) n = n.parentNode; return n; };
    /* 1. notions en gras = trésors à ramasser */
    const cles = [];
    art.querySelectorAll("strong").forEach(b => {
      const t = b.textContent.trim(), k = t.toLowerCase();
      if (!t || t.length > 60 || b.closest("a") || bacNodes.has(haut(b)) || cles.includes(k) || cles.length >= 24) return;
      cles.push(k); b.classList.add("pg-tresor"); b.dataset.k = k; b.tabIndex = 0; b.setAttribute("role", "button");
      const maj = () => { const pris = st.n.includes(k); b.classList.toggle("pris", pris); b.setAttribute("aria-label", (pris ? "Notion ramassée : " : "Ramasser la notion : ") + t); };
      maj();
      const prendre = () => { if (st.n.includes(k)) return; st.n.push(k); save(); coquillages(1); maj(); petitPlus(b, "🐚 +1"); barre(); };
      b.onclick = prendre; b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); prendre(); } };
    });
    /* 2. un cadeau-question à la fin de chaque partie */
    const qs = c.qcm || [], cadeaux = [], pris = new Set();
    const mots = t => new Set((t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]{5,}/g) || []));
    /* pour chaque partie : les questions du QCM classées par mots en commun avec la partie */
    const ordre = cours.map(x => { const w = mots(x.nodes.map(n => n.textContent).join(" "));
      return qs.map((q, j) => [j, [...mots(q.q + " " + q.o.filter(o => o.ok).map(o => o.t).join(" "))].filter(v => w.has(v)).length]).sort((a, b) => b[1] - a[1]).map(x => x[0]); });
    if (qs.length) cours.forEach((x, i) => {
      const fin = x.nodes[x.nodes.length - 1], d = document.createElement("div"); d.className = "pg-cadeau pg-ne-pas-lire"; fin.after(d); cadeaux.push(d);
      const liste = ordre[i].filter(j => !pris.has(j)).concat(ordre[i]); if (liste.length) pris.add(liste[0]); let essai = 0;
      const dessiner = () => {
        if (st.g.includes(i)) { d.innerHTML = `<div class="pg-cadeau-ouvert"><span aria-hidden="true">🎁</span> Cadeau de la partie ${i + 1} ouvert : tu as trouvé <b>${TROUVAILLES[(i + c.id.length) % TROUVAILLES.length]}</b></div>`; return; }
        d.innerHTML = `<button type="button" class="pg-cadeau-btn">${CADEAU_SVG}<span><b>Un cadeau s'est posé ici !</b><span class="note">Réponds à une petite question pour l'ouvrir.</span></span></button>`;
        d.querySelector("button").onclick = question;
      };
      const question = () => {
        const q = qs[liste[essai % liste.length]], o = shuffle(q.o);
        d.innerHTML = `<div class="pg-cadeau-q"><p class="pg-type">🎁 Question cadeau</p><p><b>${A.md(q.q, true)}</b></p><div class="opts">${o.map((x, j) => `<button type="button" class="opt" data-j="${j}">${A.md(x.t, true)}</button>`).join("")}</div><div class="pg-act" aria-live="polite"></div></div>`;
        d.querySelectorAll(".opt").forEach(bt => bt.onclick = () => {
          const ch = o[bt.dataset.j]; d.querySelectorAll(".opt").forEach(y => { y.disabled = true; if (o[y.dataset.j].ok) y.classList.add("ok"); else if (y === bt) y.classList.add("ko"); });
          const act = d.querySelector(".pg-act");
          if (ch.ok) { st.g.push(i); save(); coquillages(3); petitPlus(bt, "🐚 +3"); act.innerHTML = `<p><b>✅ Bravo ! Le cadeau s'ouvre…</b></p>`; barre(); setTimeout(dessiner, calme() ? 300 : 1100); }
          else { essai++; if (A.erreur) A.erreur(m.id + "/" + c.id, q.q); act.innerHTML = `<p><b>❌ Pas cette fois.</b> ${q.e ? A.md(q.e, true) : ""}</p><button type="button" class="btn alt sm">🔄 Une autre question</button>`; act.querySelector("button").onclick = question; }
        });
      };
      dessiner();
    });
    /* 3. barre de balade (collante) + coffre */
    const bal = document.createElement("div"); bal.className = "pg-balade card" + (cours.length > 8 ? " beaucoup" : ""); art.parentNode.insertBefore(bal, art);
    const cof = document.createElement("section"); cof.className = "card pg-coffre"; art.after(cof);
    function barre() {
      const ok = st.s.length >= cours.length && st.n.length >= cles.length && st.g.length >= cadeaux.length, gagne = ok && !st.t;
      if (gagne) { st.t = true; save(); coquillages(10); }
      const i0 = Math.min(cours.length - 1, Math.max(-1, ...st.s));
      bal.innerHTML = `<div class="pg-chemin" role="img" aria-label="Balade du cours : ${st.s.length} partie${st.s.length > 1 ? "s" : ""} lue${st.s.length > 1 ? "s" : ""} sur ${cours.length}">${cours.map((x, i) => `<span class="pg-etap${st.s.includes(i) ? " lu" : ""}" title="${esc(x.titre)}">${i === i0 ? `<img src="${KAME("salut")}" alt="">` : i + 1}</span>`).join('<span class="pg-pas"></span>')}<span class="pg-pas"></span><span class="pg-etap coffre${ok ? " lu" : ""}" title="Le coffre">${ok ? "🔓" : "🔒"}</span></div>
        <div class="pg-mini" role="img" aria-label="${st.s.length} parties lues sur ${cours.length}"><span style="width:${Math.round(st.s.length / cours.length * 100)}%"></span><b>📖 ${st.s.length}/${cours.length}${ok ? " 🔓" : ""}</b></div>
        <div class="pg-compteurs"><span title="Notions ramassées">🌟 ${st.n.length}/${cles.length}</span>${cadeaux.length ? `<span title="Cadeaux ouverts">🎁 ${st.g.length}/${cadeaux.length}</span>` : ""}<span title="Mes coquillages">🐚 ${coquillages()}</span></div>`;
      cof.innerHTML = `<div class="pg-coffre-img">${COFFRE(ok)}</div><div><h2>${ok ? "Coffre ouvert ! 🎉" : "Le coffre du chapitre"}</h2>
        ${ok ? `<div class="pg-timbre" style="--c:${esc(m.couleur)}"><span>${esc(m.icone)}</span><b>${esc(c.titre)}</b><small>Timbre gagné</small></div><p>Tu as ${nbTimbres()} timbre${nbTimbres() > 1 ? "s" : ""} dans ton carnet. Maintenant, teste-toi : <a href="#${esc(m.id)}/${esc(c.id)}/qcm">✅ QCM</a> ou <a href="#revision">🌱 Révision du jour</a>.</p>`
          : `<p>Pour l'ouvrir et gagner le <b>timbre</b> de ce chapitre :</p><ul class="pg-coche"><li class="${st.s.length >= cours.length ? "ok" : ""}">📖 Lire toutes les parties (${st.s.length}/${cours.length})</li><li class="${st.n.length >= cles.length ? "ok" : ""}">🌟 Ramasser les notions en gras : touche-les (${st.n.length}/${cles.length})</li>${cadeaux.length ? `<li class="${st.g.length >= cadeaux.length ? "ok" : ""}">🎁 Ouvrir les cadeaux (${st.g.length}/${cadeaux.length})</li>` : ""}</ul>`}</div>`;
      if (gagne) fete(cof, 1, "Coffre ouvert ! Timbre gagné 🏅");
    }
    /* 4. parties lues : quand la fin de la partie passe à l'écran */
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const i = +e.target.dataset.pgPartie; if (!st.s.includes(i)) { st.s.push(i); save(); barre(); } io.unobserve(e.target); }), { rootMargin: "0px 0px -30% 0px" });
      cours.forEach((x, i) => { const f = x.nodes[x.nodes.length - 1]; f.dataset.pgPartie = i; if (!st.s.includes(i)) io.observe(f); });
    } else { cours.forEach((x, i) => { if (!st.s.includes(i)) st.s.push(i); }); save(); }
    barre();
    return [bal, cof];
  }

  window.Pedago = {
    init(outils) { A = outils; sac(); if (voixKame()) setTimeout(kameListe, 1500); },
    _phrases: el => decoupe(texteLisible(el)).map(t => [hache(t), t]),
    page(main, nom) { voix.stop(); return nom === "revision" ? pageRevision(main) : pageMethodes(main); },
    cours: coursOutils, exos, accueil, fete, voix: () => voix.choisir(), quitter() { if (exoMinut) { clearInterval(exoMinut.id); exoMinut = null; } voix.stop(); document.querySelectorAll(".pg-pod audio").forEach(x => x.pause()); }
  };
  appliquer();
  /* modules de nature-justice/ : toutes les notes passent par saveResult() */
  if (typeof window.saveResult === "function") {
    const sr = window.saveResult;
    window.saveResult = async function (kind, score, max) { const r = await sr.apply(this, arguments); try { fete(null, score / (max || 20)); } catch (e) {} return r; };
    sac();
  }
})();
