/* =====================================================================
   🧪 Labo ECE : l'élève s'entraîne à l'épreuve pratique de physique-chimie.
   Déroulé d'un sujet (adresse #labo/<id>) :
     0. le prof animal donne le sujet  →  le chrono de 60 minutes démarre (comme le jour de l'épreuve)
     1. Préparer son matériel (le prendre dans « Matériel disponible »)
     2. Réaliser la manipulation : remettre le protocole dans l'ordre,
        puis la manip simulée (mesures avec un peu de « bruit », comme en vrai)
        → « Appeler le prof » : feu vert si les résultats sont plausibles
     3. Répondre aux questions (calculées avec SES mesures)
   Pr Minou (le chat) donne des coups de main dans la fenêtre de discussion.
   Les sujets sont dans labo/sujets.js. Tout reste sur l'appareil (préfixe rs:).
   ===================================================================== */
window.Labo = (function () {
  "use strict";
  const LSget = (k, d) => { try { const v = localStorage.getItem("rs:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const LSset = (k, v) => { try { localStorage.setItem("rs:" + k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sans = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const NB_QUESTIONS = 12;   // nombre de questions à l'étape 3
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* nombre écrit à la française : 0,145 ; 5,0 × 10⁻³ ; 5e-3 ; « 340 m/s » */
  function lireNombre(s) {
    let t = String(s || "").trim().replace(/\s+/g, "").replace(/[−–—]/g, "-").replace(/,/g, ".");
    const sup = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
    t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^" + [...m].map(c => sup[c]).join(""));
    t = t.replace(/[x×*·]10\^?\(?(-?\d+)\)?/i, "e$1").replace(/^10\^\(?(-?\d+)\)?/, "1e$1");
    const m = t.match(/^-?\d*\.?\d+(?:e-?\d+)?/i);
    return m ? parseFloat(m[0]) : NaN;
  }
  const fr = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",").replace("-", "−");
  const alea = (a, b, pas) => { const x = a + Math.random() * (b - a); return pas ? Math.round(x / pas) * pas : x; };
  const bruit = a => (Math.random() * 2 - 1) * a;

  /* ---------- petites icônes de verrerie (dessins originaux) ---------- */
  const G = p => `<svg viewBox="0 0 24 24" class="lb-ico" aria-hidden="true">${p}</svg>`;
  const ICO = {
    pipette: G(`<path d="M12 1.5v6.5M12 16v6.5" class="t"/><ellipse cx="12" cy="12" rx="3.2" ry="4.2" class="v"/><path d="M10 5h4" class="t"/>`),
    fiole: G(`<path d="M10.5 2h3M11 2.5v8.2a6.4 6.4 0 1 0 2 0V2.5" class="v"/><path d="M10.4 6h3.2" class="t"/><path d="M6.4 16.5a5.6 5.6 0 0 0 11.2 0z" class="l"/>`),
    burette: G(`<path d="M11 1.5h2v17l-1 3-1-3z" class="v"/><path d="M8.5 15.5h7" class="t"/><path d="M11 9h2v9.4h-2z" class="l"/>`),
    becher: G(`<path d="M5 4h14l-1.2 16.5a1.5 1.5 0 0 1-1.5 1.5H7.7a1.5 1.5 0 0 1-1.5-1.5z" class="v"/><path d="M6 13h12l-.6 8H6.6z" class="l"/><path d="M4 4h2" class="t"/>`),
    erlen: G(`<path d="M9.5 2h5M10 2.5v6L4 20.5A1.2 1.2 0 0 0 5 22h14a1.2 1.2 0 0 0 1-1.5L14 8.5v-6" class="v"/><path d="M6.6 16h10.8l2.2 4.5H4.4z" class="l"/>`),
    eprouvette: G(`<path d="M9 2h6M9.8 2.5V19h4.4V2.5" class="v"/><path d="M7 21.5h10" class="t"/><path d="M9.8 11h4.4v8H9.8z" class="l"/><path d="M14.2 7h-2M14.2 10h-2M14.2 13h-2" class="t"/>`),
    tubes: G(`<path d="M6 3v14a2 2 0 0 0 4 0V3M14 3v14a2 2 0 0 0 4 0V3" class="v"/><path d="M6 11h4v6a2 2 0 0 1-4 0zM14 13h4v4a2 2 0 0 1-4 0z" class="l"/><path d="M3 9h18" class="t"/>`),
    ballon: G(`<path d="M10.5 2h3M11 2.5v6.2a7 7 0 1 0 2 0V2.5" class="v"/><path d="M5.2 15.5a6.8 6.8 0 0 0 13.6 0z" class="l"/>`),
    entonnoir: G(`<path d="M3.5 4h17L13 13v9h-2v-9z" class="v"/>`),
    ampoule: G(`<path d="M11 1.5h2v2.5c4 2 6 6 1 13v2.5h-4V17c-5-7-3-11 1-13z" class="v"/><path d="M7.4 10.5h9.2c-.5 2-1.6 4-3.6 6.5h-2c-2-2.5-3.1-4.5-3.6-6.5z" class="l"/><path d="M12 19.5v3" class="t"/>`),
    cristal: G(`<path d="M3 9h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" class="v"/><path d="M3 14h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" class="l"/>`)
  };

  /* ---------- le matériel disponible (classé comme dans une salle de TP) ---------- */
  const CATS = [
    ["prec", "Verrerie de précision", ICO.pipette, [["pipette_jaugee", "Pipette jaugée (1 ou 2 traits)", ICO.pipette], ["pipette_graduee", "Pipette graduée", ICO.pipette], ["fiole_jaugee", "Fiole jaugée + bouchon", ICO.fiole], ["burette", "Burette graduée", ICO.burette], ["propipette", "Poire aspirante / propipette", "🍐"]]],
    ["cour", "Verrerie courante", ICO.becher, [["becher", "Bécher", ICO.becher], ["erlenmeyer", "Erlenmeyer", ICO.erlen], ["eprouvette", "Éprouvette graduée", ICO.eprouvette], ["tubes", "Tubes à essai + porte-tubes", ICO.tubes], ["pince_bois", "Pince en bois", "🪵"], ["entonnoir", "Entonnoir", ICO.entonnoir], ["verre_montre", "Verre de montre / coupelle de pesée", "🥣"], ["cristallisoir", "Cristallisoir", ICO.cristal], ["agitateur_verre", "Agitateur en verre", "🥢"], ["pissette", "Pissette d'eau distillée", "💧"]]],
    ["orga", "Chimie organique", ICO.ballon, [["ballon", "Ballon à fond rond", ICO.ballon], ["refrigerant", "Réfrigérant à boules ou droit", "🌀"], ["chauffe_ballon", "Chauffe-ballon", "🔥"], ["support_elev", "Support élévateur", "⬆️"], ["pierre_ponce", "Pierre ponce", "🪨"], ["ampoule", "Ampoule à décanter", ICO.ampoule], ["buchner", "Büchner + fiole à vide", ICO.entonnoir], ["trompe", "Trompe à eau / pompe", "🚰"], ["ccm", "Cuve, plaques et capillaires de CCM", "🗂️"], ["lampe_uv", "Lampe UV", "🔦"], ["kofler", "Banc Kofler", "🌡️"]]],
    ["mes", "Mesure en chimie", "⚖️", [["balance", "Balance électronique", "⚖️"], ["phmetre", "pH-mètre + solutions tampons", "📟"], ["papier_ph", "Papier pH", "🌈"], ["conductimetre", "Conductimètre + cellule", "🔋"], ["spectro", "Spectrophotomètre", "🔬"], ["cuves", "Cuves de spectrophotomètre", "🧊"], ["thermometre", "Thermomètre / sonde", "🌡️"]]],
    ["chauf", "Chauffage & agitation", "♨️", [["agitateur_mag", "Agitateur magnétique + barreau aimanté", "🧲"], ["plaque", "Plaque chauffante", "♨️"], ["bain_marie", "Bain-marie", "🛁"], ["statif", "Statif, noix et pinces", "🏗️"]]],
    ["elec", "Électricité", "⚡", [["generateur", "Générateur de tension continue", "🔋"], ["gbf", "Générateur basses fréquences (GBF)", "〰️"], ["multimetre", "Multimètre", "🔢"], ["oscillo", "Oscilloscope", "📈"], ["interface", "Interface d'acquisition + capteurs", "💻"], ["resistance", "Résistances", "Ω"], ["condensateur", "Condensateurs", "⏸️"], ["bobine", "Bobines", "🌀"], ["del", "DEL et lampes", "💡"], ["interrupteur", "Interrupteur", "🔘"], ["fils", "Fils + pinces crocodiles", "🔌"], ["plaquette", "Plaquette de montage", "🔲"], ["electrodes", "Électrodes, pont salin, lames métalliques", "⚡"]]],
    ["opt", "Optique", "🔍", [["banc_optique", "Banc d'optique", "📐"], ["lanterne", "Lanterne + objet lumineux", "🔦"], ["lentille_cv", "Lentille convergente", "🔍"], ["lentille_dv", "Lentille divergente", "🔎"], ["miroir", "Miroir", "🪞"], ["ecran", "Écran", "⬜"], ["diaphragme", "Diaphragme", "⭕"], ["laser", "Laser", "🔴"], ["fentes", "Fentes et fils de diffraction, fentes d'Young", "🧵"], ["prisme", "Prisme", "🔺"], ["reseau", "Réseau / spectroscope", "🔭"]]],
    ["ondes", "Ondes & mécanique", "〰️", [["us", "Émetteur + récepteur d'ultrasons", "📡"], ["micro", "Microphone", "🎤"], ["hautparleur", "Haut-parleur", "🔊"], ["chrono", "Chronomètre", "⏱️"], ["camera", "Caméra / smartphone (pointage vidéo)", "📱"], ["dynamometre", "Dynamomètre", "🪝"], ["masses", "Masses marquées", "🏋️"], ["ressorts", "Ressorts", "➰"], ["pendule", "Pendule", "🕰️"], ["metre", "Mètre ruban", "📏"], ["reglet", "Réglet (règle graduée)", "📏"], ["pied_coulisse", "Pied à coulisse", "📐"]]],
    ["secu", "Sécurité", "🥽", [["blouse", "Blouse en coton", "🥼"], ["lunettes", "Lunettes de protection", "🥽"], ["gants", "Gants", "🧤"], ["hotte", "Hotte aspirante", "🌬️"], ["bidons", "Bidons de récupération des déchets", "🛢️"], ["extincteur", "Extincteur, couverture anti-feu", "🧯"], ["rince_oeil", "Rince-œil, douche de sécurité", "🚿"]]],
    ["prod", "Produits & consommables", "🧴", [["eau_dist", "Eau distillée", "💧"], ["sol_titrante", "Solution titrante / Soude", "🧴"], ["nitrate_argent", "Nitrate d'argent", "🥛"], ["phenol", "Phénolphtaléine", "🩷"], ["bbt", "Bleu de bromothymol (BBT)", "🟦"], ["helianthine", "Hélianthine", "🟧"], ["papier_filtre", "Papier filtre", "⚪"], ["papier_abs", "Papier absorbant", "🧻"], ["etiquettes", "Étiquettes, marqueurs", "🏷️"]]]
  ];
  const MAT = {};
  CATS.forEach(([cid, , , items]) => items.forEach(([id, nom, ic]) => MAT[id] = { id, nom, ic, cat: cid }));
  const icone = id => { const m = MAT[id]; return !m ? "" : m.ic.startsWith("<svg") ? m.ic : `<span class="lb-emo" aria-hidden="true">${m.ic}</span>`; };
  const nomMat = r => (Array.isArray(r) ? r : [r]).map(i => MAT[i] ? MAT[i].nom : i).join(" ou ");

  /* ---------- sons (courts, désactivables) ---------- */
  let audio = null;
  function son(type) {
    if (!LSget("labo:son", true)) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [660, 880], ko: [260, 200], tic: [1200], fin: [523, 659, 784, 1046], clic: [520] }[type] || [440];
      notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = type === "ko" ? "square" : "sine"; o.frequency.value = f; o.connect(g); g.connect(audio.destination);
        const t = audio.currentTime + i * .11, v = type === "tic" || type === "clic" ? .05 : .09; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + (type === "tic" ? .08 : .3)); o.start(t); o.stop(t + .32); });
    } catch (e) {}
  }

  /* ---------- le décor : salle de TP physique-chimie + SVT (dessin original) ---------- */
  const DECOR = `<svg class="lb-decor" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="lbMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf0dc"/><stop offset="1" stop-color="#f1dfbf"/></linearGradient>
      <linearGradient id="lbCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f5"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient>
      <linearGradient id="lbPail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c5566"/><stop offset="1" stop-color="#2f3644"/></linearGradient></defs>
    <rect width="1000" height="300" fill="url(#lbMur)"/>
    <rect y="0" width="1000" height="16" fill="#e6cfa6"/>
    <g transform="translate(40 40)"><rect width="250" height="150" rx="8" fill="#8a5a34"/><rect x="8" y="8" width="234" height="134" rx="4" fill="#2f5d4c"/>
      <g fill="none" stroke="#e8f3ea" stroke-width="2.5" opacity=".85" stroke-linecap="round"><ellipse cx="60" cy="60" rx="34" ry="12"/><ellipse cx="60" cy="60" rx="34" ry="12" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="34" ry="12" transform="rotate(120 60 60)"/>
        <path d="M150 30h20M154 30v24l-14 30h40l-14-30V30"/><path d="M140 100c20-10 40 10 60 0M140 112c20-10 40 10 60 0"/><path d="M30 112q10-20 20 0t20 0"/></g>
      <circle cx="60" cy="60" r="5" fill="#ffd34d"/><text x="110" y="128" fill="#e8f3ea" font-family="Fredoka,sans-serif" font-size="15">n = C × V</text><rect x="20" y="146" width="40" height="5" fill="#d9d2c3"/></g>
    <g transform="translate(320 46)"><rect width="78" height="104" rx="6" fill="#2a63c9"/><rect x="6" y="6" width="66" height="92" rx="4" fill="#e9f1ff"/>
      <text x="39" y="28" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#1d4796" font-weight="600">PHYSIQUE</text><text x="39" y="43" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#1d4796" font-weight="600">CHIMIE</text>
      <path d="M30 56h18M33 56v12l-9 20h30l-9-20V56" fill="#bfe0ff" stroke="#1d4796" stroke-width="2"/></g>
    <g transform="translate(412 46)"><rect width="70" height="104" rx="6" fill="#2e7d32"/><rect x="6" y="6" width="58" height="92" rx="4" fill="#eef8ea"/>
      <text x="35" y="30" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" fill="#2e7d32" font-weight="600">SVT</text>
      <path d="M22 86C18 56 38 42 52 44c2 26-12 42-30 42z" fill="#8cc977" stroke="#2e7d32" stroke-width="2"/><path d="M24 84c8-12 16-22 24-34" stroke="#2e7d32" stroke-width="2" fill="none"/></g>
    <g transform="translate(560 30)"><rect width="270" height="150" rx="6" fill="#fff"/><rect x="8" y="8" width="254" height="134" fill="url(#lbCiel)"/>
      <path d="M8 120q60-40 120-10t134-20v52H8z" fill="#5fae4e"/><path d="M150 112c4-30 0-50-4-70" stroke="#7a4d2a" stroke-width="5" fill="none"/>
      <g fill="#3f8a2e"><path d="M146 44q-30-6-42 10q22-8 42-10z"/><path d="M146 44q30-10 44 4q-24-4-44-4z"/><path d="M146 44q-10-24-30-26q16 12 30 26z"/><path d="M146 44q14-22 34-20q-20 6-34 20z"/></g>
      <rect x="131" y="8" width="8" height="134" fill="#fff"/><rect x="8" y="72" width="254" height="6" fill="#fff"/><rect x="-6" y="142" width="282" height="10" rx="3" fill="#e6cfa6"/>
      <g transform="translate(30 122)"><rect width="22" height="20" rx="3" fill="#c96b3c"/><path d="M11 0c-10-10-12-20-4-24M11 0c6-12 14-16 18-14M11 0c0-14 4-20 2-28" stroke="#3f8a2e" stroke-width="3" fill="none"/></g>
      <g transform="translate(215 122)"><rect width="22" height="20" rx="3" fill="#c96b3c"/><circle cx="11" cy="-8" r="11" fill="#5fae4e"/><circle cx="4" cy="-14" r="4" fill="#ff8fa8"/><circle cx="17" cy="-4" r="4" fill="#ffd34d"/></g></g>
    <g transform="translate(870 30)"><circle cx="40" cy="30" r="24" fill="#fff" stroke="#8a5a34" stroke-width="4"/><path d="M40 30V16M40 30l9 6" stroke="#2b2018" stroke-width="3" stroke-linecap="round"/>
      <rect x="0" y="80" width="110" height="6" fill="#8a5a34"/><rect x="0" y="140" width="110" height="6" fill="#8a5a34"/>
      <path d="M12 80v-20h8v20zM30 80l6-26 6 26z" fill="#bfe0ff" stroke="#5b7aa6" stroke-width="2"/><circle cx="64" cy="70" r="10" fill="#ffd0e4" stroke="#b05a85" stroke-width="2"/><rect x="80" y="54" width="14" height="26" rx="2" fill="#d7f5c9" stroke="#4f8a3b" stroke-width="2"/>
      <path d="M14 140v-24h10v24zM44 140l8-30 8 30zM74 140v-18h16v18z" fill="#fff3c4" stroke="#a37b1f" stroke-width="2"/></g>
    <rect y="232" width="1000" height="68" fill="url(#lbPail)"/><rect y="226" width="1000" height="10" fill="#6b7486"/>
  </svg>`;

  /* ---------- état de la séance ---------- */
  let S = null, A = {};
  const ETAPES = ["Préparer son matériel", "Réaliser la manipulation", "Répondre aux questions"];
  const perso = (qui, t) => window.LaboPersos ? LaboPersos[qui](t) : "";

  function page(main, cid, outils) {
    A = outils || {};
    arreterChrono();
    if (cid === "banque") return banque(main);
    const sj = cid && window.LaboSujets && LaboSujets.find(x => x.id === cid);
    if (sj) return seance(main, sj);
    return accueil(main);
  }

  /* ---------- mode sombre (bouton 🌙 en haut à droite, retenu sur l'appareil) ---------- */
  function modeSombre(racine) {
    if (!window.LaboPersos || !LaboPersos.mode) return;
    LaboPersos.mode();
    racine.querySelectorAll(".lb-mode").forEach(b => b.onclick = () => { son("clic"); LaboPersos.mode(!LaboPersos.sombre()); });
  }

  /* ---------- la page d'accueil du labo : choix du prof et du sujet ---------- */
  function accueil(main) {
    S = null;
    const SJ = window.LaboSujets || [];
    const etoiles = n => `<span class="lb-et" role="img" aria-label="${n} étoile${n > 1 ? "s" : ""} sur 3">${"★".repeat(n)}<span>${"★".repeat(3 - n)}</span></span>`;
    main.innerHTML = `${A.fil ? A.fil([["Accueil", "#"], ["Physique-Chimie", "#physique-chimie"], ["ECE", "#physique-chimie/@ece"], ["Labo virtuel", ""]]) : ""}
      <div class="lb-accueil">
        <button type="button" class="lb-mode lb-mode-accueil" aria-pressed="false" title="Basculer le mode sombre du labo"></button>
        <div class="lb-hero"><span class="lb-anim-prof">${perso("panda", 92)}</span>
          <div><h1>🧪 Labo virtuel ECE</h1><p>Entraîne-toi à l'épreuve pratique : ton prof te donne un sujet, le <b>chrono de 60 minutes</b> démarre, comme le jour de l'épreuve. Équipe-toi avec le bon matériel, réalise la manip, appelle le prof pour obtenir son <b>feu vert</b>, puis réponds aux questions.</p>
          <p class="lb-petit">Ton prof, c'est <b>Pr Bambou</b> 🐼. Besoin d'aide ? <b>Pr Minou</b>, le chat du labo, répond à tes questions pendant le TP.</p></div></div>
        <h2>Choisis ton sujet</h2>
        <div class="lb-sujets">${SJ.map(s => { const b = LSget("labo:" + s.id, null); return `
          <a class="lb-sujet" href="#labo/${esc(s.id)}">
            <span class="lb-sujet-ic" aria-hidden="true">${s.emoji}</span>
            <span class="lb-tags"><span class="lb-tag ${s.domaine === "Chimie" ? "ch" : "ph"}">${esc(s.domaine)}</span> <span class="lb-tag">${esc(s.niveau)}</span></span>
            <b>${esc(s.titre)}</b><span class="lb-petit">${esc(s.resume)}</span>
            <span class="lb-sujet-bas">${b ? `${etoiles(b.etoiles)} meilleure note : ${fr(b.best, 1).replace(/,0$/, "")}/20` : "Pas encore tenté"}</span></a>`; }).join("")}</div>
        <p class="lb-btns"><button class="lb-btn lb-btn-or" id="lbHasard" type="button">🎲 Sujet surprise (comme le jour de l'épreuve)</button><a class="lb-btn lb-btn-violet" href="#labo/banque">📚 Banque des sujets ECE 2023 → 2026${window.LaboBanque ? ` (${LaboBanque.SUJETS.length})` : ""}</a></p>
        <div class="lb-carte lb-regles"><h2>Comment c'est noté ?</h2><ul>
          <li>🧰 <b>Matériel</b> : 5 pts (moins si tu dois t'y reprendre)</li><li>📋 <b>Protocole dans l'ordre</b> : 3 pts</li>
          <li>🔬 <b>Manipulation</b> : 4 pts si le prof valide tes résultats au premier appel</li><li>❓ <b>Questions</b> : 8 pts</li>
          <li>⏱️ <b>Chrono</b> : tu as 60 minutes pour tout le TP. Après, tu peux finir, mais tu perds 1 pt.</li><li>🐱 Les 2 premiers coups de main de Pr Minou sont gratuits, ensuite −0,25 pt chacun.</li></ul>
          <p class="lb-petit">Les valeurs changent à chaque essai : tu peux refaire un sujet autant de fois que tu veux. Ta meilleure note compte pour ton XP.</p>
          <p><button class="lb-btn lb-btn-clair" id="lbSon" type="button">${LSget("labo:son", true) ? "🔊 Sons activés" : "🔇 Sons coupés"}</button></p></div>
      </div>`;
    modeSombre(main);
    main.querySelector("#lbHasard").onclick = () => { const s = SJ[Math.floor(Math.random() * SJ.length)]; location.hash = "#labo/" + s.id; };
    main.querySelector("#lbSon").onclick = e => { LSset("labo:son", !LSget("labo:son", true)); e.target.textContent = LSget("labo:son", true) ? "🔊 Sons activés" : "🔇 Sons coupés"; };
  }

  /* ---------- la banque des sujets officiels (2023 → 2026), avec liens et entraînement ---------- */
  function banque(main) {
    S = null;
    const B = window.LaboBanque, SJ = window.LaboSujets || [];
    if (!B) { main.innerHTML = `<div class="lb-carte">La banque des sujets n'a pas pu être chargée.</div>`; return; }
    const nomSim = id => { const s = SJ.find(x => x.id === id); return s ? s.titre : ""; };
    const f = LSget("labo:filtres", { an: "", dom: "", sim: "", txt: "" });
    main.innerHTML = `${A.fil ? A.fil([["Accueil", "#"], ["Physique-Chimie", "#physique-chimie"], ["Labo virtuel ECE", "#labo"], ["Banque des sujets", ""]]) : ""}
      <div class="lb-accueil">
        <div class="lb-hero"><span class="lb-anim-prof">${perso("panda", 78)}</span><div><h1>📚 Banque des sujets ECE</h1>
          <p>Tous les sujets d'ECE de physique-chimie de <b>2023 à 2026</b> (banque nationale du ministère). Pour chacun : le <b>sujet en PDF</b>, le <b>corrigé en vidéo</b> quand il existe, et un bouton <b>🧪 S'entraîner</b> qui ouvre la manip simulée la plus proche dans le labo.</p>
          <p class="lb-petit">Sujets et corrigés hébergés par e-profs (eprofs.fr). Le jour de l'épreuve, les valeurs peuvent différer de celles des corrigés.</p></div></div>
        <div class="lb-carte lb-filtres">
          <label>Année <select id="bAn"><option value="">Toutes</option>${B.ANNEES.map(a => `<option ${String(a) === f.an ? "selected" : ""}>${a}</option>`).join("")}</select></label>
          <label>Domaine <select id="bDom"><option value="">Tous</option><option value="C" ${f.dom === "C" ? "selected" : ""}>Chimie</option><option value="P" ${f.dom === "P" ? "selected" : ""}>Physique</option></select></label>
          <label>Manip <select id="bSim"><option value="">Toutes</option><option value="oui" ${f.sim === "oui" ? "selected" : ""}>Avec entraînement dans le labo</option>${SJ.map(s => `<option value="${s.id}" ${f.sim === s.id ? "selected" : ""}>${esc(s.titre)}</option>`).join("")}</select></label>
          <label class="lb-filtre-txt">Recherche <input id="bTxt" value="${esc(f.txt)}" placeholder="titrage, lentille, n° 42…" autocomplete="off"></label>
        </div>
        <p class="lb-petit" id="bNb" aria-live="polite"></p>
        <div class="lb-banque" id="bListe"></div>
      </div>`;
    const q = s => main.querySelector(s);
    const liste = () => {
      const F = { an: q("#bAn").value, dom: q("#bDom").value, sim: q("#bSim").value, txt: q("#bTxt").value };
      LSset("labo:filtres", F);
      const t = sans(F.txt.trim()), L = B.SUJETS.filter(x => (!F.an || String(x.an) === F.an) && (!F.dom || x.dom.includes(F.dom)) && (!F.sim || (F.sim === "oui" ? x.simu : x.simu === F.sim))
        && (!t || sans(x.titre + " " + x.manips + " pc " + x.n + " pc" + x.n + " " + x.an).includes(t)));
      q("#bNb").textContent = `${L.length} sujet${L.length > 1 ? "s" : ""}${L.length ? ` · ${L.filter(x => x.simu).length} avec entraînement dans le labo` : ""}`;
      q("#bListe").innerHTML = L.slice(0, 400).map(x => `<article class="lb-bq">
        <div class="lb-bq-tete"><span class="lb-tag">${x.an}</span><span class="lb-tag">PC ${esc(x.n)}</span><span class="lb-tag ${x.dom === "P" ? "ph" : "ch"}">${x.dom === "P" ? "Physique" : x.dom === "C" ? "Chimie" : "Physique-chimie"}</span></div>
        <b>${esc(x.titre)}</b><span class="lb-petit">${esc(x.manips)}</span>
        <div class="lb-bq-liens">${x.pdf ? `<a href="${esc(x.pdf)}" target="_blank" rel="noopener">📄 Sujet (PDF)</a>` : ""}<a href="${esc(x.video || x.page)}" target="_blank" rel="noopener">${x.video ? "🎬 Corrigé vidéo" : "🎬 Corrigé sur e-profs"}</a>
          ${x.simu ? `<a class="lb-bq-sim" href="#labo/${x.simu}" title="Manip simulée : ${esc(nomSim(x.simu))}">🧪 S'entraîner</a>` : ""}</div></article>`).join("") || `<p class="lb-carte">Aucun sujet ne correspond. Essaie un autre mot-clé.</p>`;
    };
    ["#bAn", "#bDom", "#bSim"].forEach(s => q(s).onchange = liste);
    q("#bTxt").oninput = liste;
    liste();
  }

  /* ---------- une séance de TP ---------- */
  function seance(main, sj) {
    S = { sj, d: sj.init(), etape: 0, choix: new Set(), essaisMat: 0, essaisOrdre: 0, ordre: [], ordreOk: false, res: null, appels: 0, feuVert: false,
      qs: null, qi: 0, bonnes: 0, aides: 0, aideIdx: {}, chrono: null, main, notes: [], fini: false };
    main.innerHTML = `${A.fil ? A.fil([["Accueil", "#"], ["Physique-Chimie", "#physique-chimie"], ["Labo virtuel ECE", "#labo"], [sj.titre, ""]]) : ""}
    <div class="lb" style="--c:#b54708">
      <div class="lb-top">
        <div class="lb-titre"><span class="lb-titre-ic" aria-hidden="true">🧪</span><div><b>TP : ECE</b><small>Physique-Chimie & SVT</small></div></div>
        <div class="lb-chrono" id="lbChrono" role="timer" aria-label="Temps restant"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="64" r="48" class="fd"/><circle cx="60" cy="64" r="48" class="arc" pathLength="100"/><rect x="52" y="4" width="16" height="9" rx="3" class="bt"/><rect x="88" y="16" width="10" height="8" rx="2" transform="rotate(40 93 20)" class="bt"/></svg>
          <b id="lbTemps">60:00</b><small id="lbTempsTxt">Temps restant</small></div>
        <div class="lb-mission"><b><span aria-hidden="true">🎯</span> Ta mission</b><p>${esc(sj.mission)}</p></div>
        <ol class="lb-pastilles" aria-label="Étapes">${ETAPES.map((e, i) => `<li data-i="${i + 1}" title="${esc(e)}"><span>${i + 1}</span></li>`).join("")}</ol>
        <button type="button" class="lb-mode" aria-pressed="false" title="Basculer le mode sombre du labo"></button>
      </div>
      <div class="lb-scene">${DECOR}${NUIT_DECOR.replace('viewBox="0 0 1000 560"', 'viewBox="0 70 1000 340"')}
        <div class="lb-perso lb-perso-prof"><div class="lb-anim-prof">${perso("panda", 135)}</div><div class="lb-bulle lb-bulle-prof" id="lbBulleProf" aria-live="polite"></div></div>
        <div class="lb-perso lb-perso-eleve">${perso("eleve", 160)}</div>
        <div class="lb-perso lb-perso-chat">
          <div class="lb-bulle lb-bulle-chat">Besoin d'un coup de main ?<br>Appelle-moi ! <span aria-hidden="true">🐾</span></div>
          <button class="lb-chat-btn" id="lbChatBtn" type="button" aria-label="Ouvrir la discussion avec Pr Minou, le chat du labo">${perso("chat", 88)}</button>
          <div class="lb-actions"><button class="lb-btn lb-btn-violet" id="lbAppel" type="button">📞 Appeler le prof</button>
            <div class="lb-feu" id="lbFeu" hidden><span aria-hidden="true">✅</span> <b>Prof :</b> résultats plausibles !</div>
            <button class="lb-btn lb-btn-vert" id="lbPasser" type="button" hidden>Passer aux questions ›</button></div>
        </div>
      </div>
      <div class="lb-grille">
        <aside class="lb-gauche"><div class="lb-carte"><h3>Étapes du TP</h3><ol class="lb-etapes" id="lbEtapes"></ol></div>
          <div class="lb-carte lb-notes"><h3><span aria-hidden="true">📒</span> Mes notes</h3><ul id="lbNotes"><li class="lb-petit">Tes mesures s'écriront ici.</li></ul></div></aside>
        <section class="lb-work" id="lbWork" aria-live="polite"></section>
        <aside class="lb-droite" id="lbDroite"></aside>
      </div>
      <div class="lb-bas"><div class="lb-prog"><span aria-hidden="true">⚗️</span><div class="lb-barre"><i id="lbBarre"></i><b id="lbBarreTxt">En attente du sujet</b></div></div>
        <div class="lb-astuce"><span aria-hidden="true">💡</span><div><b>Astuce du prof</b><p id="lbAstuce"></p></div></div></div>
      <div class="lb-chat" id="lbChat" role="dialog" aria-modal="false" aria-labelledby="lbChatT" hidden>
        <div class="lb-chat-tete">${perso("chat", 40)}<b id="lbChatT">Pr Minou</b><span class="lb-petit">assistant du labo</span><button type="button" class="lb-x" id="lbChatX" aria-label="Fermer la discussion">✕</button></div>
        <div class="lb-chat-fil" id="lbChatFil" aria-live="polite"></div>
        <div class="lb-chat-rapide" id="lbChatRapide"></div>
        <form class="lb-chat-saisie" id="lbChatForm"><label class="lb-sr" for="lbChatIn">Ta question</label><input id="lbChatIn" autocomplete="off" placeholder="Pose ta question… (ex. « équivalence »)"><button class="lb-btn" type="submit">Envoyer</button></form>
      </div>
    </div>`;
    const q = s => main.querySelector(s);
    modeSombre(main);
    q("#lbAppel").onclick = appelerProf;
    q("#lbPasser").onclick = () => allerEtape(3);
    q("#lbChatBtn").onclick = () => ouvrirChat(true);
    q("#lbChatX").onclick = () => ouvrirChat(false);
    q("#lbChatForm").onsubmit = e => { e.preventDefault(); const t = q("#lbChatIn").value.trim(); if (!t) return; q("#lbChatIn").value = ""; dire("eleve", t); repondre(t); };
    dire("chat", `Miaou ! Je suis Pr Minou. Pendant ton TP, clique sur une question ci-dessous ou écris-moi. Les 2 premiers coups de main sont gratuits 😺`);
    allerEtape(0);
  }

  const $ = s => S && S.main.querySelector(s);
  function bulle(txt) { const b = $("#lbBulleProf"); if (!b) return; b.innerHTML = txt; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
  function astuce(t) { const a = $("#lbAstuce"); if (a) a.innerHTML = t; }
  function barre(p, t) { const b = $("#lbBarre"), x = $("#lbBarreTxt"); if (b) b.style.width = Math.round(p * 100) + "%"; if (x) x.textContent = t; }
  function majEtapes() {
    const ol = $("#lbEtapes"); if (!ol) return;
    ol.innerHTML = ETAPES.map((e, i) => { const n = i + 1, c = S.etape > n || S.fini ? "fait" : S.etape === n ? "cours" : ""; return `<li class="${c}"><span>${c === "fait" ? "✓" : n}</span>${esc(e)}</li>`; }).join("");
    S.main.querySelectorAll(".lb-pastilles li").forEach(li => { const n = +li.dataset.i; li.className = S.etape > n || S.fini ? "fait" : S.etape === n ? "cours" : ""; });
  }
  function majNotes() {
    const ul = $("#lbNotes"); if (!ul) return;
    ul.innerHTML = S.notes.length ? S.notes.map(n => `<li>${n}</li>`).join("") : `<li class="lb-petit">Tes mesures s'écriront ici.</li>`;
  }

  /* ---------- le chrono de 60 minutes pour tout le TP (à 0 il continue en rouge, sans bloquer : −1 pt) ---------- */
  const DUREE = 3600;
  const mmss = x => String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(Math.floor(x % 60)).padStart(2, "0");
  function arreterChrono() { if (S && S.chrono) { clearInterval(S.chrono.id); S.chrono.id = null; } }
  function lancerChrono() {
    if (S.chrono) return;
    const t0 = Date.now(), el = $("#lbChrono");
    const moi = { t0, dernier: DUREE + 1 }; S.chrono = moi; moi.id = setInterval(tic, 250);
    tic();
    function tic() {
      if (!el || !document.body.contains(el) || !S || S.chrono !== moi) { clearInterval(moi.id); return; }
      const r = DUREE - (Date.now() - moi.t0) / 1000, s = Math.ceil(r);
      el.classList.toggle("urgent", r <= 300 && r > 0); el.classList.toggle("fini", r <= 0);
      el.querySelector(".arc").style.strokeDashoffset = String(100 - Math.max(0, r) / DUREE * 100);
      $("#lbTemps").textContent = r > 0 ? mmss(s) : "+" + mmss(-r);
      $("#lbTempsTxt").textContent = r > 0 ? "Temps restant" : "Temps dépassé";
      if (s !== moi.dernier) {
        if (s === 600) bulle("⏰ Plus que <b>10 minutes</b> : pense à appeler le prof pour faire valider tes résultats !");
        if (s === 300) { son("tic"); bulle("⏰ Plus que <b>5 minutes</b> !"); }
        if (s <= 10 && s > 0) son("tic");
        if (s === 0) { son("ko"); bulle("⏰ Les 60 minutes sont écoulées ! Termine quand même ton TP : tu perds seulement 1 point."); }
        moi.dernier = s;
      }
    }
  }
  /* temps passé (en secondes) */
  const tempsPasse = () => S && S.chrono ? ((S.chrono.fin || Date.now()) - S.chrono.t0) / 1000 : 0;
  function stopChrono() { if (S && S.chrono && !S.chrono.fin) { S.chrono.fin = Date.now(); arreterChrono(); } }
  function toast(t) { const w = $(".lb"); if (!w) return; const d = document.createElement("div"); d.className = "lb-toast"; d.setAttribute("role", "status"); d.textContent = t; w.appendChild(d); setTimeout(() => d.remove(), 2600); }

  /* ---------- navigation entre les étapes ---------- */
  function allerEtape(n) {
    S.etape = n; majEtapes();
    const rac = $(".lb"); if (rac) rac.classList.remove("lb-mode-manip");
    const w = $("#lbWork"), dr = $("#lbDroite");
    $("#lbAppel").hidden = n === 3 || S.fini; $("#lbFeu").hidden = !S.feuVert || n === 3; $("#lbPasser").hidden = !S.feuVert || n === 3;
    if (n === 0) {
      bulle(`Bonjour ! Pour ce TP, tu vas devoir réaliser une expérience pour valider ton sujet ECE. <b>Bonne chance !</b>`);
      astuce("Lis bien tout le sujet avant de commencer : les données utiles sont souvent cachées dans le texte.");
      barre(0, "En attente du sujet");
      w.innerHTML = `<div class="lb-carte lb-sujet-ece"><div class="lb-sujet-tete"><span class="lb-tag ${S.sj.domaine === "Chimie" ? "ch" : "ph"}">${esc(S.sj.domaine)}</span><span class="lb-tag">${esc(S.sj.niveau)}</span><span class="lb-tag">Sujet ECE</span></div>
        <h2>${S.sj.emoji} ${esc(S.sj.titre)}</h2><div class="lb-contexte">${S.sj.contexte(S.d)}</div>
        <div class="lb-donnees"><b>Données</b>${S.sj.donnees(S.d)}</div>
        <p class="lb-petit">Quand tu cliques sur « Commencer », le chrono de 60 minutes démarre (comme le jour de l'épreuve) : prends dans <b>Matériel disponible</b> tout ce qu'il faut pour réaliser le TP.</p>
        <button class="lb-btn lb-btn-vert lb-gros" id="lbGo" type="button">▶ Commencer : le chrono démarre</button></div>`;
      dr.innerHTML = `<div class="lb-carte"><h3>🧰 Matériel disponible</h3><p class="lb-petit">La réserve s'ouvre quand tu commences.</p></div>`;
      w.querySelector("#lbGo").onclick = () => { son("ok"); allerEtape(1); };
      return;
    }
    if (n === 1) { etapeMateriel(); lancerChrono(); return; }
    if (n === 2) { etapeOrdre(); return; }
    if (n === 3) etapeQuestions();
  }

  /* ----- étape 1 : le matériel ----- */
  function etapeMateriel() {
    bulle(`Voici ton sujet : <b>${esc(S.sj.titre)}</b>. Équipe-toi avec le matériel nécessaire, sans oublier la sécurité. Le chrono de 60 minutes tourne !`);
    astuce(S.sj.astuces[0] || "N'oublie pas la sécurité !");
    barre(.1, "Préparation du matériel");
    const dr = $("#lbDroite");
    dr.innerHTML = `<div class="lb-carte lb-reserve"><h3><span aria-hidden="true">🧰</span> Matériel disponible</h3>
      <label class="lb-sr" for="lbCherche">Chercher du matériel</label><input id="lbCherche" class="lb-cherche" placeholder="🔎 Chercher (ex. pipette)…" autocomplete="off">
      ${CATS.map(([cid, nom, ic, items]) => `<details class="lb-cat" data-cat="${cid}"><summary>${ic.startsWith("<svg") ? ic : `<span class="lb-emo" aria-hidden="true">${ic}</span>`}<span>${esc(nom)}</span><span class="lb-n" data-n="${cid}"></span></summary>
        <ul>${items.map(([id]) => `<li><button type="button" class="lb-item" data-id="${id}" aria-pressed="false">${icone(id)}<span>${esc(MAT[id].nom)}</span><b aria-hidden="true">＋</b></button></li>`).join("")}</ul></details>`).join("")}</div>`;
    dr.querySelectorAll(".lb-item").forEach(b => b.onclick = () => basculer(b.dataset.id));
    dr.querySelector("#lbCherche").oninput = e => {
      const t = sans(e.target.value.trim());
      dr.querySelectorAll(".lb-cat").forEach(c => { let vu = 0; c.querySelectorAll(".lb-item").forEach(b => { const ok = !t || sans(MAT[b.dataset.id].nom).includes(t); b.parentNode.hidden = !ok; vu += ok; }); c.hidden = !vu; if (t) c.open = vu > 0; });
    };
    paillasse();
  }
  function basculer(id) {
    if (S.etape !== 1) return;
    S.choix.has(id) ? S.choix.delete(id) : S.choix.add(id); son("clic");
    paillasse();
  }
  function paillasse(fb) {
    const w = $("#lbWork"), dr = $("#lbDroite");
    dr.querySelectorAll(".lb-item").forEach(b => { const on = S.choix.has(b.dataset.id); b.setAttribute("aria-pressed", on); b.lastElementChild.textContent = on ? "✓" : "＋"; });
    CATS.forEach(([cid, , , items]) => { const n = items.filter(([id]) => S.choix.has(id)).length, el = dr.querySelector(`[data-n="${cid}"]`); if (el) el.textContent = n ? n : ""; });
    const L = [...S.choix];
    w.innerHTML = `<div class="lb-carte lb-paillasse"><div class="lb-paillasse-tete"><h2><span aria-hidden="true">🥼</span> Ta paillasse</h2><span class="lb-petit">${L.length} objet${L.length > 1 ? "s" : ""}</span></div>
      <div class="lb-plateau">${L.length ? L.map(id => `<button type="button" class="lb-objet" data-id="${id}" aria-label="Retirer : ${esc(MAT[id].nom)}">${icone(id)}<span>${esc(MAT[id].nom)}</span><i aria-hidden="true">✕</i></button>`).join("") : `<p class="lb-vide">Ta paillasse est vide. Clique sur ＋ dans <b>Matériel disponible</b> pour prendre ce qu'il te faut.</p>`}</div>
      <div id="lbFb">${fb || ""}</div>
      <button class="lb-btn lb-btn-vert lb-gros" id="lbValMat" type="button" ${L.length ? "" : "disabled"}>✔ Valider mon matériel</button></div>`;
    w.querySelectorAll(".lb-objet").forEach(b => b.onclick = () => basculer(b.dataset.id));
    w.querySelector("#lbValMat").onclick = validerMateriel;
    barre(.1 + Math.min(.15, L.length * .015), "Préparation du matériel");
  }
  function validerMateriel() {
    S.essaisMat++;
    const sj = S.sj, choix = S.choix;
    const manque = sj.requis.filter(r => !(Array.isArray(r) ? r : [r]).some(x => choix.has(x)));
    const secu = (sj.securite || []).filter(x => !choix.has(x));
    const pieges = Object.keys(sj.pieges).filter(x => choix.has(x));
    const utiles = new Set([].concat(...sj.requis.map(r => Array.isArray(r) ? r : [r]), sj.securite || [], sj.acceptes || []));
    const extras = [...choix].filter(x => !utiles.has(x) && !sj.pieges[x]);
    const trop = extras.length > 4;
    if (!manque.length && !secu.length && !pieges.length && !trop) {
      son("ok");
      S.notes.push(`🧰 Matériel validé (${S.essaisMat} essai${S.essaisMat > 1 ? "s" : ""})`); majNotes();
      const plus = extras.length ? `<p class="lb-petit">Tu as aussi pris : ${extras.map(x => esc(MAT[x].nom)).join(", ")}. Pas indispensable, mais ça ne gêne pas.</p>` : "";
      $("#lbFb").innerHTML = `<div class="lb-ok">🎉 Parfait, tu as tout ce qu'il faut !</div>${plus}`;
      bulle(`Très bien, ton matériel est complet ! Passons à la <b>manipulation</b>.`);
      $("#lbValMat").outerHTML = `<button class="lb-btn lb-btn-vert lb-gros" id="lbSuite1" type="button">Passer à la manipulation ›</button>`;
      $("#lbSuite1").onclick = () => allerEtape(2); $("#lbSuite1").focus();
      return;
    }
    son("ko");
    const li = [];
    if (pieges.length) li.push(...pieges.map(x => `<li>❌ <b>${esc(MAT[x].nom)}</b> : ${esc(sj.pieges[x])}</li>`));
    if (manque.length) li.push(`<li>🔍 Il te manque <b>${manque.length}</b> élément${manque.length > 1 ? "s" : ""} indispensable${manque.length > 1 ? "s" : ""}${S.essaisMat >= 3 ? " : " + manque.map(r => esc(nomMat(r))).join(", ") : "."}</li>`);
    if (secu.length) li.push(`<li>🥽 Sécurité : il manque ${S.essaisMat >= 2 ? secu.map(x => esc(MAT[x].nom)).join(", ") : secu.length + " équipement" + (secu.length > 1 ? "s" : "") + " de protection"}.</li>`);
    if (trop) li.push(`<li>📦 Ta paillasse est encombrée (${extras.length} objets inutiles) : en ECE, on ne garde que ce qui sert.</li>`);
    bulle(S.essaisMat >= 3 ? `Je t'ai écrit la liste de ce qui manque. Courage !` : `Hum… ce n'est pas encore ça. Relis le sujet et vérifie ta paillasse.`);
    paillasse(`<div class="lb-ko"><b>Pas encore !</b><ul>${li.join("")}</ul>${S.essaisMat < 3 ? `<p class="lb-petit">Au 3ᵉ essai, je te donnerai la liste de ce qui manque. Tu peux aussi demander à Pr Minou 🐱.</p>` : ""}</div>`);
  }

  /* ----- étape 2a : le protocole dans le bon ordre ----- */
  function etapeOrdre() {
    if (S.ordreOk) return etapeManip();
    bulle(`Avant de manipuler, montre-moi ton <b>protocole</b> : clique sur les étapes dans le bon ordre.`);
    astuce(S.sj.astuces[1] || "Un protocole se lit comme une recette : on prépare avant de mesurer.");
    barre(.3, "Protocole");
    S.melange = S.melange || melange(S.sj.ordre.map((t, i) => i));
    S.ordre = [];
    dessinerOrdre();
    $("#lbDroite").innerHTML = `<div class="lb-carte"><h3><span aria-hidden="true">🥼</span> Ta paillasse</h3><ul class="lb-mini">${[...S.choix].map(id => `<li>${icone(id)}<span>${esc(MAT[id].nom)}</span></li>`).join("")}</ul></div>`;
  }
  function dessinerOrdre(fb) {
    const w = $("#lbWork"), sj = S.sj;
    w.innerHTML = `<div class="lb-carte"><h2><span aria-hidden="true">📋</span> Remets le protocole dans l'ordre</h2>
      <p class="lb-petit">Clique sur les étapes dans l'ordre où tu les réalises. Clique sur une étape choisie pour la retirer.</p>
      <ol class="lb-ordre-choisi">${S.ordre.map(i => `<li><button type="button" data-r="${i}">${esc(sj.ordre[i])}</button></li>`).join("")}${S.ordre.length < sj.ordre.length ? `<li class="lb-trou">…</li>` : ""}</ol>
      <div class="lb-ordre-dispo">${S.melange.filter(i => !S.ordre.includes(i)).map(i => `<button type="button" class="lb-bloc" data-a="${i}">${esc(sj.ordre[i])}</button>`).join("")}</div>
      <div id="lbFb">${fb || ""}</div>
      <button class="lb-btn lb-btn-vert lb-gros" id="lbValOrdre" type="button" ${S.ordre.length === sj.ordre.length ? "" : "disabled"}>✔ Vérifier l'ordre</button></div>`;
    w.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { S.ordre.push(+b.dataset.a); son("clic"); dessinerOrdre(); const n = w.querySelector("[data-a]") || w.querySelector("#lbValOrdre"); n && n.focus(); });
    w.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { S.ordre = S.ordre.filter(i => i !== +b.dataset.r); dessinerOrdre(); });
    w.querySelector("#lbValOrdre").onclick = () => {
      S.essaisOrdre++;
      const bons = S.ordre.filter((x, i) => x === i).length;
      if (bons === sj.ordre.length) {
        son("ok"); S.ordreOk = true; S.notes.push(`📋 Protocole remis dans l'ordre (${S.essaisOrdre} essai${S.essaisOrdre > 1 ? "s" : ""})`); majNotes();
        bulle(`Ton protocole est correct ! À toi de <b>manipuler</b>. Quand tu as ton résultat, <b>appelle-moi</b> pour que je le vérifie.`);
        etapeManip(); return;
      }
      son("ko");
      const premier = S.ordre.findIndex((x, i) => x !== i);
      bulle(`Pas tout à fait : ${bons} étape${bons > 1 ? "s" : ""} sur ${sj.ordre.length} ${bons > 1 ? "sont" : "est"} à la bonne place.`);
      const garder = S.ordre.slice(0, premier);
      S.ordre = garder;
      dessinerOrdre(`<div class="lb-ko">Les ${premier} première${premier > 1 ? "s" : ""} étape${premier > 1 ? "s sont bonnes" : " est bonne"} : je les ai gardées. ${S.essaisOrdre >= 2 ? `Indice : après « ${esc(sj.ordre[premier - 1] || "le début")} », vient « ${esc(sj.ordre[premier].slice(0, 38))}… ».` : "Réfléchis à ce qu'il faut faire juste après."}</div>`);
    };
  }

  /* ----- étape 2b : la manipulation simulée, dans la salle de TP (maquette « Réalise la manipulation ») ----- */
  /* Pour chaque sujet : numéros des étapes du protocole (sj.ordre) réalisées pendant la manip.
     Les autres étapes sont déjà faites (cochées) quand la manip commence. */
  const ACTIONS_MANIP = { "prelevement": [1, 2, 3, 4], "titrage-vinaigre": [4, 5], "dilution": [1, 2, 3, 4, 5], "etalonnage-sirop": [0, 1, 2, 3, 4, 5], "celerite-ultrasons": [2, 3, 4, 5],
    "focale-lentille": [1, 2, 3, 4, 5], "titrage-ph": [0, 4, 5], "titrage-conducti": [0, 4, 5], "cinetique-spectro": [2, 3, 4, 5], "condensateur-rc": [3, 4, 5], "diffraction-cheveu": [2, 3, 4, 5] };
  const LAB_DECOR = `<svg class="lb-lab-decor" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><linearGradient id="lbMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f5f9"/><stop offset="1" stop-color="#e2e7ef"/></linearGradient>
      <linearGradient id="lbCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8ee"/><stop offset="1" stop-color="#cfe6fb"/></linearGradient>
      <linearGradient id="lbPail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b7280"/><stop offset=".08" stop-color="#4b5563"/><stop offset="1" stop-color="#3a414d"/></linearGradient>
      <radialGradient id="lbLum" cx=".75" cy=".2" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect width="1000" height="560" fill="url(#lbMur)"/>
    <g><rect x="575" y="10" width="425" height="345" fill="url(#lbCiel)"/>
      <g fill="#fff" opacity=".9"><ellipse cx="660" cy="70" rx="40" ry="16"/><ellipse cx="690" cy="62" rx="30" ry="18"/><ellipse cx="900" cy="95" rx="46" ry="15"/><ellipse cx="930" cy="86" rx="28" ry="16"/></g>
      <g><rect x="790" y="170" width="130" height="150" fill="#e9d9c6"/><path d="M780 172l75-40 75 40z" fill="#c9785a"/>${[0, 1, 2].map(i => `<rect x="${805 + i * 40}" y="${195}" width="24" height="30" fill="#9cc3e6"/><rect x="${805 + i * 40}" y="245" width="24" height="30" fill="#9cc3e6"/>`).join("")}</g>
      <g fill="#5fa34a"><circle cx="620" cy="260" r="55"/><circle cx="680" cy="230" r="48"/><circle cx="735" cy="270" r="46"/><circle cx="960" cy="240" r="58"/></g>
      <g fill="#78bd5c"><circle cx="640" cy="240" r="34"/><circle cx="700" cy="215" r="28"/><circle cx="975" cy="222" r="32"/></g>
      <rect x="575" y="300" width="425" height="55" fill="#8fc26d"/>
      <g fill="#d6dde8"><rect x="566" y="0" width="16" height="362"/><rect x="725" y="0" width="12" height="362"/><rect x="866" y="0" width="12" height="362"/><rect x="566" y="170" width="434" height="10"/><rect x="560" y="352" width="440" height="14" rx="3"/></g>
      <g transform="translate(600 330)"><path d="M0 0h40l-6 22h-28z" fill="#c9785a"/><circle cx="12" cy="-8" r="12" fill="#5fa34a"/><circle cx="28" cy="-10" r="13" fill="#6fb455"/></g>
      <g transform="translate(910 330)"><path d="M0 0h40l-6 22h-28z" fill="#c9785a"/><circle cx="14" cy="-9" r="13" fill="#5fa34a"/><circle cx="28" cy="-6" r="10" fill="#6fb455"/></g></g>
    <g transform="translate(330 70)"><rect width="150" height="150" rx="8" fill="#fff" stroke="#c7d0de" stroke-width="3"/><text x="75" y="40" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="22" fill="#3d6fb5">SCIENCES</text>
      <g transform="translate(75 95)" fill="none" stroke="#4f86cf" stroke-width="4"><ellipse rx="42" ry="14"/><ellipse rx="42" ry="14" transform="rotate(60)"/><ellipse rx="42" ry="14" transform="rotate(-60)"/><circle r="7" fill="#4f86cf"/></g></g>
    <g>${[150, 255].map(y => `<rect x="0" y="${y}" width="290" height="10" rx="3" fill="#d4d9e2"/><rect x="0" y="${y + 10}" width="290" height="6" fill="#bcc3cf"/>`).join("")}
      ${[[30, 150, "#4aa3df"], [70, 150, "#5b8def"], [112, 150, "#9b6ad6"], [150, 150, "#4aa3df"], [195, 150, "#e75ca6"], [236, 150, "#69c0e8"], [40, 255, "#9b6ad6"], [85, 255, "#3f8fe0"], [128, 255, "#e75ca6"], [172, 255, "#56b6c2"], [218, 255, "#5b8def"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><rect x="-13" y="${-(i % 3 ? 52 : 64)}" width="26" height="${i % 3 ? 52 : 64}" rx="6" fill="#f4f7fb" opacity=".95" stroke="#b9c3d1" stroke-width="2"/><rect x="-11" y="${-(i % 3 ? 30 : 36)}" width="22" height="${i % 3 ? 28 : 34}" rx="4" fill="${c}" opacity=".85"/><rect x="-7" y="${-(i % 3 ? 60 : 72)}" width="14" height="9" rx="2" fill="#7b8494"/></g>`).join("")}</g>
    <g transform="translate(40 330)"><path d="M0 0h50l-7 30h-36z" fill="#d9a066"/><g fill="#4f9a45"><ellipse cx="10" cy="-30" rx="10" ry="32" transform="rotate(-25 10 -30)"/><ellipse cx="26" cy="-38" rx="10" ry="38"/><ellipse cx="42" cy="-30" rx="10" ry="32" transform="rotate(25 42 -30)"/></g></g>
    <rect width="1000" height="560" fill="url(#lbLum)"/>
    <rect x="0" y="392" width="1000" height="168" fill="url(#lbPail)"/><rect x="0" y="388" width="1000" height="8" fill="#9aa3b0"/>
  </svg>`;

  /* décor du mode sombre : labo de nuit, néons bleus et violets */
  const NUIT_DECOR = `<svg class="lb-nuit-decor" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><linearGradient id="lnMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".7" stop-color="#121a45"/><stop offset="1" stop-color="#0a0f2a"/></linearGradient>
      <linearGradient id="lnPail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2550"/><stop offset=".1" stop-color="#121838"/><stop offset="1" stop-color="#070a1c"/></linearGradient>
      <radialGradient id="lnHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6b7bff" stop-opacity=".55"/><stop offset="1" stop-color="#6b7bff" stop-opacity="0"/></radialGradient>
      <radialGradient id="lnHaloV" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b44dff" stop-opacity=".5"/><stop offset="1" stop-color="#b44dff" stop-opacity="0"/></radialGradient>
      <filter id="lnFlou" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <rect width="1000" height="560" fill="url(#lnMur)"/>
    <ellipse cx="80" cy="40" rx="160" ry="90" fill="url(#lnHaloV)"/><ellipse cx="930" cy="60" rx="180" ry="100" fill="url(#lnHaloV)"/><ellipse cx="640" cy="230" rx="260" ry="150" fill="url(#lnHalo)"/>
    ${[90, 260, 460, 720, 900].map(x => `<rect x="${x - 40}" y="0" width="80" height="6" rx="3" fill="#c58bff" opacity=".9"/><rect x="${x - 40}" y="0" width="80" height="6" rx="3" fill="#c58bff" filter="url(#lnFlou)"/>`).join("")}
    ${[150, 260].map(y => `<rect x="0" y="${y}" width="330" height="8" rx="2" fill="#2a3470"/><rect x="0" y="${y + 8}" width="330" height="3" fill="#7c8cff" opacity=".35"/>`).join("")}
    ${[[30, 150, "#3fa9ff"], [70, 150, "#5b6cff"], [112, 150, "#b44dff"], [155, 150, "#3fa9ff"], [200, 150, "#ff4fb8"], [245, 150, "#45d4ff"], [290, 150, "#8a5cff"], [45, 260, "#b44dff"], [95, 260, "#3fa9ff"], [145, 260, "#ff4fb8"], [195, 260, "#45d4ff"], [245, 260, "#5b6cff"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><rect x="-12" y="${-(i % 3 ? 50 : 62)}" width="24" height="${i % 3 ? 50 : 62}" rx="6" fill="#1a2150" stroke="#4a58a8" stroke-width="1.5"/><rect x="-10" y="${-(i % 3 ? 30 : 36)}" width="20" height="${i % 3 ? 28 : 34}" rx="4" fill="${c}" opacity=".9"/><rect x="-10" y="${-(i % 3 ? 30 : 36)}" width="20" height="${i % 3 ? 28 : 34}" rx="4" fill="${c}" filter="url(#lnFlou)" opacity=".7"/></g>`).join("")}
    <g transform="translate(560 160)"><rect x="-12" y="-12" width="250" height="110" rx="14" fill="none" stroke="#4fc3ff" stroke-width="3" opacity=".9"/><rect x="-12" y="-12" width="250" height="110" rx="14" fill="none" stroke="#4fc3ff" stroke-width="8" filter="url(#lnFlou)" opacity=".6"/>
      <path d="M30 10h22M36 10v22l-18 40q-3 8 6 8h44q9 0 6-8l-18-40V10" fill="none" stroke="#4fc3ff" stroke-width="4" stroke-linejoin="round"/><path d="M24 64h50" stroke="#4fc3ff" stroke-width="4"/>
      <text x="155" y="68" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="62" fill="#9fe2ff" stroke="#4fc3ff" stroke-width="2">ECE</text>
      <text x="155" y="68" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="62" fill="#4fc3ff" filter="url(#lnFlou)" opacity=".8">ECE</text></g>
    <g transform="translate(880 330)"><path d="M0 0h44l-6 30h-32z" fill="#2a2f55"/><g fill="#2e7d5a"><ellipse cx="10" cy="-26" rx="9" ry="28" transform="rotate(-25 10 -26)"/><ellipse cx="24" cy="-34" rx="9" ry="34"/><ellipse cx="38" cy="-26" rx="9" ry="28" transform="rotate(25 38 -26)"/></g></g>
    ${[[400, 300, "#45d4ff"], [430, 300, "#5b6cff"], [460, 300, "#b44dff"], [490, 300, "#ff4fb8"], [520, 300, "#45d4ff"]].map(([x, y, c]) => `<rect x="${x}" y="${y - 70}" width="14" height="70" rx="7" fill="#1a2150" stroke="#4a58a8"/><rect x="${x + 2}" y="${y - 38}" width="10" height="36" rx="5" fill="${c}"/><rect x="${x + 2}" y="${y - 38}" width="10" height="36" rx="5" fill="${c}" filter="url(#lnFlou)"/>`).join("")}
    <rect x="0" y="392" width="1000" height="168" fill="url(#lnPail)"/><rect x="0" y="388" width="1000" height="5" fill="#6b7bff" opacity=".8"/><rect x="0" y="386" width="1000" height="9" fill="#6b7bff" filter="url(#lnFlou)" opacity=".7"/>
  </svg>`;

  function etapeManip() {
    astuce(S.sj.astuces[2] || "Note tes mesures au fur et à mesure.");
    barre(.45, "Manipulation en cours…");
    const rac = $(".lb"); if (rac) rac.classList.add("lb-mode-manip");
    const w = $("#lbWork"), sj = S.sj, ordre = sj.ordre || [];
    const aFaire = (ACTIONS_MANIP[sj.id] || [Math.max(0, ordre.length - 2), ordre.length - 1]).filter(i => i < ordre.length);
    const tete = `<img src="${LaboPersos.src("eleve-tete.webp")}" data-jour="eleve-tete.webp" alt="" width="64" height="52" decoding="async">`;
    w.innerHTML = `<div class="lb-labo">${LAB_DECOR}${NUIT_DECOR}
      <div class="lb-lab-haut">
        <div class="lb-lab-toi"><span class="lb-lab-av">${tete}</span>
          <div class="lb-lab-bulle"><span class="lb-lab-tag">Toi</span><p id="lbToi"></p><i class="lb-lab-pointe" aria-hidden="true">▼</i></div></div>
        <ol class="lb-lab-pas" aria-label="Étapes du TP">${ETAPES.map((e, i) => `<li class="${i === 0 ? "fait" : i === 1 ? "cours" : ""}" title="${esc(e)}"><span>${i + 1}</span></li>`).join("")}</ol>
      </div>
      <div class="lb-lab-milieu">
        <div class="lb-lab-eleve" id="lbLabEleve" aria-hidden="true"><div class="lb-lab-lueur" id="lbLueur"></div><img class="lp lp-img" src="${LaboPersos.src("eleve-manip.webp")}" data-jour="eleve-manip.webp" width="250" height="331" alt="" decoding="async" draggable="false"></div>
        <div class="lb-manip lb-lab-paillasse"><h2 class="lb-sr">Réalise la manipulation</h2><div id="lbZone"></div></div>
        <div class="lb-lab-actions"><h3>Actions en cours…</h3><ul id="lbActions"></ul></div>
      </div>
      <div class="lb-lab-bas">
        <button type="button" class="lb-lab-rond" id="lbMaison" aria-label="Quitter le TP et revenir au labo" title="Revenir au labo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" fill="#fff"/></svg></button>
        <div class="lb-lab-retour" role="status"><span class="lb-lab-ic" id="lbMsgIc" aria-hidden="true">💬</span><span class="lb-msg" id="lbMsg"></span></div>
        <button type="button" class="lb-lab-rond" id="lbSuite" aria-label="Appeler le prof pour valider tes mesures" title="Appeler le prof"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5l9 7-9 7zM12 5l9 7-9 7z" fill="#fff"/></svg></button>
      </div></div>`;
    $("#lbDroite").innerHTML = `<div class="lb-carte"><h3><span aria-hidden="true">📞</span> Appel au prof</h3><p class="lb-petit">Quand ton résultat est noté dans « Mes notes », clique sur <b>⏩</b> (ou <b>Appeler le prof</b>) : il vérifie que tes résultats sont plausibles et te donne le feu vert pour les questions.</p>
      <button class="lb-btn lb-btn-violet" id="lbAppel2" type="button">📞 Appeler le prof</button></div>
      <div class="lb-carte"><h3><span aria-hidden="true">🥼</span> Ta paillasse</h3><ul class="lb-mini">${[...S.choix].map(id => `<li>${icone(id)}<span>${esc(MAT[id].nom)}</span></li>`).join("")}</ul></div>`;
    $("#lbAppel2").onclick = appelerProf;

    /* --- « Actions en cours… » : étapes du protocole, cochées au fil de la manip --- */
    let pos = 0, fini = false, auto = true; const vus = new Set();
    const majActions = () => {
      const cur = fini ? -1 : aFaire[pos];
      $("#lbActions").innerHTML = ordre.map((t, i) => {
        const fait = fini || !aFaire.includes(i) || aFaire.indexOf(i) < pos, enCours = i === cur;
        return `<li class="${fait ? "fait" : enCours ? "cours" : "attente"}"><span class="lb-lab-puce" aria-hidden="true"></span><span class="lb-lab-txt">${esc(t)}</span>${fait ? `<span class="lb-lab-ok" aria-label="fait">✓</span>` : ""}</li>`;
      }).join("");
      $("#lbToi").textContent = fini ? "Mon résultat est noté : j'appelle le prof pour qu'il le vérifie !" : (ordre[cur] || sj.mission);
      const ul = $("#lbActions"), c = ul.querySelector(".cours") || ul.lastElementChild; if (c) ul.scrollTop = Math.max(0, c.offsetTop - ul.clientHeight + c.offsetHeight + 8);
    };
    const avancer = () => { if (!fini && pos < aFaire.length - 1) { pos++; majActions(); return true; } return false; };
    const ICONES = { ok: "✓", ko: "!", "": "💬" };
    const ctx = {
      d: S.d, fr, son, lireNombre, alea, bruit,
      /* un sujet peut piloter lui-même la liste « Actions en cours » : ctx.etape(k) = k-ième action de la manip */
      etape(k) { auto = false; if (!fini) { pos = Math.max(0, Math.min(aFaire.length - 1, k)); majActions(); } },
      msg(t, type) { const m = $("#lbMsg"); if (!m) return; if (!t) { t = "Parfait ! Continue comme indiqué."; type = "ok"; } m.className = "lb-msg " + (type || ""); m.innerHTML = t; const ic = $("#lbMsgIc"); ic.textContent = ICONES[type || ""] || "💬"; ic.className = "lb-lab-ic " + (type || ""); },
      noter(res, lignes) {
        S.res = res; S.feuVert = false; $("#lbFeu").hidden = $("#lbPasser").hidden = true;
        S.notes = S.notes.filter(n => !n.startsWith("🔬")); if (res && lignes) lignes.forEach(l => S.notes.push("🔬 " + l)); majNotes();
        barre(res ? .7 : .45, res ? "Résultat noté : appelle le prof !" : "Manipulation en cours…");
        if (res) { fini = true; son("ok"); const a = $("#lbAppel"); a.classList.remove("lb-pulse"); void a.offsetWidth; a.classList.add("lb-pulse"); $("#lbSuite").classList.add("lb-pulse"); }
        else { fini = false; pos = 0; vus.clear(); auto = true; $("#lbSuite").classList.remove("lb-pulse"); }
        majActions();
      }
    };
    /* chaque nouveau geste de l'élève (un bouton pas encore utilisé) fait avancer la liste d'une étape */
    $("#lbZone").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || b.disabled || b.dataset.d || b.getAttribute("role") === "radio" || /^(tMoins|tPlus|tg)$/.test(b.id)) return;   // réglages du doseur et goutte : même action
      const cle = b.id || b.dataset.v || b.dataset.j || b.textContent.trim().slice(0, 14);
      if (/tRe|Nouvel|Recommencer/.test(cle)) return;
      if (auto && !vus.has(cle)) { const premier = !vus.size; vus.add(cle); if (!premier) avancer(); }   // le 1er geste réalise l'action en cours, les suivants font avancer
    }, true);
    /* l'élève manipule : il presse la pipette et des gouttes tombent dans l'erlenmeyer à chaque geste */
    const el = $("#lbLabEleve"), anim = cls => { el.classList.remove("presse", "aspire"); void el.offsetWidth; if (cls) el.classList.add(cls); };
    let lueur = 0;
    const gouttes = n => { if (!el.offsetWidth || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      for (let i = 0; i < n; i++) setTimeout(() => { const g = document.createElement("i"); g.className = "lb-lab-goutte"; el.appendChild(g); setTimeout(() => { g.remove(); const r = document.createElement("i"); r.className = "lb-lab-rond-eau"; el.appendChild(r); setTimeout(() => r.remove(), 600); }, 520); }, i * 160);
      lueur = Math.min(.7, lueur + .08); $("#lbLueur").style.opacity = lueur; };
    $("#lbZone").addEventListener("click", e => { const b = e.target.closest("button"); if (!b || b.disabled || b.getAttribute("role") === "radio" || b.dataset.d || b.dataset.asp || /Note|Re$|Nouvel|Recommencer|Vide|Etal|Der|Dr$|ValP|Prend/.test(b.id + b.textContent)) return; anim("presse"); gouttes(/goutte|tg/i.test(b.id + b.textContent) ? 1 : 2); });
    const surAspire = e => anim(e.detail ? "aspire" : ""); window.addEventListener("lb-aspire", surAspire);
    new MutationObserver((m, o) => { if (!document.body.contains(el)) { window.removeEventListener("lb-aspire", surAspire); o.disconnect(); } }).observe(document.body, { childList: true, subtree: true });
    $("#lbMaison").onclick = () => { if (confirm("Quitter ce TP ? Ta progression sur ce sujet sera perdue.")) location.hash = "#labo"; };
    $("#lbSuite").onclick = () => { if (S.feuVert) allerEtape(3); else appelerProf(); };
    sj.manip($("#lbZone"), ctx);
    if (window.LaboPersos && LaboPersos.mode) LaboPersos.mode();
    majActions();
    if (!$("#lbMsg").textContent) ctx.msg("Suis les actions en cours, à droite : je te dis au fur et à mesure si c'est bon !", "");
  }

  function appelerProf() {
    if (!S) return;
    if (S.etape < 2) { bulle(`Je suis là ! Mais d'abord, termine l'étape « ${esc(ETAPES[Math.max(0, S.etape - 1)])} ». ${S.etape === 0 ? "Clique sur « Commencer »." : "Si tu bloques, demande à Pr Minou 🐱."}`); return; }
    if (!S.ordreOk) { bulle(`Remets d'abord ton protocole dans l'ordre, ensuite on parlera des mesures.`); return; }
    if (!S.res) { bulle(`Tu n'as pas encore noté de résultat. Fais ta manip, puis note ta mesure : elle apparaîtra dans « Mes notes ».`); return; }
    if (S.feuVert) { bulle(`C'est déjà validé : tu peux passer aux questions !`); return; }
    S.appels++;
    bulle(`<span class="lb-reflechit">Je regarde tes mesures</span>`);
    setTimeout(() => {
      if (!S) return;
      const v = S.sj.verifier(S.res, S.d);
      if (v.ok) {
        S.feuVert = true; son("fin");
        bulle(`✅ <b>Résultats plausibles !</b> ${v.msg || ""} Tu as le feu vert : passe aux questions.`);
        $("#lbFeu").hidden = false; $("#lbPasser").hidden = false; $("#lbPasser").focus();
        const su = $("#lbSuite"); if (su) { su.setAttribute("aria-label", "Passer aux questions"); su.title = "Passer aux questions"; }
        barre(.8, "Feu vert du prof !");
        S.notes.push(`✅ Feu vert du prof (appel n° ${S.appels})`); majNotes();
      } else {
        son("ko");
        bulle(`🤔 ${v.msg} ${S.appels >= 2 ? "Courage, refais la mesure tranquillement." : ""}`);
        barre(.55, "Résultat à reprendre");
      }
    }, 900);
  }

  /* ----- étape 3 : les questions (avec les mesures de l'élève) ----- */
  function etapeQuestions() {
    bulle(`À toi de jouer : réponds aux questions en utilisant <b>tes</b> résultats.`);
    astuce(S.sj.astuces[3] || "Écris toujours l'unité, et garde un nombre de chiffres significatifs cohérent avec tes mesures.");
    $("#lbDroite").innerHTML = `<div class="lb-carte"><h3><span aria-hidden="true">📒</span> Tes résultats</h3><ul class="lb-mini">${S.notes.filter(n => n.startsWith("🔬")).map(n => `<li>${n.slice(2)}</li>`).join("")}</ul></div>`;
    /* 12 questions : celles du sujet (avec tes mesures) + des questions de cours tirées au hasard (labo/questions-plus.js) */
    const base = S.sj.questions(S.res, S.d), plus = melange((window.LaboQuestionsPlus || {})[S.sj.id] || []);
    S.qs = base.concat(plus).slice(0, Math.max(base.length, NB_QUESTIONS)).map(q => q.opts ? Object.assign({}, q, { ordre: melange(q.opts.map((o, i) => i)) }) : q);
    S.qi = 0; S.bonnes = 0; question();
  }
  function question() {
    const w = $("#lbWork"), q = S.qs[S.qi], n = S.qs.length;
    barre(.8 + .2 * S.qi / n, `Question ${S.qi + 1} sur ${n}`);
    w.innerHTML = `<div class="lb-carte lb-question"><span class="lb-tag">Question ${S.qi + 1} / ${n}</span><h2>${q.q}</h2>
      ${q.opts ? `<div class="lb-opts">${q.ordre.map(i => `<button type="button" class="lb-opt" data-i="${i}">${q.opts[i]}</button>`).join("")}</div>`
        : `<form class="lb-num" id="lbNum"><label class="lb-sr" for="lbRep">Ta réponse</label><input id="lbRep" inputmode="decimal" autocomplete="off" placeholder="Ta réponse"><span class="lb-unite">${esc(q.unite || "")}</span><button class="lb-btn" type="submit">Valider</button></form><p class="lb-petit">Virgule ou point acceptés, et l'écriture 5,0 × 10^-3 aussi.</p>`}
      <div id="lbFb"></div></div>`;
    const fin = (ok, detail) => {
      if (ok) { S.bonnes++; son("ok"); } else son("ko");
      w.querySelectorAll(".lb-opt,#lbNum button,#lbNum input").forEach(b => b.disabled = true);
      w.querySelector("#lbFb").innerHTML = `<div class="${ok ? "lb-ok" : "lb-ko"}"><b>${ok ? "Bravo !" : "Pas tout à fait."}</b> ${detail || ""}<p>${q.expl}</p></div>
        <button class="lb-btn lb-btn-vert" id="lbQSuite" type="button">${S.qi < n - 1 ? "Question suivante ›" : "Voir ma note 🏁"}</button>`;
      const b = w.querySelector("#lbQSuite"); b.focus();
      b.onclick = () => { S.qi++; if (S.qi < n) question(); else bilan(); };
    };
    if (q.opts) w.querySelectorAll(".lb-opt").forEach(b => b.onclick = () => { const ok = +b.dataset.i === q.ok; b.classList.add(ok ? "bon" : "faux"); if (!ok) w.querySelector(`.lb-opt[data-i="${q.ok}"]`).classList.add("bon"); fin(ok); });
    else {
      const inp = w.querySelector("#lbRep"); inp.focus();
      w.querySelector("#lbNum").onsubmit = e => {
        e.preventDefault(); const x = lireNombre(inp.value);
        if (isNaN(x)) { w.querySelector("#lbFb").innerHTML = `<div class="lb-ko">Écris un nombre (par exemple 0,145).</div>`; return; }
        const ok = Math.abs(x - q.num) <= Math.abs(q.num) * (q.tol || .02) + 1e-12;
        fin(ok, ok ? "" : `On attendait environ <b>${q.affiche || fr(q.num, q.dec ?? 3)} ${esc(q.unite || "")}</b>.`);
      };
    }
  }

  /* ----- la note finale ----- */
  function bilan() {
    stopChrono(); S.fini = true; majEtapes();
    const mat = Math.max(1.5, 5 - 1.5 * (S.essaisMat - 1)), ordre = Math.max(0, 3 - (S.essaisOrdre - 1)), manip = S.appels <= 1 ? 4 : S.appels === 2 ? 3 : 2;
    const ques = 8 * S.bonnes / S.qs.length, aide = -Math.min(1.5, .25 * Math.max(0, S.aides - 2)), duree = tempsPasse(), retard = duree > DUREE ? -1 : 0;
    const note = Math.max(0, Math.min(20, Math.round((mat + ordre + manip + ques + aide + retard) * 2) / 2));
    const et = note >= 16 ? 3 : note >= 12 ? 2 : note >= 8 ? 1 : 0;
    const old = LSget("labo:" + S.sj.id, null), record = !old || note > old.best;
    LSset("labo:" + S.sj.id, { best: Math.max(note, old ? old.best : 0), etoiles: Math.max(et, old ? old.etoiles : 0), fois: (old ? old.fois : 0) + 1 });
    /* compte dans l'XP du site (comme un QCM noté sur 20) */
    const k = "qcm:physique-chimie/labo-" + S.sj.id, q = LSget(k, null);
    if (!q || note > q.s) LSset(k, { s: note, n: 20 });
    barre(1, "TP terminé !");
    $("#lbAppel").hidden = true; $("#lbFeu").hidden = true; $("#lbPasser").hidden = true;
    bulle(note >= 16 ? `Excellent travail ! Tu es prêt(e) pour le jour J. 🏆` : note >= 10 ? `Bon travail ! Encore un essai pour viser les 3 étoiles ?` : `Ne te décourage pas : refais ce sujet, les valeurs changent à chaque fois.`);
    const ligne = (ic, t, p, m) => `<tr><td>${ic} ${t}</td><td><b>${fr(p, 2).replace(/,00$/, "").replace(/0$/, "")}</b>${m ? " / " + String(m).replace(".", ",") : ""}</td></tr>`;
    $("#lbWork").innerHTML = `<div class="lb-carte lb-bilan"><h2>🏁 TP terminé !</h2><p class="lb-petit">⏱️ Temps passé : ${mmss(duree)} sur 60:00</p>
      <div class="lb-note"><b>${fr(note, 1).replace(/,0$/, "")}</b><span>/20</span></div>
      <div class="lb-etoiles" role="img" aria-label="${et} étoile${et > 1 ? "s" : ""} sur 3">${[0, 1, 2].map(i => `<span class="${i < et ? "on" : ""}" style="--d:${i * .25}s">★</span>`).join("")}</div>
      ${record && old ? `<p class="lb-record">🎉 Nouveau record sur ce sujet !</p>` : ""}
      <table class="lb-detail">${ligne("🧰", "Matériel", mat, 5)}${ligne("📋", "Protocole", ordre, 3)}${ligne("🔬", "Manipulation", manip, 4)}${ligne("❓", `Questions (${S.bonnes}/${S.qs.length})`, ques, 8)}${retard ? ligne("⏱️", "Temps dépassé", retard) : ""}${aide ? ligne("🐱", `Coups de main (${S.aides})`, aide) : ""}</table>
      <div class="lb-fin-btns"><a class="lb-btn lb-btn-vert" href="#labo/${esc(S.sj.id)}" id="lbRefaire">🔁 Refaire (nouvelles valeurs)</a><a class="lb-btn" href="#labo">🧪 Autre sujet</a><a class="lb-btn lb-btn-clair" href="#physique-chimie/@ece">📘 Revoir les fiches ECE</a></div></div>`;
    $("#lbRefaire").onclick = e => { e.preventDefault(); seance(S.main, S.sj); window.scrollTo(0, 0); };
    try { window.Pedago && Pedago.fete($(".lb-bilan"), note / 20, note >= 16 ? "Labo réussi ! 🧪" : null); } catch (e) {}
  }

  /* ---------- Pr Minou, le chat du labo ---------- */
  function ouvrirChat(o) {
    const c = $("#lbChat"); if (!c) return;
    c.hidden = !o;
    if (o) { majRapide(); $("#lbChatIn").focus(); }
    else $("#lbChatBtn").focus();
  }
  function dire(qui, t) {
    const f = $("#lbChatFil"); if (!f) return;
    f.insertAdjacentHTML("beforeend", `<div class="lb-m ${qui}">${qui === "eleve" ? esc(t) : t}</div>`);
    f.scrollTop = f.scrollHeight;
  }
  const PHASE = () => !S ? "materiel" : S.etape <= 1 ? "materiel" : S.etape === 2 ? (S.ordreOk ? "manip" : "protocole") : "questions";
  function majRapide() {
    const r = $("#lbChatRapide"); if (!r) return;
    const L = { materiel: ["Quel matériel prendre ?", "C'est quoi la sécurité à avoir ?"], protocole: ["Par quoi je commence ?", "Je bloque sur l'ordre"], manip: ["Comment je fais la manip ?", "Mon résultat est refusé"], questions: ["Quelle formule utiliser ?", "Comment j'écris le résultat ?"] }[PHASE()];
    r.innerHTML = L.concat(["Comment marche le chrono ?"]).map(t => `<button type="button" class="lb-rapide">${esc(t)}</button>`).join("");
    r.querySelectorAll("button").forEach(b => b.onclick = () => { dire("eleve", b.textContent); repondre(b.textContent); });
  }
  const FAQ = [
    [/chrono|temps|minute|60/, "Tu as 60 minutes pour tout le TP, comme le jour de l'épreuve. Le chrono ne bloque rien : si tu dépasses, tu peux finir, mais tu perds 1 point."],
    [/securit|blouse|lunette|gant|protection/, "En chimie : blouse en coton fermée, lunettes de protection, et gants dès qu'on manipule un produit corrosif (acide, soude) ou toxique. Cheveux attachés ! En physique (optique, ondes), pas besoin de blouse, mais attention au laser."],
    [/pipette|preleve/, "Pour prélever un volume <b>précis</b> (10,0 mL), on utilise une pipette jaugée avec une propipette (jamais à la bouche). La pipette graduée est moins précise, l'éprouvette encore moins."],
    [/fiole|dilu/, "Une dilution se fait dans une <b>fiole jaugée</b> : on y verse le prélèvement, on complète aux 2/3, on agite, puis on ajuste au trait de jauge (bas du ménisque) et on homogénéise."],
    [/equivalence|titrage|burette|vers/, "À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques. En colorimétrie, on la repère au changement de couleur <b>persistant</b> : verse vite au début, puis goutte à goutte quand la couleur commence à apparaître."],
    [/blanc|spectro|absorbance|lambda|longueur d.onde/, "Au spectrophotomètre : règle λ au maximum d'absorption, fais le <b>blanc</b> avec une cuve d'eau distillée, puis mesure les étalons. La droite A = k × C doit passer par l'origine."],
    [/phase|oscillo|ultrason|lambda|recepteur/, "Deux signaux sont <b>en phase</b> quand leurs maximums sont alignés. Entre deux positions en phase successives, le récepteur s'est déplacé d'une longueur d'onde λ. Mesure plusieurs λ d'un coup pour être plus précis !"],
    [/lentille|nette|ecran|focale|conjugaison/, "Place la lentille à plus de f' de l'objet, puis déplace l'écran jusqu'à une image bien nette. Attention aux signes : OA est négatif (l'objet est avant la lentille)."],
    [/incertitude|chiffres? significatif|precision/, "Garde autant de chiffres significatifs que la donnée la moins précise (souvent 3). Pour réduire l'incertitude relative, on mesure une grande grandeur (par exemple 10 λ plutôt qu'une seule)."],
    [/appel|valid|feu vert|prof/, "Quand ton résultat est écrit dans « Mes notes », clique sur <b>📞 Appeler le prof</b>. S'il est plausible, tu as le feu vert pour les questions."]
  ];
  function repondre(t) {
    const ph = PHASE(), s = sans(t);
    const aides = (S && S.sj.aide && S.sj.aide[ph]) || [];
    let rep = null, compte = false;
    const veutAide = /quel|comment|bloque|refuse|commence|formule|ecri|aide|ordre|manip/.test(s) && !/chrono|securit/.test(s);
    if (veutAide && aides.length) { const i = S.aideIdx[ph] || 0; rep = aides[Math.min(i, aides.length - 1)]; S.aideIdx[ph] = i + 1; compte = true; }
    if (!rep) { const f = FAQ.find(([re]) => re.test(s)); if (f) rep = f[1]; }
    if (!rep && aides.length) { const i = S.aideIdx[ph] || 0; rep = aides[Math.min(i, aides.length - 1)]; S.aideIdx[ph] = i + 1; compte = true; }
    if (!rep) rep = "Miaou… je n'ai pas compris. Essaie avec un mot-clé : « pipette », « équivalence », « sécurité », « blanc »…";
    if (compte && S) { S.aides++; if (S.aides > 2) rep += `<small>(coup de main n° ${S.aides} : −0,25 pt)</small>`; else rep += `<small>(coup de main gratuit ${S.aides}/2)</small>`; }
    setTimeout(() => { dire("chat", rep); majRapide(); }, 350);
  }

  document.addEventListener("keydown", e => { if (e.key === "Escape" && S && $("#lbChat") && !$("#lbChat").hidden) ouvrirChat(false); });

  return { page, MAT, CATS, quitter: arreterChrono, etat: () => S };
})();
