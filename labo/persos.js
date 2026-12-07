/* =====================================================================
   Personnages du Labo ECE, d'après la planche de personnages de Kendji
   (images détourées en .webp dans le dossier labo/) :
   - panda(t) : Pr Bambou, le prof panda à lunettes rondes, en blouse (labo/panda.webp)
   - chat(t)  : Pr Minou, le chat tigré gris, en blouse (labo/chat.webp ; tête seule labo/chat-tete.webp pour les petites tailles)
   - eleve(t) : l'élève aux cheveux châtains, en blouse blanche (labo/eleve.webp)
   t = largeur en pixels. Même interface qu'avant : LaboPersos.panda(t), .chat(t), .eleve(t).
   ===================================================================== */
window.LaboPersos = (function () {
  "use strict";
  const V = "20261207n";   // à changer si on remplace une image
  /* mode sombre du labo : chaque image a sa version « nuit » (data-nuit), échangée par LaboPersos.mode() */
  const NUIT = { "panda.webp": "panda-nuit.webp", "chat.webp": "chat-nuit.webp", "chat-tete.webp": "chat-nuit.webp", "eleve.webp": "eleve-manip-nuit.webp", "eleve-manip.webp": "eleve-manip-nuit.webp", "eleve-tete.webp": "eleve-tete-nuit.webp" };
  const sombre = () => { try { return localStorage.getItem("rs:laboSombre") === "1"; } catch (e) { return false; } };
  const src = f => `labo/${sombre() && NUIT[f] ? NUIT[f] : f}?v=${V}`;
  const img = (fichier, cls, t, l, h, alt) =>
    `<img class="lp lp-img ${cls}" src="${src(fichier)}" data-jour="${fichier}" width="${t}" height="${Math.round(t * h / l)}" alt="${alt}" decoding="async" draggable="false">`;
  /* bascule jour / nuit : classe sur .lb et échange des images déjà affichées */
  function mode(on) {
    if (on !== undefined) { try { localStorage.setItem("rs:laboSombre", on ? "1" : "0"); } catch (e) {} }
    const n = sombre();
    document.querySelectorAll(".lb,.lb-accueil").forEach(r => r.classList.toggle("lb-sombre", n));
    document.querySelectorAll("img[data-jour]").forEach(i => { const s = src(i.dataset.jour); if (!i.src.endsWith(s)) i.src = s; });
    document.querySelectorAll(".lb-mode").forEach(b => { b.setAttribute("aria-pressed", n); b.innerHTML = n ? "☀️ <span>Mode clair</span>" : "🌙 <span>Mode sombre</span>"; });
    return n;
  }

  /* ---------- Pr Bambou, le panda ---------- */
  function panda(t = 130) {
    return img("panda.webp", "lp-panda", t, 406, 687, "Pr Bambou, le prof panda, qui te salue");
  }

  /* ---------- Pr Minou, le chat (tête seule quand il est tout petit) ---------- */
  function chat(t = 130) {
    return t < 70
      ? img("chat-tete.webp", "lp-chat lp-tete", t, 390, 341, "Pr Minou, le chat du labo")
      : img("chat.webp", "lp-chat", t, 393, 657, "Pr Minou, le chat du labo");
  }

  /* ---------- l'élève ---------- */
  function eleve(t = 150) {
    return img("eleve.webp", "lp-eleve", t, 361, 734, "Toi, l'élève, en blouse blanche");
  }

  return { panda, chat, eleve, mode, sombre, src };
})();
