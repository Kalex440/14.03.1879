/* =====================================================================
   Classe virtuelle : un prof animal fait cours devant une salle de 10 tables.
   - Le cours vient d'un chapitre du site, de photos du cours ou d'un PDF.
   - Les élèves entrent avec un code à 6 chiffres et leur personnage.
   - Chat de questions + bouton « Pause, j'ai une question ».
   Connexion directe entre navigateurs (WebRTC, module PeerJS) : aucun serveur ne garde
   les photos, le PDF ou les messages. Tout est en mémoire et disparaît à la fin du cours.
   ===================================================================== */
window.Classe = (function () {
  "use strict";
  const PREFIX = "c14031879-classe-", MAX = 10, MAX_PAGES = 40, MAX_CHAT = 150, MAX_PHOTOS = 20;
  let C = null;      // outils du site (donnés par app.js)
  let S = null;      // la salle en cours (en mémoire seulement)
  let R = null;      // élément racine de la page
  let prepa = null;  // cours préparé par l'hôte avant d'ouvrir la salle
  const $ = s => R && R.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const propre = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const codeTxt = c => String(c).replace(/(\d{3})(\d{3})/, "$1 $2");
  const lienInvit = code => location.origin + location.pathname + "#classe/" + code;
  const reduit = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Module de connexion (le même que « Jouer entre amis ») ---------- */
  function peerOpts() {
    const q = new URLSearchParams(location.search);
    if (q.get("peer") === "local") return { host: location.hostname, port: 9000, path: "/p", secure: false, debug: 0 };
    return { debug: 0 };
  }
  function loadPeer() {
    if (window.Peer) return Promise.resolve();
    const srcs = ["outils/peerjs/peerjs.min.js?v=1.5.4"]; // module hébergé sur le site (licence MIT)
    return new Promise((ok, ko) => {
      const essai = i => {
        if (i >= srcs.length) return ko(new Error("module"));
        const s = document.createElement("script"); s.src = srcs[i]; s.onload = () => ok(); s.onerror = () => essai(i + 1);
        document.head.appendChild(s);
      };
      essai(0);
    });
  }

  /* ---------- Préparer les pages du cours ---------- */
  /* Texte simple d'une page (pour la voix du prof et la recherche) : formules simplifiées, tableaux retirés. */
  function texteBrut(html) {
    const d = new DOMParser().parseFromString("<body>" + html + "</body>", "text/html");
    d.querySelectorAll("table, pre, svg, img").forEach(e => e.replaceWith(" "));
    d.querySelectorAll(".katex").forEach(e => {
      const a = e.querySelector("annotation"); let t = a ? a.textContent : "";
      t = t.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1 sur $2").replace(/\\(gt|lt|geq?|leq?|neq|times|infty|in|to|pi)(?![a-zA-Z])/g, (m, c) => ({ gt: " > ", lt: " < ", ge: " ≥ ", geq: " ≥ ", le: " ≤ ", leq: " ≤ ", neq: " ≠ ", times: " × ", infty: " l'infini ", in: " ∈ ", to: " → ", pi: " pi " }[c])).replace(/\\[a-zA-Z]+/g, " ").replace(/[{}^_]/g, " ");
      e.replaceWith(" " + t + " ");
    });
    return (d.body.textContent || "").replace(/\s+/g, " ").replace(/\s+([.,:;!?])/g, "$1").trim();
  }
  async function pagesChapitre(mid, cid) {
    const c = await C.chapitre(mid, cid);
    let blocs = (c.cours || "").split(/^(?=### )/m).map(b => b.trim()).filter(Boolean);
    if (blocs.length > 1 && !blocs[0].startsWith("### ") && blocs[0].length < 400) blocs = [blocs[0] + "\n\n" + blocs[1]].concat(blocs.slice(2));
    const pages = blocs.slice(0, MAX_PAGES).map(b => {
      const t = (b.match(/^### (.*)/) || [])[1];
      const html = C.md(b.replace(/^### .*\n?/, ""));
      return { titre: t ? texteBrut(C.md(t, true)) : c.titre, html, texte: texteBrut(html) };
    });
    if (!pages.length) pages.push({ titre: c.titre, html: C.md("*Le cours arrive bientôt.*"), texte: "" });
    return { titre: c.titre, pages };
  }
  /* Photo : redimensionnée et ré-enregistrée en JPEG (cela retire aussi les infos cachées, comme la position GPS). */
  async function compresser(fichier) {
    let img;
    try { img = await createImageBitmap(fichier, { imageOrientation: "from-image" }); }
    catch (e) { img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(fichier); }); }
    const k = Math.min(1, 1400 / Math.max(img.width, img.height));
    const cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
    const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/jpeg", .8);
  }
  async function pagesPhotos(fichiers, prog) {
    const l = [...fichiers].filter(f => /^image\//.test(f.type)).slice(0, MAX_PHOTOS), pages = [];
    for (let i = 0; i < l.length; i++) { prog(`Préparation de la photo ${i + 1} sur ${l.length}…`); pages.push({ titre: `Photo ${i + 1}`, img: await compresser(l[i]), texte: "" }); }
    return pages;
  }
  async function pagesPdf(fichier, prog) {
    prog("Ouverture du PDF…");
    const base = location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "");
    const pdfjs = await import(base + "outils/pdfjs/pdf.min.js");
    pdfjs.GlobalWorkerOptions.workerSrc = base + "outils/pdfjs/pdf.worker.min.js";
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await fichier.arrayBuffer()), isEvalSupported: false }).promise;
    const n = Math.min(doc.numPages, MAX_PAGES), pages = [];
    for (let i = 1; i <= n; i++) {
      prog(`Préparation de la page ${i} sur ${n}…`);
      const p = await doc.getPage(i), v1 = p.getViewport({ scale: 1 }), vp = p.getViewport({ scale: Math.min(2.5, 1400 / v1.width) });
      const cv = document.createElement("canvas"); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height);
      await p.render({ canvasContext: g, viewport: vp }).promise;
      let texte = ""; try { texte = (await p.getTextContent()).items.map(x => x.str).join(" ").replace(/\s+/g, " ").trim(); } catch (e) {}
      pages.push({ titre: `Page ${i}`, img: cv.toDataURL("image/jpeg", .82), texte });
    }
    try { doc.destroy(); } catch (e) {}
    return pages;
  }

  /* ---------- Ce que dit le prof ---------- */
  const PHRASES = ["Regardez bien cette page, prenez le temps de la lire.", "Recopiez ce qui vous semble important dans votre cahier.", "Une question ? Appuyez sur « Pause » et écrivez-la dans le chat !", "Essayez de redire cette page avec vos propres mots.", "C'est un point qui tombe souvent au bac, soyez attentifs !"];
  function phraseAuto(i) {
    const p = S.pages[i], n = S.pages.length;
    if (p.texte && p.texte.length > 30) {
      const ph = p.texte.match(/[^.!?]+[.!?]+/g) || [p.texte]; let s = "";
      for (const x of ph) { if ((s + x).length > 240) break; s += x; }
      s = (s || p.texte.slice(0, 220) + "…").trim();
      return (S.src.type === "chap" ? `« ${p.titre} ». ` : "") + s;
    }
    return `Page ${i + 1} sur ${n}. ${PHRASES[i % PHRASES.length]}`;
  }
  function parler(txt) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel(); animer(false);
    if (!S || !S.voix || !txt) return;
    const u = new SpeechSynthesisUtterance(txt.replace(/[*_$`#«»]/g, "").slice(0, 1500));
    u.lang = "fr-FR"; u.rate = 1;
    const vs = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang));
    const v = (window.Pedago && Pedago.voix()) || vs.find(v => v.localService) || vs[0]; if (v) { u.voice = v; u.lang = v.lang; } u.rate = .95;
    u.onstart = () => animer(true); u.onend = u.onerror = () => animer(false);
    speechSynthesis.speak(u);
  }
  function animer(on) { const p = $(".cv-prof"); if (p) p.classList.toggle("parle", on && !reduit()); }

  /* ---------- Page d'accueil de la classe ---------- */
  async function page(racine, ctx, arg) {
    if (window.Duel && /^duel(-|$)/.test(arg || "")) return Duel.page(racine, ctx, arg); // duels de spé (dossier duel/)
    C = ctx; R = racine;
    document.title = "Classe virtuelle · Révisions";
    document.body.classList.add("avec-fond", "cv-plage"); // même décor plage que l'accueil, derrière toute la page
    if (S) { dessinerSalle(); return; }
    const code = /^\d{6}$/.test(arg || "") ? arg : "";
    const pre = /^[a-z0-9-]+~[a-z0-9-]+$/.test(arg || "") ? arg.split("~") : null;
    const choixProf = C.store.get("classeProf", "capybara");
    R.innerHTML = `${C.fil([["Accueil", "#"], ["Classe virtuelle", ""]])}
      <h1 class="cv-h1">🏫 Classe virtuelle</h1>
      <p class="mut cv-intro">Un prof animal fait cours devant une salle de 10 tables. Tes amis entrent avec un code, et chacun peut mettre le cours en pause pour poser sa question.</p>
      ${window.Duel ? Duel.carte() : ""}
      ${window.Brawl ? Brawl.carteClasse(C.store) : ""}
      <div class="cv-entree">
        <form class="card cv-carte" id="cvOuvrir"><h2>Ouvrir une salle de cours</h2>
          <fieldset class="cv-fs"><legend>1. Choisis ton prof</legend><div class="cv-profs">${Profs.LISTE.map(k => `<label class="${k === choixProf ? "on" : ""}"><input type="radio" name="prof" value="${k}"${k === choixProf ? " checked" : ""}>${Profs.svg(k, 92)}<span>${esc(Profs.ESP[k].nom)}</span></label>`).join("")}</div></fieldset>
          <fieldset class="cv-fs"><legend>2. Choisis le cours</legend>
            <div class="cv-sources" role="radiogroup">
              <label><input type="radio" name="src" value="chap" checked> 📖 Un chapitre du site</label>
              <label><input type="radio" name="src" value="img"> 📷 Photos du cours</label>
              <label><input type="radio" name="src" value="pdf"> 📄 Un PDF</label></div>
            <div data-s="chap"><label for="cvChap" class="note">Chapitre</label><select id="cvChap"><option>Chargement…</option></select></div>
            <div data-s="img" hidden><label class="cv-depot">📷 <b>Choisir ou prendre des photos</b><br><span class="note">Jusqu'à ${MAX_PHOTOS} photos, dans l'ordre du cours.</span><input type="file" id="cvImg" accept="image/*" multiple></label></div>
            <div data-s="pdf" hidden><label class="cv-depot">📄 <b>Choisir un PDF</b><br><span class="note">Jusqu'à ${MAX_PAGES} pages.</span><input type="file" id="cvPdf" accept="application/pdf,.pdf"></label></div>
            <p class="note" id="cvFich" aria-live="polite"></p>
            <label class="note cv-case" data-s2="fich" hidden><input type="checkbox" id="cvSain"> Mes fichiers ne montrent que le cours : pas de visage, pas de nom, pas de copie notée.</label>
          </fieldset>
          <label class="note cv-case"><input type="checkbox" id="cvAgeH"> J'ai 15 ans ou plus, ou l'accord d'un parent pour utiliser la classe virtuelle.</label>
          <button class="btn" type="submit">Ouvrir la salle →</button><p class="lerr" id="cvErrH" role="alert"></p>
          <p class="note">Les photos et le PDF restent dans ton navigateur : ils sont montrés aux élèves de ta salle, puis oubliés à la fin du cours.</p></form>
        <form class="card cv-carte" id="cvRejoindre"><h2>Rejoindre une salle</h2>
          <p class="note">Entre le code que ton ami t'a donné.</p>
          <label for="cvCode" class="note">Code de la salle (6 chiffres)</label>
          <input id="cvCode" class="cv-codein" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="123 456" value="${esc(code ? codeTxt(code) : "")}">
          <p class="cv-moi">Tu entres avec ${Avatar.svg(C.avatar(), 44, "Ton personnage")} <b>${esc(C.pseudo() || "ton pseudo")}</b> <a href="#profil" class="note">changer</a></p>
          <label class="note cv-case"><input type="checkbox" id="cvAgeG"> J'ai 15 ans ou plus, ou l'accord d'un parent.</label>
          <button class="btn alt" type="submit">Entrer dans la salle</button><p class="lerr" id="cvErrG" role="alert"></p></form>
      </div>
      <div class="card note cv-info"><b>Comment ça marche ?</b> La connexion se fait directement entre vos appareils (module PeerJS). Aucun compte, aucun enregistrement : <b>le chat est effacé à la fin de chaque cours</b>. Le prof lit la page à voix haute avec la voix de ton appareil. Ici, le prof n'est pas une intelligence artificielle : c'est l'hôte de la salle (ou les autres élèves) qui répond aux questions, et le prof indique la page du cours qui en parle.</div>`;
    // Prof
    R.querySelectorAll(".cv-profs input").forEach(r => r.onchange = () => { R.querySelectorAll(".cv-profs label").forEach(l => l.classList.toggle("on", l.contains(r) && r.checked)); });
    // Source
    const majSrc = () => { const v = R.querySelector("input[name=src]:checked").value; R.querySelectorAll("[data-s]").forEach(d => d.hidden = d.dataset.s !== v); R.querySelector("[data-s2=fich]").hidden = v === "chap"; prepa = null; $("#cvFich").textContent = ""; };
    R.querySelectorAll("input[name=src]").forEach(r => r.onchange = majSrc);
    // Liste des chapitres
    remplirChapitres(pre);
    // Fichiers
    const prog = t => { $("#cvFich").textContent = t; };
    $("#cvImg").onchange = async e => { if (!e.target.files.length) return; try { prepa = { type: "img", titre: "Cours en photos", pages: await pagesPhotos(e.target.files, prog) }; prog(`✅ ${prepa.pages.length} photo(s) prête(s).`); } catch (er) { prepa = null; prog("Ces photos n'ont pas pu être lues."); } };
    $("#cvPdf").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const p = await pagesPdf(f, prog); prepa = { type: "pdf", titre: propre(f.name.replace(/\.pdf$/i, ""), 60) || "Cours en PDF", pages: p }; prog(`✅ PDF prêt : ${p.length} page(s).`); } catch (er) { prepa = null; prog("Ce PDF n'a pas pu être lu (protégé ou abîmé ?)."); } };
    $("#cvOuvrir").onsubmit = e => { e.preventDefault(); ouvrirSalle(); };
    $("#cvRejoindre").onsubmit = e => { e.preventDefault(); rejoindre(); };
    if (code) $("#cvAgeG").focus();
  }
  async function remplirChapitres(pre) {
    const sel = $("#cvChap"); if (!sel) return;
    const groupes = await Promise.all(C.MATIERES.map(async m => {
      const ids = await C.listeChapitres(m.id);
      const chaps = (await Promise.all(ids.map(async id => { try { const c = await C.chapitre(m.id, id); return c.type === "presentation" ? null : { id, titre: c.titre }; } catch (e) { return null; } }))).filter(Boolean);
      return { m, chaps };
    }));
    if (!R.contains(sel)) return;
    sel.innerHTML = groupes.filter(g => g.chaps.length).map(g => `<optgroup label="${esc(g.m.icone + " " + g.m.nom)}">${g.chaps.map(c => `<option value="${esc(g.m.id + "~" + c.id)}">${esc(c.titre)}</option>`).join("")}</optgroup>`).join("");
    if (pre) sel.value = pre.join("~");
  }

  /* ======================= HÔTE ======================= */
  async function ouvrirSalle() {
    const err = t => { $("#cvErrH").textContent = t; };
    const prof = (R.querySelector("input[name=prof]:checked") || {}).value || "capybara";
    const type = R.querySelector("input[name=src]:checked").value;
    if (!$("#cvAgeH").checked) return err("Coche la case : 15 ans ou plus, ou accord d'un parent.");
    let src, titre, pages;
    try {
      if (type === "chap") {
        const v = $("#cvChap").value || ""; const [mid, cid] = v.split("~");
        if (!mid || !cid) return err("Choisis un chapitre.");
        const r = await pagesChapitre(mid, cid); src = { type, mid, cid }; titre = r.titre; pages = r.pages;
      } else {
        if (!prepa || prepa.type !== type || !prepa.pages.length) return err(type === "pdf" ? "Choisis un PDF." : "Choisis au moins une photo.");
        if (!$("#cvSain").checked) return err("Vérifie tes fichiers puis coche la case : pas de visage, pas de nom.");
        src = { type: "img" }; titre = prepa.titre; pages = prepa.pages;
      }
    } catch (e) { return err("Le cours n'a pas pu être préparé."); }
    C.store.set("classeProf", prof);
    err(""); $("#cvErrH").textContent = "Ouverture de la salle…";
    try { await loadPeer(); } catch (e) { return err("Le module de connexion n'a pas pu être chargé. Vérifie ta connexion internet."); }
    const moi = { id: "hote", nom: propre(C.pseudo(), 20) || "Hôte", av: C.avatar(), main: false, hote: true };
    const ouvrir = essai => {
      const code = String(Math.floor(100000 + Math.random() * 900000));
      const peer = new Peer(PREFIX + code, peerOpts());
      peer.on("open", () => {
        S = { role: "hote", peer, code, prof, titre, src, pages, i: 0, bulle: "", sieges: [moi], chat: [], voix: true, pause: null, moi: "hote" };
        prepa = null; S.bulle = phraseAuto(0);
        history.replaceState(null, "", "#classe");
        dessinerSalle(); parler(S.bulle);
        ajouterChat({ sys: true, txt: `Salle ouverte. Donne le code ${codeTxt(code)} à tes amis.` });
      });
      peer.on("error", e => {
        if (e.type === "unavailable-id" && essai < 5) { peer.destroy(); ouvrir(essai + 1); }
        else if (!S) err("Connexion au service impossible (" + e.type + "). Réessaie dans un instant.");
      });
      peer.on("connection", conn => {
        conn.on("data", d => hoteRecoit(conn, d));
        conn.on("close", () => depart(conn.peer));
      });
    };
    ouvrir(0);
  }
  const siegeDe = conn => S && S.sieges.find(s => s.conn === conn);
  function envoyer(s, msg) { if (s.id === "hote") return; try { if (s.conn && s.conn.open) s.conn.send(msg); } catch (e) {} }
  function diffuser(msg) { if (S) S.sieges.forEach(s => envoyer(s, msg)); }
  function etat() { return { t: "etat", code: S.code, prof: S.prof, titre: S.titre, src: S.src.type === "chap" ? S.src : { type: "img" }, n: S.pages.length, pause: S.pause, sieges: S.sieges.map(s => ({ nom: s.nom, av: s.av, main: s.main, hote: !!s.hote })) }; }
  function envoyerPage(s) {
    if (s.hote) return;
    const m = { t: "page", i: S.i, bulle: S.bulle, titreP: S.pages[S.i].titre };
    if (S.src.type !== "chap" && !s.vus.has(S.i)) { m.img = S.pages[S.i].img; s.vus.add(S.i); }
    envoyer(s, m);
  }
  function hoteRecoit(conn, d) {
    if (!S || S.role !== "hote" || !d || typeof d !== "object") return;
    if (d.t === "entrer") {
      if (siegeDe(conn)) return;
      if (S.sieges.length >= MAX) { try { conn.send({ t: "refus", why: "La salle est pleine (10 places)." }); } catch (e) {} setTimeout(() => conn.close(), 600); return; }
      let nom = propre(d.nom, 20) || "Élève"; const base = nom; let k = 2;
      while (S.sieges.some(s => norm(s.nom) === norm(nom))) nom = base.slice(0, 17) + " " + k++;
      const av = Avatar.valide(Avatar.normalise(d.av)) ? Avatar.normalise(d.av) : Avatar.defaut();
      const s = { id: conn.peer, nom, av, main: false, conn, vus: new Set(), dernier: 0 };
      S.sieges.push(s);
      envoyer(s, Object.assign(etat(), { moi: nom }));
      envoyerPage(s);
      diffuser(etat()); dessinerSieges(); majEntete();
      ajouterChat({ sys: true, txt: `${nom} s'est assis(e) dans la salle.` });
      return;
    }
    const s = siegeDe(conn); if (!s) return;
    if (d.t === "q") {
      const now = Date.now(); if (now - s.dernier < 1500) return; s.dernier = now;
      const txt = propre(d.txt, 300); if (!txt) return;
      ajouterChat({ de: s.nom, av: s.av, txt }); indice(txt, s.nom);
    }
    if (d.t === "main") { s.main = !!d.on; diffuser(etat()); dessinerSieges(); }
    if (d.t === "pause") mettrePause(d.on ? s.nom : null);
  }
  function depart(id) {
    if (!S || S.role !== "hote") return;
    const s = S.sieges.find(x => x.id === id); if (!s) return;
    S.sieges = S.sieges.filter(x => x !== s);
    if (S.pause && S.pause === s.nom) S.pause = null;
    diffuser(etat()); dessinerSieges(); majEntete(); majPause();
    ajouterChat({ sys: true, txt: `${s.nom} a quitté la salle.` });
  }
  function allerPage(i) {
    if (!S || S.role !== "hote") return;
    S.i = Math.max(0, Math.min(S.pages.length - 1, i)); S.bulle = phraseAuto(S.i);
    S.sieges.forEach(envoyerPage); afficherPage(); if (!S.pause) parler(S.bulle);
  }
  function faireParler(txt) {
    if (!S || S.role !== "hote") return;
    S.bulle = propre(txt, 400) || phraseAuto(S.i);
    diffuser({ t: "bulle", bulle: S.bulle }); majBulle(); parler(S.bulle);
  }
  function mettrePause(nom) {
    if (!S || S.role !== "hote") return;
    S.pause = nom || null;
    diffuser(etat()); majPause();
    if (S.pause && pauseHote()) { parler("Petite pause !"); ajouterChat({ sys: true, txt: "⏸ Cours en pause." }); }
    else if (S.pause) { parler(`Je t'écoute, ${S.pause} ! Écris ta question dans le chat.`); ajouterChat({ sys: true, txt: `⏸ Cours en pause : ${S.pause} a une question.` }); }
    else ajouterChat({ sys: true, txt: "▶ Le cours reprend." });
  }
  function exclure(nom) {
    const s = S && S.sieges.find(x => x.nom === nom && !x.hote); if (!s) return;
    envoyer(s, { t: "refus", why: "L'hôte t'a fait sortir de la salle." }); setTimeout(() => { try { s.conn.close(); } catch (e) {} depart(s.id); }, 400);
  }
  /* Le prof indique la page du cours qui parle de la question (recherche de mots, sans IA). */
  const VIDES = new Set("quand comment pourquoi est-ce quelle quelles quels cette celle celui comme avoir faire alors aussi entre encore autre autres votre notre leurs leur dans depuis avant apres apres sans pour parce peut-etre exemple explique expliquer comprends comprend comprendre question monsieur madame".split(" "));
  function indice(q) {
    const mots = norm(q).split(/[^a-z0-9]+/).filter(w => w.length >= 5 && !VIDES.has(w));
    if (!mots.length) return;
    let best = -1, sc = 0;
    S.pages.forEach((p, i) => { const t = norm(p.titre + " " + p.texte); const n = mots.filter(w => t.includes(w)).length; if (n > sc || (n === sc && i === S.i && n)) { sc = n; best = i; } });
    if (best < 0) return;
    const p = S.pages[best];
    ajouterChat({ prof: true, auto: true, txt: best === S.i ? `Bonne question ! La page qu'on regarde (${best + 1}) en parle : relis-la bien. On te répond dans le chat.` : `Bonne question ! Regarde la page ${best + 1}${p.titre && !/^(page|photo) \d+$/i.test(p.titre) ? ` (« ${p.titre} »)` : ""} : elle en parle. On te répond dans le chat.` });
  }
  function terminer() {
    if (!S) return;
    if (S.role === "hote") { diffuser({ t: "fin" }); const p = S.peer; setTimeout(() => { try { p.destroy(); } catch (e) {} }, 500); }
    else { try { S.peer.destroy(); } catch (e) {} }
    finCours(S.role === "hote" ? "Tu as terminé le cours." : "Tu as quitté la salle.");
  }

  /* ======================= INVITÉ ======================= */
  async function rejoindre() {
    const err = t => { $("#cvErrG").textContent = t; };
    const code = ($("#cvCode").value || "").replace(/\D/g, "");
    if (code.length !== 6) return err("Le code fait 6 chiffres.");
    if (!$("#cvAgeG").checked) return err("Coche la case : 15 ans ou plus, ou accord d'un parent.");
    err(""); $("#cvErrG").textContent = "Connexion à la salle…";
    try { await loadPeer(); } catch (e) { return err("Le module de connexion n'a pas pu être chargé. Vérifie ta connexion internet."); }
    const peer = new Peer(undefined, peerOpts());
    const G = { role: "invite", peer, code, nom: propre(C.pseudo(), 20) || "Élève", cache: {}, voix: true, chat: [], pages: null, i: 0, bulle: "", sieges: [], pause: null };
    let ok = false;
    const echec = t => { if (!ok) { try { peer.destroy(); } catch (e) {} if ($("#cvErrG")) err(t); } };
    const minuterie = setTimeout(() => echec("Salle introuvable. Vérifie le code ou demande-le à nouveau."), 15000);
    peer.on("error", e => { clearTimeout(minuterie); echec(e.type === "peer-unavailable" ? "Salle introuvable : le cours est peut-être terminé." : "Connexion impossible (" + e.type + ")."); });
    peer.on("open", () => {
      const conn = peer.connect(PREFIX + code, { reliable: true });
      conn.on("open", () => { clearTimeout(minuterie); G.conn = conn; conn.send({ t: "entrer", nom: G.nom, av: C.avatar() }); });
      conn.on("data", d => inviteRecoit(G, d));
      conn.on("close", () => { if (S === G) finCours("Le cours est terminé : l'hôte a fermé la salle."); });
      G.onFirst = () => { ok = true; };
    });
  }
  async function inviteRecoit(G, d) {
    if (!d || typeof d !== "object") return;
    if (d.t === "refus") { const why = propre(d.why, 120); if (S === G) finCours(why); else { try { G.peer.destroy(); } catch (e) {} if ($("#cvErrG")) $("#cvErrG").textContent = why; } return; }
    if (d.t === "etat") {
      if (!Profs.ESP[d.prof]) return;
      const n = Math.max(1, Math.min(MAX_PAGES, d.n | 0));
      if (S !== G) {
        if (d.src && d.src.type === "chap") {
          const mid = String(d.src.mid || ""), cid = String(d.src.cid || "");
          if (!/^[a-z0-9-]+$/.test(mid) || !/^[a-z0-9-]+$/.test(cid) || !C.MATIERES.some(m => m.id === mid)) return;
          try { const r = await pagesChapitre(mid, cid); G.pages = r.pages; G.src = { type: "chap", mid, cid }; } catch (e) { return; }
        } else { G.src = { type: "img" }; G.pages = Array.from({ length: n }, (_, i) => ({ titre: `Page ${i + 1}`, img: "", texte: "" })); }
        G.onFirst && G.onFirst();
        S = G; history.replaceState(null, "", "#classe");
      }
      G.prof = d.prof; G.titre = propre(d.titre, 80); G.code = String(d.code).replace(/\D/g, "").slice(0, 6);
      if (d.moi) G.moi = propre(d.moi, 20);
      G.sieges = (Array.isArray(d.sieges) ? d.sieges : []).slice(0, MAX).map(s => ({ nom: propre(s.nom, 20), av: s.av, main: !!s.main, hote: !!s.hote }));
      const avant = G.pause; G.pause = d.pause ? propre(d.pause, 20) : null;
      if (!$(".cv-salle")) dessinerSalle(); else { dessinerSieges(); majEntete(); majPause(); }
      if (G.pause && G.pause !== avant) parler(pauseHote() ? "Petite pause !" : `Je t'écoute, ${G.pause} ! Écris ta question dans le chat.`);
      return;
    }
    if (S !== G) return;
    if (d.t === "page") {
      const i = d.i | 0; if (i < 0 || i >= G.pages.length) return;
      if (typeof d.img === "string" && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(d.img) && d.img.length < 6e6) G.cache[i] = d.img;
      if (G.src.type !== "chap") { G.pages[i].img = G.cache[i] || ""; G.pages[i].titre = propre(d.titreP, 60) || `Page ${i + 1}`; }
      G.i = i; G.bulle = propre(d.bulle, 400);
      afficherPage(); if (!G.pause) parler(G.bulle);
    }
    if (d.t === "bulle") { G.bulle = propre(d.bulle, 400); majBulle(); parler(G.bulle); }
    if (d.t === "chat" && d.m) ajouterChat(d.m, true);
    if (d.t === "fin") finCours("Le cours est terminé !");
  }

  /* ======================= AFFICHAGE (hôte et invités) ======================= */
  function dessinerSalle() {
    if (!S || !R) return;
    const hote = S.role === "hote", e = Profs.ESP[S.prof];
    R.innerHTML = `<div class="cv-salle${hote ? " est-hote" : ""}">
      <div class="cv-barre"><h1 class="cv-titre">🏫 <span id="cvTitre"></span></h1>
        <button class="cv-pill" id="cvCopier" title="Copier le lien d'invitation">Code : <b id="cvCodeAff"></b></button>
        <span class="cv-pill" id="cvNb"></span>
        <button class="btn cv-voix" id="cvVoix" aria-pressed="true">🔊 Voix</button>
        <button class="btn cv-rouge" id="cvFin">${hote ? "Fin du cours" : "Quitter"}</button></div>
      <p class="note cv-copie" id="cvCopie" aria-live="polite"></p>
      <div class="cv-grille"><div class="cv-classe">
        <div class="cv-pause" id="cvPause" hidden role="status"></div>
        <div class="cv-mur">
          <div class="cv-tableau"><div class="cv-page" id="cvPage" tabindex="0" title="Cliquer pour agrandir"></div>
            <div class="cv-nav">${hote ? `<button class="cv-lien" id="cvPrec">◀ Précédente</button>` : "<span></span>"}<span id="cvNum"></span>${hote ? `<button class="cv-lien" id="cvSuiv">Suivante ▶</button>` : "<span></span>"}</div></div>
          <div class="cv-prof"><div class="cv-bulle" aria-live="polite"><span id="cvBulle"></span><button class="cv-lien cv-reecoute" id="cvReec" aria-label="Réécouter le prof">🔊</button></div>${Profs.svg(S.prof, 190, "montre")}<span class="cv-nomprof">${esc(e.nom)}</span></div>
        </div>
        ${hote ? `<div class="cv-hote"><label for="cvDit" class="note">Ce que dit ${esc(e.nom)} (lu à voix haute chez tout le monde)</label>
          <div class="cv-ligne"><textarea id="cvDit" rows="2" maxlength="400" placeholder="Ex. : Retenez bien la définition encadrée !"></textarea><button class="btn" id="cvDire">Faire parler</button></div>
          <div class="cv-ligne"><button class="btn alt" id="cvLire">📖 Lire toute la page</button><button class="btn alt" id="cvPauseH">⏸ Pause</button></div></div>` : ""}
        <div class="cv-rangs" id="cvRangs" aria-label="Les 10 places de la salle"></div>
      </div>
      <aside class="cv-chat"><h2>💬 Questions au prof</h2><p class="cv-aide">Ce chat est effacé à la fin du cours. Pas d'infos personnelles.</p>
        <div class="cv-actions">${hote ? "" : `<button class="btn cv-pausebtn" id="cvPauseG">✋ Pause, j'ai une question</button><button class="btn alt" id="cvMain" aria-pressed="false">🙋 Lever la main</button>`}</div>
        <div class="cv-msgs" id="cvMsgs" role="log" aria-live="polite"></div>
        <form class="cv-saisie" id="cvForm">${hote ? `<label class="note cv-commeprof"><input type="checkbox" id="cvCommeProf" checked> Répondre en tant que ${esc(e.nom)}</label>` : ""}
          <div class="cv-ligne"><input id="cvTxt" maxlength="300" autocomplete="off" placeholder="${hote ? "Réponds ou écris un message…" : "Pose ta question au prof…"}" aria-label="Ton message"><button class="btn" type="submit">Envoyer</button></div></form>
      </aside></div></div>`;
    majEntete(); dessinerSieges(); afficherPage(); majPause();
    S.chat.forEach(m => dessinerMsg(m));
    $("#cvVoix").onclick = () => { S.voix = !S.voix; $("#cvVoix").setAttribute("aria-pressed", S.voix); $("#cvVoix").textContent = S.voix ? "🔊 Voix" : "🔇 Voix"; if (!S.voix) parler(""); };
    $("#cvReec").onclick = () => { const v = S.voix; S.voix = true; parler(S.bulle); S.voix = v; };
    $("#cvFin").onclick = () => { const b = $("#cvFin"); if (b.dataset.sur) return terminer(); b.dataset.sur = 1; b.textContent = hote ? "Sûr ? Terminer" : "Sûr ? Quitter"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sur; b.textContent = hote ? "Fin du cours" : "Quitter"; } }, 4000); };
    $("#cvCopier").onclick = async () => { try { await navigator.clipboard.writeText(lienInvit(S.code)); $("#cvCopie").textContent = "Lien d'invitation copié : envoie-le à tes amis."; } catch (e) { $("#cvCopie").textContent = "Lien d'invitation : " + lienInvit(S.code); } };
    $("#cvPage").onclick = () => $("#cvPage").classList.toggle("zoom");
    $("#cvPage").onkeydown = ev => { if (ev.key === "Enter" || ev.key === "Escape") $("#cvPage").classList.toggle("zoom", ev.key === "Enter" && !$("#cvPage").classList.contains("zoom")); };
    if (hote) {
      $("#cvPrec").onclick = () => allerPage(S.i - 1); $("#cvSuiv").onclick = () => allerPage(S.i + 1);
      $("#cvDire").onclick = () => { faireParler($("#cvDit").value); $("#cvDit").value = ""; };
      $("#cvLire").onclick = () => { const p = S.pages[S.i]; faireParler((p.texte || "").slice(0, 400) || phraseAuto(S.i)); };
      $("#cvPauseH").onclick = () => mettrePause(S.pause ? null : S.sieges[0].nom);
    } else {
      $("#cvPauseG").onclick = () => { const on = S.pause !== S.moi; S.conn.send({ t: "pause", on }); if (on) $("#cvTxt").focus(); };
      $("#cvMain").onclick = () => { const on = $("#cvMain").getAttribute("aria-pressed") !== "true"; $("#cvMain").setAttribute("aria-pressed", on); S.conn.send({ t: "main", on }); };
    }
    $("#cvForm").onsubmit = ev => {
      ev.preventDefault(); const txt = propre($("#cvTxt").value, 300); if (!txt) return; $("#cvTxt").value = "";
      if (hote) { const cp = $("#cvCommeProf").checked; ajouterChat(cp ? { prof: true, par: S.sieges[0].nom, txt } : { de: S.sieges[0].nom, av: S.sieges[0].av, txt }); }
      else S.conn.send({ t: "q", txt });
    };
  }
  function majEntete() {
    if (!$("#cvTitre")) return;
    $("#cvTitre").textContent = S.titre; $("#cvCodeAff").textContent = codeTxt(S.code);
    $("#cvNb").textContent = `👥 ${S.sieges.length} / ${MAX}`;
  }
  function dessinerSieges() {
    const r = $("#cvRangs"); if (!r) return;
    const hote = S.role === "hote";
    r.innerHTML = Array.from({ length: MAX }, (_, i) => {
      const s = S.sieges[i];
      if (!s) return `<div class="cv-place vide"><div class="cv-chaise"></div><div class="cv-table"></div><div class="cv-pseudo">place libre</div></div>`;
      const pause = S.pause && S.pause === s.nom && !s.hote;
      return `<div class="cv-place${pause ? " parle" : ""}"><div class="cv-chaise"></div><div class="cv-av">${Avatar.svg(s.av, 68, esc(s.nom))}</div><div class="cv-table"></div>
        <div class="cv-pseudo">${esc(s.nom)}${s.hote ? " (hôte)" : ""}</div>${s.main || pause ? `<span class="cv-main" aria-label="main levée">✋</span>` : ""}
        ${hote && !s.hote ? `<button class="cv-x" data-nom="${esc(s.nom)}" aria-label="Faire sortir ${esc(s.nom)}">×</button>` : ""}</div>`;
    }).join("");
    r.querySelectorAll(".cv-x").forEach(b => b.onclick = () => { if (b.dataset.sur) return exclure(b.dataset.nom); b.dataset.sur = 1; b.textContent = "Sortir ?"; });
  }
  function afficherPage() {
    const el = $("#cvPage"); if (!el || !S.pages) return;
    const p = S.pages[S.i] || {};
    if (S.src.type === "chap") el.innerHTML = `<h3>${esc(p.titre)}</h3><div class="cours">${p.html || ""}</div>`;
    else { el.innerHTML = p.img ? `<img alt="${esc(p.titre)} du cours">` : `<p class="note">Chargement de la page…</p>`; if (p.img) el.querySelector("img").src = p.img; }
    el.scrollTop = 0;
    $("#cvNum").textContent = `Page ${S.i + 1} / ${S.pages.length}`;
    if (S.role === "hote") { $("#cvPrec").disabled = S.i === 0; $("#cvSuiv").disabled = S.i >= S.pages.length - 1; }
    majBulle();
  }
  function majBulle() { const b = $("#cvBulle"); if (b) b.textContent = S.bulle; }
  function majPause() {
    const z = $("#cvPause"); if (!z) return;
    z.hidden = !S.pause; z.textContent = S.pause ? (pauseHote() ? "⏸ Cours en pause." : `⏸ Cours en pause : ${S.pause} pose une question.`) + `${S.role === "hote" ? " Réponds dans le chat, puis reprends le cours." : ""}` : "";
    const h = $("#cvPauseH"); if (h) h.textContent = S.pause ? "▶ Reprendre le cours" : "⏸ Pause";
    const g = $("#cvPauseG"); if (g) g.textContent = S.pause === S.moi ? "▶ J'ai fini, reprendre" : "✋ Pause, j'ai une question";
    if (S.pause) { if ("speechSynthesis" in window) speechSynthesis.cancel(); animer(false); }
    dessinerSieges();
  }
  const pauseHote = () => !!S && !!S.pause && S.sieges.some(s => s.hote && s.nom === S.pause);
  function ajouterChat(m, recu) {
    if (!S) return;
    const msg = { de: propre(m.de, 20), av: m.av, txt: propre(m.txt, 400), prof: !!m.prof, auto: !!m.auto, par: propre(m.par, 20), sys: !!m.sys };
    if (!msg.txt) return;
    S.chat.push(msg); if (S.chat.length > MAX_CHAT) S.chat.shift();
    if (!recu && S.role === "hote") diffuser({ t: "chat", m: msg });
    dessinerMsg(msg);
  }
  function dessinerMsg(m) {
    const box = $("#cvMsgs"); if (!box) return;
    const d = document.createElement("div"), e = Profs.ESP[S.prof];
    if (m.sys) { d.className = "cv-m sys"; d.textContent = m.txt; }
    else {
      d.className = "cv-m" + (m.prof ? " pr" : "");
      d.innerHTML = `<span class="cv-ic">${m.prof ? Profs.svg(S.prof, 34) : Avatar.svg(m.av, 34, "")}</span><div class="cv-t"><b></b><span></span></div>`;
      d.querySelector("b").textContent = m.prof ? `${e.nom}${m.auto ? " · réponse automatique" : m.par ? ` · écrit par ${m.par}` : ""}` : m.de;
      d.querySelector("span:last-child").textContent = m.txt;
    }
    box.appendChild(d); while (box.children.length > MAX_CHAT) box.removeChild(box.firstChild);
    box.scrollTop = box.scrollHeight;
  }
  function finCours(raison) {
    if (!S) return;
    const src = S.src, prof = S.prof;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    S.chat.length = 0; S.pages = null; S.cache = null; S = null; // tout est oublié
    if (!R || !R.isConnected || !location.hash.startsWith("#classe")) return;
    const qcm = src && src.type === "chap" ? `<a class="btn" href="#${esc(src.mid)}/${esc(src.cid)}/qcm">Faire le QCM du chapitre</a> ` : "";
    R.innerHTML = `<div class="card cv-fin">${Profs.svg(prof, 130)}<h1>${esc(raison)}</h1>
      <p>Le chat a été <b>effacé</b>. Les photos et le PDF ne sont gardés nulle part.</p>
      <p>${qcm}<a class="btn alt" href="#classe" id="cvRetour">Retour à la classe</a></p></div>`;
    const b = R.querySelector("#cvRetour"); b.onclick = ev => { ev.preventDefault(); page(R, C, ""); };
  }
  /* Quitter la page de la classe = quitter la salle (l'hôte termine le cours pour tout le monde). */
  function quitter() { if (S) terminer(); }
  window.addEventListener("pagehide", () => { if (S && S.role === "hote") diffuser({ t: "fin" }); });
  return { page, quitter, actif: () => !!S };
})();
