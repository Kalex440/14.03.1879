/* ===== Ti Kamé : le caméléon qui accueille l'élève après la connexion =====
   Il dit bonjour, demande comment ça va, propose un petit QCM de 5 questions
   (tirées en priorité des chapitres déjà travaillés), puis laisse réviser.
   Il revient : juste après chaque connexion, et à la première visite de la journée.
   Rien n'est envoyé : l'humeur n'est pas enregistrée, seuls les erreurs du QCM
   rejoignent « Mes erreurs » comme dans les QCM des chapitres. */
window.Kame = (() => {
  let D = null, ouvert = false;
  const NB = 5, POSE = p => `pedago/ti-kame-${p}.svg?v=1`;
  const ALT = { salut: "Ti Kamé fait coucou", lecture: "Ti Kamé lit un livre", victoire: "Ti Kamé lève les bras, content" };
  const auj = () => new Date().toISOString().slice(0, 10);
  const hasard = a => a[Math.floor(Math.random() * a.length)];
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init(deps) { D = deps; }

  /* À appeler après la connexion réussie */
  function apresConnexion() { try { sessionStorage.setItem("rs:kame", "1"); } catch (e) {} }

  /* Appelée par le routeur sur chaque page (élève connecté, avatar choisi) */
  function peutEtre() {
    if (ouvert || !D) return;
    let flag = false; try { flag = sessionStorage.getItem("rs:kame") === "1"; } catch (e) {}
    if (!flag && D.store.get("kameJour", "") === auj()) return;
    try { sessionStorage.removeItem("rs:kame"); } catch (e) {}
    D.store.set("kameJour", auj());
    setTimeout(ouvrir, 350);
  }

  /* ---------- Fenêtre ---------- */
  let el, bulle, actions, perso, avantFocus;
  function ouvrir() {
    if (ouvert) return; ouvert = true; avantFocus = document.activeElement;
    el = document.createElement("div");
    el.className = "kame-fond";
    el.innerHTML = `<div class="kame" role="dialog" aria-modal="true" aria-labelledby="kameNom">
      <button class="kame-x" type="button" aria-label="Fermer">✕</button>
      <div class="kame-perso"><img src="${POSE("salut")}" alt="${ALT.salut}"></div>
      <div class="kame-cote">
        <p class="kame-nom" id="kameNom">Ti Kamé</p>
        <div class="kame-bulle" aria-live="polite"></div>
        <div class="kame-actions"></div>
      </div></div>`;
    document.body.appendChild(el);
    document.body.classList.add("kame-on");
    bulle = el.querySelector(".kame-bulle"); actions = el.querySelector(".kame-actions"); perso = el.querySelector(".kame-perso");
    el.querySelector(".kame-x").onclick = fermer;
    el.addEventListener("click", e => { if (e.target === el) fermer(); });
    el.addEventListener("keydown", piegeFocus);
    requestAnimationFrame(() => el.classList.add("on"));
    bonjour();
  }
  function fermer() {
    if (!ouvert) return; ouvert = false; clearTimeout(tape.t);
    el.classList.remove("on"); document.body.classList.remove("kame-on");
    const e = el; setTimeout(() => e.remove(), calme() ? 0 : 260);
    if (avantFocus && avantFocus.focus) avantFocus.focus({ preventScroll: true });
  }
  function piegeFocus(e) {
    if (e.key === "Escape") { e.preventDefault(); fermer(); return; }
    if (e.key !== "Tab") return;
    const f = [...el.querySelectorAll("button:not([disabled])")]; if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }

  /* Texte qui s'écrit lettre par lettre (instantané si l'élève a réduit les animations) */
  function tape(html, fini) {
    clearTimeout(tape.t); actions.innerHTML = "";
    const tmp = document.createElement("div"); tmp.innerHTML = html;
    const plein = tmp.textContent;
    if (calme() || plein.length > 220) { bulle.innerHTML = html; fini && fini(); return; }
    bulle.textContent = ""; bulle.setAttribute("aria-busy", "true"); let n = 0;
    const pas = () => {
      n += 2; bulle.textContent = plein.slice(0, n);
      if (n < plein.length) tape.t = setTimeout(pas, 22);
      else { bulle.innerHTML = html; bulle.removeAttribute("aria-busy"); fini && fini(); }
    };
    pas();
  }
  function boutons(liste) {
    actions.innerHTML = liste.map((b, i) => `<button type="button" class="btn ${b.alt ? "alt" : ""} kame-b" data-i="${i}">${b.t}</button>`).join("");
    actions.querySelectorAll("button").forEach(x => x.onclick = () => liste[x.dataset.i].f());
    const p = actions.querySelector("button"); p && p.focus({ preventScroll: true });
  }
  function pose(p) { const i = perso.querySelector("img"); if (!i.src.includes("ti-kame-" + p)) { i.src = POSE(p); i.alt = ALT[p]; } }
  function bouge(c) { perso.classList.remove("saute", "secoue"); void perso.offsetWidth; perso.classList.add(c); }

  /* ---------- Dialogue ---------- */
  function salut() {
    const h = new Date().getHours();
    return h < 5 ? "Tu révises tard" : h < 12 ? "Bonjour" : h < 18 ? "Coucou" : "Bonsoir";
  }
  function bonjour() {
    const p = D.pseudo().trim().split(/\s+/)[0];
    tape(`<b>${salut()}${p ? " " + D.esc(p) : ""} !</b> 🦎 Comment vas-tu aujourd'hui ?`, () => boutons([
      { t: "😄 Super bien", f: () => humeur("top") },
      { t: "🙂 Ça va", f: () => humeur("ok") },
      { t: "😐 Bof", f: () => humeur("bof") },
      { t: "😴 Fatigué(e)", f: () => humeur("fatigue") }
    ]));
  }
  const REPONSES = {
    top: ["Génial ! Profitons de cette énergie.", "Trop bien ! Ça va être une bonne séance."],
    ok: ["Parfait, on y va tranquillement.", "Très bien ! Une petite séance et tu seras content(e) de toi."],
    bof: ["Ça arrive à tout le monde. On commence doucement, sans pression.", "Pas grave ! Quelques minutes suffisent pour avancer un peu."],
    fatigue: ["Je comprends. Fais une séance courte et pense à faire des pauses.", "D'accord, on fait léger aujourd'hui : cinq questions, pas plus."]
  };
  function humeur(k) {
    pose(k === "top" || k === "ok" ? "victoire" : "salut"); bouge("saute");
    tape(`${hasard(REPONSES[k])} Que dirais-tu de répondre à un <b>petit QCM de ${NB} questions</b> avant d'entamer tes révisions ?`, () => boutons([
      { t: "C'est parti ! ✅", f: lancerQcm },
      ...(window.Brawl && Brawl.prochain() ? [{ t: `⚔️ Affronter ${Brawl.prochain().nom}`, alt: true, f: () => { fermer(); location.hash = "#brawl/" + Brawl.prochain().id; } }] : []),
      { t: "Plus tard", alt: true, f: () => { pose("salut"); tape("Pas de souci ! Bonnes révisions, je reste dans le coin. 🌿", () => boutons([{ t: "Merci Ti Kamé", f: fermer }])); } }
    ]));
  }

  /* ---------- Choix des questions ----------
     D'abord les chapitres dont l'élève a déjà fait le QCM (pour réviser),
     complétés par des chapitres au hasard, une question par chapitre. */
  async function choisir() {
    const tous = [];
    for (const m of D.MATIERES) for (const cid of await D.listeChapitres(m.id)) tous.push({ m, cid });
    const faits = melange(tous.filter(x => D.store.get(`qcm:${x.m.id}/${x.cid}`, null)));
    const autres = melange(tous.filter(x => !faits.includes(x)));
    const ordre = [...faits.slice(0, 3), ...autres, ...faits.slice(3)];
    const qs = [];
    for (const x of ordre) {
      if (qs.length >= NB) break;
      try {
        const c = await D.chapitre(x.m.id, x.cid);
        const q = c.qcm && c.qcm.length && hasard(c.qcm);
        if (q && q.o.length <= 5) qs.push({ ...q, o: melange(q.o), m: x.m, c, cid: x.cid });
      } catch (e) {}
    }
    return qs;
  }

  async function lancerQcm() {
    actions.innerHTML = ""; pose("lecture");
    bulle.innerHTML = `Je prépare tes questions… <span class="kame-pts"><i></i><i></i><i></i></span>`;
    const qs = await choisir();
    if (!ouvert) return;
    if (!qs.length) { tape("Oups, je n'ai pas trouvé de questions pour le moment. Bonnes révisions quand même !", () => boutons([{ t: "D'accord", f: fermer }])); return; }
    question(qs, 0, 0);
  }

  function question(qs, i, score) {
    const q = qs[i]; pose("lecture");
    bulle.innerHTML = `<p class="kame-q-tete"><span>${D.esc(q.m.icone)} ${D.esc(q.m.nom)} · ${D.esc(q.c.titre || q.cid)}</span><span>${i + 1}/${qs.length}</span></p>
      <p class="kame-q">${D.md(q.q, true)}</p>`;
    actions.innerHTML = `<div class="kame-opts">${q.o.map((o, j) => `<button type="button" class="opt kame-opt" data-j="${j}">${D.md(o.t, true)}</button>`).join("")}</div>`;
    const bs = [...actions.querySelectorAll(".kame-opt")];
    bs.forEach(b => b.onclick = () => {
      const o = q.o[b.dataset.j];
      bs.forEach(x => { x.disabled = true; if (q.o[x.dataset.j].ok) x.classList.add("ok"); });
      if (o.ok) { score++; pose("victoire"); bouge("saute"); } else { b.classList.add("ko"); bouge("secoue"); D.erreur && D.erreur(q.m.id + "/" + q.cid, q.q); }
      const fb = document.createElement("p"); fb.className = "kame-fb " + (o.ok ? "bien" : "rate");
      fb.innerHTML = `<b>${o.ok ? hasard(["Bien joué ! 🎉", "Exact ! 👏", "Bravo, c'est ça !"]) : hasard(["Pas tout à fait…", "Raté, mais tu vas retenir !", "Presque !"])}</b> ${q.e ? D.md(q.e, true) : ""}`;
      bulle.appendChild(fb);
      const suite = document.createElement("button"); suite.type = "button"; suite.className = "btn kame-b kame-suite";
      suite.textContent = i + 1 < qs.length ? "Question suivante →" : "Voir mon résultat";
      suite.onclick = () => i + 1 < qs.length ? question(qs, i + 1, score) : bilan(qs.length, score);
      actions.appendChild(suite); suite.focus({ preventScroll: true });
    });
    bs[0] && bs[0].focus({ preventScroll: true });
  }

  function bilan(n, s) {
    const r = s / n;
    pose(r >= .6 ? "victoire" : "salut"); bouge(r >= .6 ? "saute" : "secoue");
    const mot = r === 1 ? "Un sans-faute, impressionnant ! 🏆" : r >= .8 ? "Excellent travail ! 🌟" : r >= .6 ? "C'est bien, continue comme ça ! 👍" : r >= .4 ? "Pas mal, il reste quelques points à revoir. 💪" : "Ce n'est pas grave : c'est justement pour ça qu'on révise ! 🌱";
    tape(`Tu as <b>${s} bonne${s > 1 ? "s" : ""} réponse${s > 1 ? "s" : ""} sur ${n}</b>. ${mot}${s < n ? " Tes erreurs sont notées dans « 🌱 Réviser » pour y revenir plus tard." : ""}`, () => {
      if (window.Pedago && Pedago.fete && r >= .8) try { Pedago.fete(null, r, "Bravo !"); } catch (e) {}
      boutons([
        { t: "Commencer mes révisions", f: fermer },
        { t: "Encore un QCM", alt: true, f: lancerQcm }
      ]);
    });
  }

  return { init, apresConnexion, peutEtre, ouvrir };
})();
