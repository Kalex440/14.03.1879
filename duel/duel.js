/* =====================================================================
   Duel de spé (rubrique « Classe ») : deux élèves de la même spécialité, 15 questions chronométrées.
   - « Trouver un adversaire » : on rejoint l'élève qui attend déjà dans la file de la spé, sinon on attend.
   - « Défier un ami » : code à 6 chiffres ou lien d'invitation.
   Connexion directe entre navigateurs (PeerJS), comme la classe virtuelle : aucun serveur ne garde les parties.
   Les questions viennent des QCM du site ; seuls leurs numéros circulent entre les deux appareils.
   Le bilan (victoires, cote) reste dans le stockage local de l'appareil.
   ===================================================================== */
window.Duel = (function () {
  "use strict";
  const PREFIX = "c14031879-duel-", SPES = ["maths", "physique-chimie", "svt"];
  const NB = 15, DUREE = 40, PAUSE = 12, FILES = 3, VERSION = 1, SILENCE = 15000;
  let C = null, R = null, D = null; // outils du site, élément racine, duel en cours
  const $ = s => R && R.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const propre = (s, n) => (typeof s === "string" ? s : "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  const codeTxt = c => String(c).replace(/(\d{3})(\d{3})/, "$1 $2");
  const melanger = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const spe = id => C.MATIERES.find(m => m.id === id);
  const sec = ms => (ms / 1000).toFixed(1).replace(".", ",") + " s";
  const lien = d => location.origin + location.pathname + "#classe/duel-" + d.code;

  /* ---------- Questions : QCM des chapitres de la spé (une seule bonne réponse) ---------- */
  async function banque(mid) {
    const ids = await C.listeChapitres(mid), b = {};
    await Promise.all(ids.map(async id => { try { const c = await C.chapitre(mid, id); if (c.type !== "presentation" && c.qcm.length) b[id] = c; } catch (e) {} }));
    return b;
  }
  /* Tirage équilibré : on passe d'un chapitre à l'autre pour couvrir le programme. */
  function tirer(b) {
    const tas = melanger(Object.keys(b)).map(id => ({ id, l: melanger(b[id].qcm.map((q, i) => i).filter(i => b[id].qcm[i].o.filter(o => o.ok).length === 1)) }));
    const out = [];
    while (out.length < NB && tas.some(t => t.l.length)) for (const t of tas) { if (out.length < NB && t.l.length) { const i = t.l.pop(); out.push([t.id, i, melanger(b[t.id].qcm[i].o.map((o, k) => k))]); } }
    return melanger(out);
  }
  /* Retrouve les questions à partir des numéros reçus ; null si quelque chose ne colle pas. */
  function monter(b, refs) {
    if (!Array.isArray(refs) || refs.length !== NB) return null;
    const qs = [];
    for (const r of refs) {
      const [cid, i, ordre] = Array.isArray(r) ? r : [], ch = Object.prototype.hasOwnProperty.call(b, cid) ? b[cid] : null, q = ch && ch.qcm[i];
      if (!q || !Number.isInteger(i) || !Array.isArray(ordre) || !ordre.every(Number.isInteger) || ordre.length !== q.o.length || new Set(ordre).size !== q.o.length || !ordre.every(k => q.o[k])) return null;
      qs.push({ q: q.q, o: ordre.map(k => q.o[k].t), a: ordre.findIndex(k => q.o[k].ok), e: q.e, cid, chap: ch.titre });
    }
    return qs;
  }
  const empreinte = qs => { let h = 5381; for (const c of qs.map(q => q.q + "|" + q.o.join("|") + "|" + q.a).join("§")) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h; };

  /* ---------- Bilan gardé sur l'appareil ---------- */
  const bilan = mid => { const x = (C.store.get("duels", {}) || {})[mid] || {}, n = k => Math.max(0, Math.round(+x[k]) || 0); return { v: n("v"), d: n("d"), n: n("n"), cote: n("cote") || 1200 }; };
  function noter(mid, res, coteLui) {
    const t = C.store.get("duels", {}) || {}, b = bilan(mid), joues = b.v + b.d + b.n, avant = b.cote;
    const attendu = 1 / (1 + Math.pow(10, (coteLui - avant) / 400));
    b.cote = Math.max(100, Math.round(avant + (joues < 20 ? 40 : 16) * (res - attendu)));
    b[res === 1 ? "v" : res === 0 ? "d" : "n"]++; t[mid] = b; C.store.set("duels", t);
    return { cote: b.cote, ecart: b.cote - avant };
  }
  const bilanTxt = mid => { const b = bilan(mid); return `Cote ${b.cote} · ${b.v} V · ${b.d} D${b.n ? ` · ${b.n} N` : ""}`; };

  /* ---------- Module de connexion (le même que la classe virtuelle) ---------- */
  function peerOpts() { return new URLSearchParams(location.search).get("peer") === "local" ? { host: location.hostname, port: 9000, path: "/p", secure: false, debug: 0 } : { debug: 0 }; }
  function loadPeer() {
    if (window.Peer) return Promise.resolve();
    return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "outils/peerjs/peerjs.min.js?v=1.5.4"; s.onload = () => ok(); s.onerror = () => ko(new Error("module")); document.head.appendChild(s); });
  }

  /* ---------- Carte sur la page Classe + page d'accueil du duel ---------- */
  const carte = () => `<a class="card du-invite" href="#classe/duel"><span class="du-ic" aria-hidden="true">⚔️</span><span><b>Duel de spé</b><br>Affronte un élève de ta spécialité : ${NB} questions, le plus de bonnes réponses gagne.</span><span class="btn">Jouer</span></a>`;

  function page(racine, ctx, arg) {
    C = ctx; R = racine;
    document.title = "Duel de spé · Révisions";
    document.body.classList.add("avec-fond", "cv-plage");
    const code = (/^duel-(\d{6})$/.exec(arg || "") || [])[1] || "";
    accueil(code);
  }
  function accueil(code, msg) {
    const spes = SPES.map(spe).filter(Boolean), choix = C.store.get("spe", "");
    R.innerHTML = `${C.fil([["Accueil", "#"], ["Classe", "#classe"], ["Duel de spé", ""]])}
      <h1 class="cv-h1">⚔️ Duel de spé</h1><br>
      <p class="mut cv-intro">Deux élèves, la même spécialité, ${NB} questions. Le plus de bonnes réponses gagne ; à égalité, c'est le plus rapide sur ses bonnes réponses.</p>
      ${msg ? `<div class="card du-msg" role="alert">${esc(msg)}</div>` : ""}
      <div class="card du-carte">
        <p class="cv-moi">Tu joues avec ${Avatar.svg(C.avatar(), 44, "Ton personnage")} <b>${esc(C.pseudo() || "Élève")}</b> <a href="#profil" class="note">changer</a></p>
        <label class="note cv-case"><input type="checkbox" id="duAge"> J'ai 15 ans ou plus, ou l'accord d'un parent pour jouer en ligne.</label>
        <p class="lerr" id="duErr" role="alert"></p>
        ${code ? `<div class="du-recu"><h2>On t'a lancé un défi !</h2><p>Salle ${codeTxt(code)}</p><button class="btn" id="duAccepte">Relever le défi</button></div>` : ""}
        <fieldset class="cv-fs"><legend>${code ? "Ou lance ton propre duel : choisis" : "Choisis"} ta spécialité</legend>
          <div class="du-spes">${spes.map(m => `<label><input type="radio" name="duSpe" value="${esc(m.id)}"${m.id === choix ? " checked" : ""}><span class="du-spe"><span class="du-ic" aria-hidden="true">${esc(m.icone)}</span><b>${esc(m.nom)}</b><small>${bilanTxt(m.id)}</small></span></label>`).join("")}</div></fieldset>
        <div class="du-boutons"><button class="btn" id="duFile">🔎 Trouver un adversaire</button><button class="btn alt" id="duAmi">🔗 Défier un ami</button></div>
        <form class="du-code" id="duForm"><label for="duCode">Tu as reçu un code ?</label>
          <span><input id="duCode" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="123 456"><button class="btn alt" type="submit">Rejoindre</button></span></form>
      </div>
      <p class="card note">La connexion se fait directement entre vos deux appareils. Ton adversaire voit ton pseudo, ton personnage, ta cote et tes réponses, et son appareil reçoit ton adresse IP. Il n'y a pas de chat, et ton bilan reste sur ton appareil. <a href="#mentions">En savoir plus</a></p>`;
    const pret = besoinSpe => {
      const m = (R.querySelector("input[name=duSpe]:checked") || {}).value;
      if (!$("#duAge").checked) { erreur("Coche d'abord la case : 15 ans ou plus, ou accord d'un parent."); $("#duAge").focus(); return null; }
      if (besoinSpe && !m) { erreur("Choisis ta spécialité."); return null; }
      if (besoinSpe) C.store.set("spe", m);
      return m || true;
    };
    $("#duFile").onclick = () => { const m = pret(true); if (m) chercher(m); };
    $("#duAmi").onclick = () => { const m = pret(true); if (m) inviter(m); };
    if (code) $("#duAccepte").onclick = () => { if (pret()) rejoindre(code); };
    $("#duForm").onsubmit = e => { e.preventDefault(); const c = $("#duCode").value.replace(/\D/g, ""); if (c.length !== 6) return erreur("Le code fait 6 chiffres."); if (pret()) rejoindre(c); };
  }
  const erreur = t => { const e = $("#duErr"); if (e) e.textContent = t; };

  /* ---------- Attente ---------- */
  function attente(titre, detail, extra) {
    R.innerHTML = `<div class="card du-attente"><div class="du-epees" aria-hidden="true">⚔️</div><h1 tabindex="-1">${esc(titre)}</h1><p aria-live="polite">${esc(detail)}</p>${extra || ""}<button class="btn alt" id="duAnnule">Annuler</button></div>`;
    $("#duAnnule").onclick = () => { fermer(); accueil(); };
    const h = $("h1"); h && h.focus({ preventScroll: true });
  }
  function nouveau(o) { fermer(); D = Object.assign({ phase: "attente", minuteurs: new Set(), cote: 1200 }, o); return D; }
  function plusTard(d, f, ms) { const t = setTimeout(() => { d.minuteurs.delete(t); if (D === d) f(); }, ms); d.minuteurs.add(t); return t; }
  function stopper(d, t) { clearTimeout(t); d.minuteurs.delete(t); }
  function fermer() {
    const d = D; D = null; if (!d) return;
    d.minuteurs.forEach(clearTimeout); clearInterval(d.battement); clearInterval(d.chrono);
    try { if (d.conn && d.conn.open) d.conn.send({ t: "quitte" }); } catch (e) {}
    const p = d.peer; if (p) setTimeout(() => { try { p.destroy(); } catch (e) {} }, 300); // laisse partir le dernier message
  }
  function echec(d, txt) { if (D !== d) return; fermer(); accueil("", txt); }
  async function preparer(d) {
    try { await loadPeer(); } catch (e) { echec(d, "Le module de connexion n'a pas pu être chargé. Vérifie ta connexion internet."); return false; }
    return D === d;
  }

  /* File d'attente : on sonde les places de la spé ; si personne n'attend, on prend la première place libre. */
  async function chercher(mid) {
    const d = nouveau({ mid }); banque(mid); // les cours se chargent pendant l'attente
    attente("Recherche d'un adversaire…", `Spé ${spe(mid).nom}`);
    if (await preparer(d)) sonder(d, 0);
  }
  function sonder(d, essai) {
    if (essai > 6) return echec(d, "Impossible de trouver une place dans la file. Réessaie dans un instant.");
    const peer = d.peer = new Peer(undefined, peerOpts()), libres = new Set(), restants = new Set(); let fini = false;
    const suite = () => {
      if (fini || D !== d) return; fini = true; peer.destroy();
      const place = [...libres].sort()[0];
      if (!place) return plusTard(d, () => sonder(d, essai + 1), 1500 + Math.random() * 1500);
      attendreIci(d, place, essai);
    };
    const reponse = (id, libre) => { if (!restants.delete(id)) return; if (libre) libres.add(id); if (!restants.size) suite(); };
    peer.on("open", () => {
      for (let k = 1; k <= FILES; k++) restants.add(`${PREFIX}${d.mid}-file${k}`);
      [...restants].forEach(id => {
        const conn = peer.connect(id, { reliable: true });
        conn.on("open", () => {
          if (fini || D !== d) { conn.close(); return; }
          fini = true; entrer(d, conn, () => { d.conn = null; peer.destroy(); plusTard(d, () => sonder(d, essai + 1), 600 + Math.random() * 1200); });
        });
      });
      plusTard(d, suite, 7000);
    });
    peer.on("error", e => {
      if (D !== d) return;
      if (e.type === "peer-unavailable") { const id = [...restants].find(x => String(e.message).endsWith(x)); if (id) reponse(id, true); }
      else if (!fini) { fini = true; echec(d, "Connexion au service de jeu impossible. Vérifie ta connexion et réessaie."); }
    });
  }
  function attendreIci(d, id, essai) {
    hote(d, id, () => {
      attente("Personne pour l'instant", `Garde cette page ouverte : le duel démarre dès qu'un élève de spé ${spe(d.mid).nom} arrive.`, `<p class="note">Astuce : donnez-vous rendez-vous à la même heure, ou défie un ami avec un code.</p>`);
    }, () => plusTard(d, () => sonder(d, essai + 1), 300 + Math.random() * 900));
  }
  async function inviter(mid) {
    const d = nouveau({ mid }); banque(mid);
    attente("Création du duel…", `Spé ${spe(mid).nom}`);
    if (!await preparer(d)) return;
    const ouvrir = n => {
      d.code = String(Math.floor(100000 + Math.random() * 900000));
      hote(d, PREFIX + d.code, () => {
        attente("Invite ton adversaire", `Spé ${spe(mid).nom} : le duel démarre dès qu'il arrive.`, `<p class="du-grandcode"><span class="du-sr">Code du duel : </span>${codeTxt(d.code)}</p><p><button class="btn" id="duCopie">Copier le lien d'invitation</button></p><p class="note" id="duCopieOk" aria-live="polite"></p>`);
        $("#duCopie").onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(lien(d)); } catch (e) { ok = false; } const z = $("#duCopieOk"); if (z) z.textContent = ok ? "Lien copié : envoie-le à ton ami." : lien(d); };
      }, () => n < 5 ? ouvrir(n + 1) : echec(d, "Le duel n'a pas pu être créé. Réessaie."));
    };
    ouvrir(0);
  }
  async function rejoindre(code) {
    const d = nouveau({});
    attente("Connexion au duel…", `Code ${codeTxt(code)}`);
    if (!await preparer(d)) return;
    const peer = d.peer = new Peer(undefined, peerOpts()), introuvable = () => { if (d.phase === "attente" && !d.accepte) echec(d, "Duel introuvable : vérifie le code, ou demande à ton ami d'en créer un nouveau."); };
    peer.on("open", () => { const conn = peer.connect(PREFIX + code, { reliable: true }); conn.on("open", () => { if (D === d) entrer(d, conn, () => echec(d, "Ce duel a déjà commencé.")); }); });
    peer.on("error", e => { if (D !== d || d.phase !== "attente") return; if (e.type === "peer-unavailable") introuvable(); else echec(d, "Connexion au service de jeu impossible. Vérifie ta connexion et réessaie."); });
    plusTard(d, introuvable, 15000);
  }

  /* ---------- Connexion entre les deux joueurs ---------- */
  const carteMoi = () => ({ nom: propre(C.pseudo(), 20) || "Élève", av: C.avatar(), cote: bilan(D.mid).cote });
  function lireAdversaire(d, x) {
    const av = Avatar.normalise(x.av);
    d.lui = { nom: propre(x.nom, 20) || "Élève", av: Avatar.valide(av) ? av : Avatar.defaut(), cote: Math.max(100, Math.min(3000, Math.round(+x.cote) || 1200)) };
  }
  function hote(d, id, ouvert, pris) {
    const peer = d.peer = new Peer(id, peerOpts());
    peer.on("open", () => { if (D === d && d.phase === "attente") { if (!d.affiche) { d.affiche = true; ouvert(); } } });
    peer.on("disconnected", () => { if (D === d && d.phase === "attente") plusTard(d, () => { if (d.phase === "attente" && !peer.destroyed) try { peer.reconnect(); } catch (e) {} }, 1500); });
    peer.on("error", e => {
      if (D !== d || d.phase !== "attente" || d.peer !== peer) return;
      if (e.type === "unavailable-id") { if (d.affiche) return echec(d, "La connexion a été coupée. Relance le duel."); peer.destroy(); pris(); }
      else if (!["network", "peer-unavailable", "webrtc"].includes(e.type) || !d.affiche) echec(d, "Connexion au service de jeu impossible. Vérifie ta connexion et réessaie.");
    });
    peer.on("connection", conn => conn.on("data", async m => {
      if (D !== d || !m || typeof m !== "object") return;
      if (d.conn === conn) return recoit(d, m);
      if (m.t !== "entrer") return;
      if (d.phase !== "attente" || m.v !== VERSION) { try { conn.send({ t: "refus", why: m.v !== VERSION ? "version" : "occupe" }); } catch (e) {} setTimeout(() => conn.close(), 500); return; }
      d.role = "h"; lireAdversaire(d, m); d.phase = "prepa"; brancher(d, conn); envoyer(d, { t: "ok" });
      try { peer.disconnect(); } catch (e) {} // libère la place dans la file ; la liaison avec l'adversaire continue
      lancer(d);
    }));
  }
  function entrer(d, conn, refuse) {
    d.role = "g"; d.refuse = refuse; brancher(d, conn);
    const moi = d.mid ? carteMoi() : { nom: propre(C.pseudo(), 20) || "Élève", av: C.avatar() };
    /* avec un code, la spé n'est connue qu'au démarrage : la cote part ensuite, dans « pret » */
    conn.send(Object.assign({ t: "entrer", v: VERSION }, moi));
    d.garde = plusTard(d, () => { if (d.phase === "attente") { const r = d.refuse; d.refuse = null; r && r(); } }, 9000);
  }
  function brancher(d, conn) {
    d.conn = conn; d.vu = Date.now();
    if (d.role === "g") conn.on("data", m => { if (D === d && d.conn === conn && m && typeof m === "object") recoit(d, m); });
    conn.on("close", () => { if (D === d && d.conn === conn) parti(d); });
    clearInterval(d.battement);
    d.battement = setInterval(() => { if (D !== d || d.conn !== conn) return; envoyer(d, { t: "la" }); if (Date.now() - d.vu > SILENCE) parti(d); }, 3000);
  }
  function envoyer(d, m) { try { if (d.conn && d.conn.open) d.conn.send(m); } catch (e) {} }
  /* volontaire = l'adversaire a vraiment quitté (message « quitte »). Une simple coupure n'est jamais comptée :
     sinon, chacun se croirait gagnant et il suffirait de couper son Wi-Fi pour éviter une défaite. */
  function parti(d, volontaire) {
    if (d.phase === "attente" && d.refuse) { const r = d.refuse; d.refuse = null; stopper(d, d.garde); clearInterval(d.battement); return r(); }
    d.seul = true; clearInterval(d.battement);
    if (d.phase === "fin") { const b = $("#duRevanche"); if (b) { b.disabled = true; b.textContent = "Ton adversaire est parti"; } return; }
    if (d.phase !== "jeu") return echec(d, "Ton adversaire est parti avant le début du duel.");
    if (d.note) return finir(d);
    if (!volontaire) return echec(d, "Connexion perdue avec ton adversaire : ce duel n'est pas compté.");
    compter(d, 1); finir(d, true);
  }
  /* Un duel ne compte qu'une seule fois. */
  function compter(d, res) { if (!d.note) { d.res = res; d.note = noter(d.mid, res, d.lui.cote); } }

  /* ---------- Déroulé : l'hôte arbitre, les deux affichent ---------- */
  async function lancer(d) {
    const b = await banque(d.mid); if (D !== d) return;
    const refs = tirer(b), qs = monter(b, refs);
    if (!qs) { envoyer(d, { t: "quitte" }); return echec(d, "Il n'y a pas assez de questions dans cette spécialité."); }
    d.qs = qs; d.phase = "prepa";
    envoyer(d, Object.assign({ t: "depart", mid: d.mid, refs, sig: empreinte(qs) }, carteMoi()));
  }
  async function recoit(d, m) {
    d.vu = Date.now();
    if (m.t === "la") return;
    if (m.t === "quitte") return parti(d, true);
    if (m.t === "refus" && d.refuse) { if (m.why === "version") return echec(d, "Vos deux pages n'ont pas la même version du jeu : rechargez-les puis recommencez."); return parti(d); }
    if (m.t === "revanche") { d.veutLui = true; const z = $("#duRevInfo"); if (z && !d.veutMoi) z.textContent = `${d.lui.nom} veut sa revanche !`; return peutEtreRevanche(d); }
    if (d.role === "g") {
      if (m.t === "ok" && d.phase === "attente") { d.accepte = true; d.refuse = null; stopper(d, d.garde); return; }
      if (m.t === "depart" && (d.phase === "attente" || (d.phase === "prepa" && d.veutMoi && d.veutLui)) && SPES.includes(m.mid)) {
        d.refuse = null; d.veutMoi = d.veutLui = false; stopper(d, d.garde); d.phase = "prepa"; d.mid = m.mid; lireAdversaire(d, m);
        const qs = monter(await banque(d.mid), m.refs); if (D !== d) return;
        if (!qs || empreinte(qs) !== m.sig) return echec(d, "Vos deux pages n'ont pas la même version des cours : rechargez-les puis recommencez.");
        d.qs = qs; envoyer(d, { t: "pret", cote: bilan(d.mid).cote }); versus(d); return;
      }
      if (d.phase !== "jeu") return;
      if (m.t === "q" && m.i === d.i + 1 && m.i < NB && (d.i < 0 || d.revele)) return question(d, m.i);
      if (m.t === "rev" && m.i === d.i && !d.revele) return revele(d, m);
      if (m.t === "fin" && d.note) return finir(d);
    } else {
      if (m.t === "pret" && d.phase === "prepa") { d.lui.cote = Math.max(100, Math.min(3000, Math.round(+m.cote) || 1200)); versus(d); plusTard(d, () => poser(d, 0), 3000); return; }
      if (m.t === "r" && m.i === d.i) return arbitre(d, "g", m.k, m.ms);
      if (m.t === "suite" && m.i === d.i) return suite(d, "g");
    }
    if (m.t === "adv" && m.i === d.i) { const z = $("#duAdv"); if (z && !d.revele) z.textContent = `${d.lui.nom} a répondu`; }
  }
  function poser(d, i) { d.rep = { h: null, g: null }; d.ok = {}; d.t0 = performance.now(); envoyer(d, { t: "q", i }); question(d, i); d.limite = plusTard(d, () => juger(d), DUREE * 1000 + 1500); }
  function arbitre(d, qui, k, ms) {
    if (d.phase !== "jeu" || d.revele || !d.rep || d.rep[qui] || !Number.isInteger(k) || !d.qs[d.i].o[k]) return;
    /* temps contrôlé par l'hôte (1,5 s de marge réseau) : impossible de s'inventer une réponse en 0 seconde */
    const reel = performance.now() - d.t0; if (qui === "h") ms = reel;
    d.rep[qui] = { k, ok: k === d.qs[d.i].a, ms: Math.round(Math.min(DUREE * 1000, Math.max(0, +ms || 0, reel - 1500))) };
    if (qui === "h") envoyer(d, { t: "adv", i: d.i }); else recoit(d, { t: "adv", i: d.i });
    if (d.rep.h && d.rep.g) { stopper(d, d.limite); juger(d); }
  }
  function juger(d) {
    if (d.revele) return;
    const m = { t: "rev", i: d.i, rh: d.rep.h, rg: d.rep.g };
    envoyer(d, m); revele(d, m); d.limite = plusTard(d, () => suivante(d), PAUSE * 1000);
  }
  function suite(d, qui) { if (!d.revele) return; d.ok[qui] = true; if (d.ok.h && d.ok.g) { stopper(d, d.limite); suivante(d); } }
  function suivante(d) {
    if (d.i + 1 < NB) return poser(d, d.i + 1);
    envoyer(d, { t: "fin" }); finir(d);
  }
  const nombre = (x, max) => Math.max(0, Math.min(max, Math.round(+x) || 0));

  /* ---------- Écrans du duel ---------- */
  const visage = (j, t) => Avatar.svg(j.av, t, "");
  function versus(d) {
    d.phase = "jeu"; d.i = -1; d.moi = { nom: propre(C.pseudo(), 20) || "Élève", av: C.avatar(), cote: bilan(d.mid).cote };
    d.sMoi = { s: 0, ms: 0 }; d.sLui = { s: 0, ms: 0 }; d.journal = []; d.note = null; d.fini = false; d.veutMoi = d.veutLui = false;
    R.innerHTML = `<div class="card du-versus"><h1 tabindex="-1">Spé ${esc(spe(d.mid).nom)}</h1><div class="du-face"><div>${visage(d.moi, 110)}<b>${esc(d.moi.nom)}</b><small>Cote ${d.moi.cote}</small></div><span class="du-vs">VS</span><div>${visage(d.lui, 110)}<b>${esc(d.lui.nom)}</b><small>Cote ${d.lui.cote}</small></div></div><p role="status">Prépare un brouillon, ça commence…</p></div>`;
    $("h1").focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  const points = (d, cle) => Array.from({ length: NB }, (_, i) => { const j = d.journal[i]; return `<i class="${j ? (j[cle] && j[cle].ok ? "ok" : "ko") : ""}"></i>`; }).join("");
  const tete = d => `<div class="du-tete">
      <div class="du-j">${visage(d.moi, 48)}<span><b>${esc(d.moi.nom)}</b><span class="du-pts" aria-hidden="true">${points(d, "moi")}</span></span><strong><span class="du-sr">Ton score : </span>${d.sMoi.s}</strong></div>
      <div class="du-j du-lui"><strong><span class="du-sr">Score adverse : </span>${d.sLui.s}</strong><span><b>${esc(d.lui.nom)}</b><span class="du-pts" aria-hidden="true">${points(d, "lui")}</span></span>${visage(d.lui, 48)}</div></div>`;
  function question(d, i) {
    d.phase = "jeu"; d.i = i; d.revele = false; d.choix = null; d.debut = performance.now(); const q = d.qs[i];
    R.innerHTML = `<div class="du-salle"><div class="card du-jeu"><div id="duTete">${tete(d)}</div>
      <div class="du-temps" id="duTemps"><i></i></div>
      <div class="du-infos"><span>Question ${i + 1} / ${NB}</span><span id="duAdv" class="note">${esc(d.lui.nom)} réfléchit…</span><span id="duSec" aria-hidden="true">${DUREE}</span></div>
      <div class="du-q" id="duQ" tabindex="-1">${C.md(q.q)}</div>
      <div class="du-reps">${q.o.map((o, k) => `<button type="button" data-k="${k}"><span class="du-l" aria-hidden="true">${"ABCDEF"[k]}</span><span>${C.md(o, true)}</span></button>`).join("")}</div>
      <div id="duRev" aria-live="polite"></div><p class="du-sr" id="duAlerte" aria-live="assertive"></p></div>
      <button class="btn alt sm du-quitter" id="duAbandon">Abandonner</button></div>`;
    R.querySelectorAll(".du-reps button").forEach(b => b.onclick = () => repondre(d, +b.dataset.k));
    const ab = $("#duAbandon"); ab.onclick = () => { if (!ab.dataset.sur) { ab.dataset.sur = 1; ab.textContent = "Sûr ? Ce sera une défaite"; return; } fuite(d); accueil("", d.res === 0 && !d.fini ? "Tu as abandonné : le duel compte comme une défaite." : "Tu as quitté le duel : il était terminé, ton résultat est gardé."); };
    $("#duQ").focus({ preventScroll: true });
    if (i === 0) window.scrollTo(0, 0); else { const s = $(".du-salle"); if (s.getBoundingClientRect().top < 0) s.scrollIntoView(); }
    clearInterval(d.chrono);
    d.chrono = setInterval(() => {
      if (D !== d || d.revele) return clearInterval(d.chrono);
      const r = Math.max(0, DUREE - (performance.now() - d.debut) / 1000), t = $("#duTemps"); if (!t) return;
      t.firstElementChild.style.width = r / DUREE * 100 + "%"; t.classList.toggle("vite", r <= 10); $("#duSec").textContent = Math.ceil(r);
      if (r <= 10 && !$("#duAlerte").textContent) $("#duAlerte").textContent = "Plus que 10 secondes";
      if (r <= 0) { R.querySelectorAll(".du-reps button").forEach(b => { b.disabled = true; }); clearInterval(d.chrono); }
    }, 200);
  }
  function repondre(d, k) {
    if (D !== d || d.revele || d.choix !== null) return; d.choix = k;
    R.querySelectorAll(".du-reps button").forEach((b, j) => { b.disabled = true; b.classList.toggle("choisi", j === k); });
    const ms = Math.round(performance.now() - d.debut);
    if (d.role === "h") arbitre(d, "h", k, ms); else envoyer(d, { t: "r", i: d.i, k, ms });
  }
  function revele(d, m) {
    if (d.revele) return; d.revele = true; clearInterval(d.chrono);
    const q = d.qs[d.i], lire = r => r && q.o[r.k] ? { k: r.k, ok: r.k === q.a, ms: nombre(r.ms, DUREE * 1000) } : null;
    /* chacun recompte les points lui-même : l'hôte ne peut ni inventer un score ni changer la réponse de l'autre */
    const [a, b] = d.role === "h" ? ["h", "g"] : ["g", "h"], rm = m["r" + a], moi = rm && d.choix !== null ? lire({ k: d.choix, ms: rm.ms }) : null, lui = lire(m["r" + b]);
    d.journal[d.i] = { moi, lui };
    [[d.sMoi, moi], [d.sLui, lui]].forEach(([t, x]) => { if (x && x.ok) { t.s++; t.ms += x.ms; } });
    if (d.i === NB - 1) { d.fini = true; compter(d, resultat(d)); } // la partie est jouée : partir maintenant ne change plus rien
    if (!$("#duTete")) return;
    $("#duTete").innerHTML = tete(d);
    R.querySelectorAll(".du-reps button").forEach((x, k) => { x.disabled = true; x.classList.toggle("bon", k === q.a); x.classList.toggle("faux", !!moi && moi.k === k && !moi.ok); });
    $("#duAdv").textContent = `${d.lui.nom} : ${lui ? (lui.ok ? "juste en " + sec(lui.ms) : "faux") : "pas de réponse"}`;
    $("#duRev").innerHTML = `<div class="du-exp ${moi && moi.ok ? "ok" : "ko"}"><b>${moi ? (moi.ok ? `✔ Juste en ${sec(moi.ms)}` : `✘ Faux : la bonne réponse est ${"ABCDEF"[q.a]}`) : `⏱ Temps écoulé : la bonne réponse est ${"ABCDEF"[q.a]}`}</b><div>${C.md(q.e || "")}</div></div><button class="btn" id="duSuite">${d.i + 1 < NB ? "Question suivante" : "Voir le résultat"}</button>`;
    const s = $("#duSuite"); s.onclick = () => { s.disabled = true; s.textContent = `On attend ${d.lui.nom}…`; if (d.role === "h") suite(d, "h"); else envoyer(d, { t: "suite", i: d.i }); };
    s.focus({ preventScroll: true });
    const bas = s.getBoundingClientRect().bottom; if (bas > innerHeight) window.scrollBy(0, bas - innerHeight + 12);
  }
  function resultat(d) { const a = d.sMoi, b = d.sLui; return a.s !== b.s ? (a.s > b.s ? 1 : 0) : a.s === 0 || a.ms === b.ms ? .5 : a.ms < b.ms ? 1 : 0; }
  function finir(d, forfait) {
    if (d.phase === "fin" || !d.note) return; d.phase = "fin"; clearInterval(d.chrono); d.minuteurs.forEach(clearTimeout); d.minuteurs.clear();
    const res = d.res, n = d.note, rates = d.qs.map((q, i) => ({ q, j: d.journal[i] })).filter(x => x.j && !(x.j.moi && x.j.moi.ok));
    const egal = !forfait && res !== .5 && d.sMoi.s === d.sLui.s;
    R.innerHTML = `<div class="card du-fin"><h1 tabindex="-1">${res === 1 ? "🏆 Victoire !" : res === 0 ? "Défaite… Tu tiens ta revanche ?" : "Match nul"}</h1>
      ${forfait ? `<p>${esc(d.lui.nom)} a quitté le duel : tu gagnes par forfait.</p>` : egal ? `<p>Égalité de points : ${res === 1 ? "tu as été plus rapide" : esc(d.lui.nom) + " a été plus rapide"} sur les bonnes réponses.</p>` : ""}
      <div class="du-face"><div>${visage(d.moi, 90)}<b>${esc(d.moi.nom)}</b><strong>${d.sMoi.s} / ${NB}</strong><small>${sec(d.sMoi.ms)}</small></div><span class="du-vs">–</span><div>${visage(d.lui, 90)}<b>${esc(d.lui.nom)}</b><strong>${d.sLui.s} / ${NB}</strong><small>${sec(d.sLui.ms)}</small></div></div>
      <p>Ta cote en ${esc(spe(d.mid).nom)} : <b>${n.cote}</b> (${n.ecart > 0 ? "+" : ""}${n.ecart})</p>
      <div class="du-boutons"><button class="btn" id="duRevanche"${d.seul ? " disabled" : ""}>${d.seul ? "Ton adversaire est parti" : "Revanche"}</button><button class="btn alt" id="duRetour">Quitter</button></div><p id="duRevInfo" class="note" aria-live="polite"></p></div>
      ${rates.length ? `<div class="card"><h2>À revoir (${rates.length})</h2>${rates.map(x => `<details class="du-revoir"><summary>${C.md(x.q.q, true)}</summary><p><b>Réponse :</b> ${C.md(x.q.o[x.q.a], true)}</p>${C.md(x.q.e || "")}<a href="#${esc(d.mid)}/${esc(x.q.cid)}">Revoir « ${esc(x.q.chap)} »</a></details>`).join("")}</div>` : ""}`;
    $("#duRetour").onclick = () => { fermer(); accueil(); };
    $("#duRevanche").onclick = () => { d.veutMoi = true; $("#duRevanche").disabled = true; $("#duRevInfo").textContent = `On attend la réponse de ${d.lui.nom}…`; envoyer(d, { t: "revanche" }); peutEtreRevanche(d); };
    $("h1").focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  function peutEtreRevanche(d) { if (d.phase !== "fin" || !d.veutMoi || !d.veutLui) return; d.phase = "prepa"; if (d.role === "h") lancer(d); }

  /* Quitter en plein duel = défaite. */
  function fuite(d) { if (d.phase === "jeu") compter(d, 0); fermer(); }
  function quitter() { if (D) fuite(D); }
  window.addEventListener("pagehide", () => { if (D) fuite(D); });
  window.addEventListener("beforeunload", e => { if (D && D.phase === "jeu" && !D.note) { e.preventDefault(); e.returnValue = ""; } });
  return { page, carte, quitter };
})();
