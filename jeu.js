/* ===== Gamification : XP, niveaux, badges, séries de jours =====
   Tout est calculé à partir des notes déjà gardées sur l'appareil (localStorage) :
   rien n'est envoyé, et refaire 10 fois le même QCM ne rapporte pas plus que sa meilleure note.
   Chargé sur index.html et sur nature-justice/index.html. */
(function () {
  const LS = window.localStorage, set0 = Storage.prototype.setItem;
  const lire = (k, d) => { try { const v = LS.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const ecrire = (k, v) => { try { set0.call(LS, k, JSON.stringify(v)); } catch (e) {} };
  const jour = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  const NIVEAUX = [[0, "Quark", "🔹"], [100, "Atome", "⚛️"], [250, "Molécule", "🧬"], [450, "Cellule", "🦠"], [700, "Organisme", "🐠"],
    [1000, "Planète", "🪐"], [1400, "Étoile", "⭐"], [1900, "Nébuleuse", "🌫️"], [2500, "Galaxie", "🌌"], [3200, "Univers", "✨"]];
  const BADGES = [
    ["premier", "🎯", "Premier pas", "Termine ta première épreuve", s => s.epreuves >= 1],
    ["parfait", "💯", "Sans faute", "Obtiens 20/20 à une épreuve", s => s.parfaits >= 1],
    ["serie3", "🔥", "En feu", "Révise 3 jours de suite", s => s.serieMax >= 3],
    ["serie7", "🌋", "Volcan", "Révise 7 jours de suite", s => s.serieMax >= 7],
    ["cartes", "🐘", "Mémoire d'éléphant", "Connais 30 flashcards", s => s.cartes >= 30],
    ["bucheur", "📚", "Bûcheur", "Termine 10 épreuves", s => s.epreuves >= 10],
    ["expert", "🏅", "Expert", "Obtiens au moins 16/20 à 5 épreuves", s => s.bonnes >= 5],
    ["touche", "🌍", "Touche-à-tout", "Travaille dans 3 matières", s => s.matieres >= 3],
    ["philo", "🦉", "Philosophe", "Obtiens 12/20 à une étude de texte", s => s.etudes >= 1],
    ["joueur", "🧩", "Joueur", "Termine 3 jeux (textes à trous, cartes mentales)", s => s.jeux >= 3],
    ["pimente", "🌶️", "Pimenté", "Réussis 10 piments d'exercices sans la correction", s => s.piments >= 10],
    ["defi", "🏆", "Défi relevé", "Trouve la réponse d'un défi de la semaine", s => s.defis >= 1],
    ["etoile", "⭐", "Étoile montante", "Atteins le niveau Étoile", s => s.xp >= 1400],
    ["univers", "✨", "Maître de l'univers", "Atteins le dernier niveau", s => s.xp >= 3200]];

  /* score d'une épreuve sur 20 à partir de {s, best, m} */
  const sur20 = r => { if (!r || typeof r !== "object") return null; const n = Math.max(r.best ?? r.s, r.s); if (typeof n !== "number" || isNaN(n)) return null; return Math.max(0, Math.min(20, n / (r.m || 20) * 20)); };

  function stats() {
    const s = { xp: 0, piments: 0, defis: 0, epreuves: 0, parfaits: 0, bonnes: 0, cartes: 0, etudes: 0, jeux: 0, matieres: 0 }, mat = new Set();
    const compte = (note, m, k) => { if (note === null) return; s.epreuves++; s.xp += Math.round(note) * 5; if (note >= 19.95) s.parfaits++; if (note >= 16) s.bonnes++; if (m) mat.add(m);
      if (k === "etude" && note >= 12) s.etudes++; if (/^(trou|carte)-/.test(k)) s.jeux++; };
    for (let i = 0; i < LS.length; i++) {
      const k = LS.key(i); let x;
      if (/^rs:qcm:/.test(k)) { x = lire(k, null); if (x && x.n) compte(x.s / x.n * 20, k.slice(7).split("/")[0], "qcm"); }
      else if (k === "rs:piments") { x = lire(k, {}); Object.values(x && typeof x === "object" ? x : {}).forEach(n => { n = Math.max(1, Math.min(5, Math.round(+n) || 1)); s.xp += n * 10; s.piments += n; }); }
      else if (k === "rs:defis") { x = lire(k, {}); Object.values(x && typeof x === "object" ? x : {}).forEach(d => { if (d && d.ok) { s.xp += 20 * Math.max(1, Math.min(5, Math.round(+d.p) || 1)); s.defis++; } }); }
      else if (/^rs:cartes:/.test(k)) { x = lire(k, []); if (Array.isArray(x) && x.length) { s.cartes += x.length; s.xp += x.length * 3; mat.add(k.slice(10).split("/")[0]); } }
      else if (/^c:[a-z0-9-]+\/[a-z0-9-]+:myResults$/.test(k) || k === "myResults") {
        x = lire(k, {}); const m = k === "myResults" ? "philosophie" : k.slice(2).split("/")[0];
        Object.keys(x || {}).forEach(e => { if (e === "qcm" && k !== "myResults" && LS.getItem("rs:qcm:" + k.slice(2).replace(":myResults", ""))) return; compte(sur20(x[e]), m, e.startsWith("etude") ? "etude" : e); });
      }
    }
    const j = lire("rs:jeu", {}), jours = j.jours || [];
    s.jours = jours.length; s.xp += jours.length * 15; s.matieres = mat.size;
    s.serie = serie(jours); s.serieMax = Math.max(j.max || 0, s.serie);
    s.niveau = NIVEAUX.reduce((n, l, i) => s.xp >= l[0] ? i : n, 0);
    s.badges = BADGES.filter(b => b[4](s)).map(b => b[0]);
    return s;
  }
  function serie(jours) {
    const set = new Set(jours); let d = new Date(), n = 0;
    if (!set.has(jour(d))) d.setDate(d.getDate() - 1);
    while (set.has(jour(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function noterJour() {
    const j = lire("rs:jeu", {}), t = jour(); j.jours = j.jours || [];
    if (!j.jours.includes(t)) { j.jours.push(t); j.jours = j.jours.slice(-400); }
    j.max = Math.max(j.max || 0, serie(j.jours)); ecrire("rs:jeu", j);
  }

  /* ---------- notifications (« toasts ») ---------- */
  const css = `.jeu-toasts{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:min(320px,calc(100vw - 28px));pointer-events:none}
.jeu-toast{background:#12306b;color:#fff;border:2px solid #ffc634;border-radius:14px;padding:10px 14px;font:600 15px/1.35 Nunito,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:jeuIn .35s ease-out}
.jeu-toast.gros{background:linear-gradient(135deg,#2a1b6b,#12306b);font-size:17px}
.jeu-toast small{display:block;font-weight:400;opacity:.9}
@keyframes jeuIn{from{transform:translateY(20px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.jeu-toast{animation:none}}
.jeu-carte .jeu-haut{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.jeu-carte .jeu-niv{font-size:44px;line-height:1}
.jeu-carte .jeu-barre{height:14px;border-radius:8px;background:#e3ebf8;overflow:hidden;margin:8px 0 4px}
.jeu-carte .jeu-barre i{display:block;height:100%;background:linear-gradient(90deg,#1f63d6,#ffc634)}
.jeu-chiffres{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}
.jeu-chiffres span{background:#eef4ff;color:#12306b;border-radius:10px;padding:6px 10px;font-weight:700}
.jeu-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;list-style:none;padding:0;margin:8px 0 0}
.jeu-badges li{border:1px solid #d3e1f5;border-radius:12px;padding:10px;text-align:center;background:#fff;color:#1b2840}
.jeu-badges li b{display:block;font-size:14px}.jeu-badges li span{font-size:30px;display:block}
.jeu-badges li small{display:block;color:#4f5f7a;font-size:12px}
.jeu-badges li.non{opacity:.55;filter:grayscale(1)}
.jeu-carte .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#navXp{font-weight:700;white-space:nowrap}`;
  let boite = null;
  function toast(txt, sous, gros) {
    if (!document.body) return;
    /* si Ti Kamé vient de féliciter dans une carte, le gain s'écrit dans sa bulle (rien ne flotte par-dessus le texte) */
    const ici = [...document.querySelectorAll(".pg-bravo-ici")].find(x => Date.now() - (+x.dataset.t || 0) < 4000);
    if (ici) { const g = document.createElement("span"); g.className = "pg-gain" + (gros ? " gros" : ""); g.innerHTML = txt + (sous ? ` <small>${sous}</small>` : ""); (ici.querySelector(".pg-bravo-bulle") || ici).appendChild(g); return; }
    if (!boite) { const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      boite = document.createElement("div"); boite.className = "jeu-toasts"; boite.setAttribute("aria-live", "polite"); document.body.appendChild(boite); }
    const t = document.createElement("div"); t.className = "jeu-toast" + (gros ? " gros" : ""); t.innerHTML = txt + (sous ? `<small>${sous}</small>` : "");
    boite.appendChild(t); setTimeout(() => t.remove(), gros ? 5000 : 3000);
  }
  function styleOk() { if (!document.getElementById("jeuCss") && document.head) { const st = document.createElement("style"); st.id = "jeuCss"; st.textContent = css; document.head.appendChild(st); } }

  /* compare avec le dernier état vu, et annonce les gains */
  let attente = null;
  function verifier() {
    clearTimeout(attente);
    attente = setTimeout(() => {
      const s = stats(), j = lire("rs:jeu", {}), vu = j.vu || { xp: s.xp, niveau: s.niveau, badges: s.badges };
      if (s.xp > vu.xp) toast(`+${s.xp - vu.xp} XP ⚛️`, `${s.xp} XP au total`);
      if (s.niveau > vu.niveau) { const n = NIVEAUX[s.niveau]; toast(`${n[2]} Niveau ${s.niveau + 1} : ${n[1]} !`, "Tu passes au niveau supérieur, bravo !", true); }
      s.badges.filter(b => !vu.badges.includes(b)).forEach(id => { const b = BADGES.find(x => x[0] === id); toast(`${b[1]} Badge débloqué : ${b[2]}`, b[3], true); });
      j.vu = { xp: s.xp, niveau: s.niveau, badges: s.badges }; ecrire("rs:jeu", j);
      majNav();
    }, 250);
  }
  /* toute nouvelle note enregistrée (QCM, flashcards, jeux…) compte comme une journée de révision */
  const SUIVI = /^(rs:qcm:|rs:cartes:|rs:piments$|rs:defis$|c:[a-z0-9-]+\/[a-z0-9-]+:myResults$|myResults$)/;
  Storage.prototype.setItem = function (k, v) {
    set0.call(this, k, v);
    if (this === LS && SUIVI.test(k)) { noterJour(); verifier(); }
  };

  /* ---------- affichage ---------- */
  function majNav(nav) {
    nav = nav || document.getElementById("nav"); if (!nav) return;
    const prof = nav.querySelector("#navProfil"); if (!prof) return;
    const s = stats(), n = NIVEAUX[s.niveau]; let a = nav.querySelector("#navXp");
    if (!a) { prof.insertAdjacentHTML("beforebegin", `<a href="#profil" id="navXp"></a>`); a = nav.querySelector("#navXp"); }
    a.innerHTML = `<span aria-hidden="true">${n[2]}</span> Niv. ${s.niveau + 1} · ${s.xp} XP${s.serie >= 2 ? ` · 🔥${s.serie}` : ""}`;
    a.title = `${n[1]} — ${s.xp} XP` + (s.serie ? ` — série de ${s.serie} jour${s.serie > 1 ? "s" : ""}` : "");
  }
  function carte() {
    styleOk();
    const s = stats(), n = NIVEAUX[s.niveau], suiv = NIVEAUX[s.niveau + 1];
    const pct = suiv ? Math.round((s.xp - n[0]) / (suiv[0] - n[0]) * 100) : 100;
    return `<div class="card jeu-carte"><h2>Ma progression</h2>
      <div class="jeu-haut"><span class="jeu-niv" aria-hidden="true">${n[2]}</span><div><b>Niveau ${s.niveau + 1} : ${n[1]}</b><br><span class="note">${s.xp} XP${suiv ? ` · encore ${suiv[0] - s.xp} XP pour ${suiv[2]} ${suiv[1]}` : " · niveau maximum atteint !"}</span></div></div>
      <div class="jeu-barre" role="progressbar" aria-label="Progression vers le niveau suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <div class="jeu-chiffres"><span>🔥 Série : ${s.serie} jour${s.serie > 1 ? "s" : ""}</span><span>🏆 Record : ${s.serieMax}</span><span>📝 Épreuves : ${s.epreuves}</span><span>🃏 Flashcards : ${s.cartes}</span></div>
      <p class="note">Comment gagner des XP : chaque épreuve rapporte 5 XP par point sur 20 (on garde ta meilleure note), chaque flashcard connue 3 XP, chaque jour de révision 15 XP, chaque exercice réussi sans la correction 10 XP par piment 🌶️, chaque défi de la semaine relevé 20 XP par piment.</p>
      <h3>Badges (${s.badges.length}/${BADGES.length})</h3>
      <ul class="jeu-badges">${BADGES.map(b => { const ok = s.badges.includes(b[0]); return `<li class="${ok ? "oui" : "non"}"><span aria-hidden="true">${ok ? b[1] : "🔒"}</span><b>${b[2]}</b><small>${b[3]}</small><span class="sr">${ok ? " (débloqué)" : " (à débloquer)"}</span></li>`; }).join("")}</ul></div>`;
  }
  /* résumé glissé dans l'envoi volontaire à Kendji (classement de la classe) */
  function resume() { const s = stats(); return { xp: s.xp, nv: s.niveau + 1, b: s.badges.length, sr: s.serieMax }; }

  window.Jeu = { stats, carte, resume, majNav, NIVEAUX, BADGES };
  /* premier passage : on mémorise l'état actuel sans afficher de notification pour les anciennes notes */
  const j0 = lire("rs:jeu", {}); if (!j0.vu) { const s = stats(); j0.vu = { xp: s.xp, niveau: s.niveau, badges: s.badges }; ecrire("rs:jeu", j0); }
})();
