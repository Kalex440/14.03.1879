/* Décor « village cosy » : mascotte Ti Tangue (dessin original) + feuilles qui tombent.
   Purement décoratif : aucun appel réseau, rien n'est enregistré. */
(function () {
  "use strict";
  var calme = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ti Tangue : petit tangue (tenrec de La Réunion) dessiné pour ce site
  var TANGUE = '<svg class="tangue" viewBox="0 0 140 120" aria-hidden="true">' +
    '<g class="tg-corps">' +
    '<path d="M22 78C14 50 34 22 66 20c30-2 52 18 56 44" fill="#8b6543" stroke="#6b4a2e" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M26 60l-8-10 14 2-4-14 14 8 0-15 12 11 6-14 7 13 10-11 2 15 13-7-3 14 14-3-7 12" fill="#8b6543" stroke="#6b4a2e" stroke-width="4" stroke-linejoin="round"/>' +
    '<ellipse cx="72" cy="78" rx="50" ry="32" fill="#e9cfa6" stroke="#6b4a2e" stroke-width="4"/>' +
    '<path d="M108 66c14 2 24 8 26 14-3 6-14 8-26 6" fill="#e9cfa6" stroke="#6b4a2e" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle cx="133" cy="79" r="5" fill="#f28da0" stroke="#6b4a2e" stroke-width="2.5"/>' +
    '<g class="tg-yeux"><ellipse cx="88" cy="68" rx="5" ry="6.5" fill="#3b2a1c"/><ellipse cx="108" cy="68" rx="4.5" ry="6" fill="#3b2a1c"/><circle cx="90" cy="65.5" r="1.8" fill="#fff"/><circle cx="110" cy="65.5" r="1.6" fill="#fff"/></g>' +
    '<ellipse cx="80" cy="82" rx="7" ry="4.5" fill="#f6a6b2" opacity=".7"/><ellipse cx="114" cy="82" rx="5" ry="3.5" fill="#f6a6b2" opacity=".7"/>' +
    '<path d="M96 84q5 5 10 0" fill="none" stroke="#6b4a2e" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="48" cy="108" rx="11" ry="6" fill="#8b6543" stroke="#6b4a2e" stroke-width="3"/><ellipse cx="94" cy="108" rx="11" ry="6" fill="#8b6543" stroke="#6b4a2e" stroke-width="3"/>' +
    '<path d="M62 22c-2-12 6-20 18-18-2 10-8 16-18 18z" fill="#86c06e" stroke="#4f8a3b" stroke-width="3" stroke-linejoin="round"/>' +
    '</g></svg>';

  var PHRASES = [
    "Une petite révision par jour, et ça pousse comme un jardin !",
    "Prends un thé, installe-toi : on révise tranquille.",
    "Chaque erreur est une graine : elle fait pousser ton savoir.",
    "Pas besoin de courir : régulier, c'est le secret.",
    "Objectif : péter les scores ! Mais avec le sourire."
  ];

  function decorerAccueil() {
    var intro = document.querySelector("main .intro");
    if (!intro || intro.closest(".cosy-dialogue")) return;
    var boite = document.createElement("div");
    boite.className = "cosy-dialogue";
    boite.innerHTML = '<div class="cosy-perso">' + TANGUE + '</div><div class="cosy-bulle"><span class="cosy-nom">Ti Tangue</span></div>';
    intro.parentNode.insertBefore(boite, intro);
    boite.querySelector(".cosy-bulle").appendChild(intro);
    var perso = boite.querySelector(".cosy-perso");
    perso.setAttribute("role", "button"); perso.tabIndex = 0;
    perso.setAttribute("aria-label", "Ti Tangue : écouter un conseil");
    var conseil = document.createElement("p");
    conseil.className = "cosy-conseil"; conseil.setAttribute("aria-live", "polite");
    boite.querySelector(".cosy-bulle").appendChild(conseil);
    var i = Math.floor(Math.random() * PHRASES.length);
    function parle() { conseil.textContent = "💬 " + PHRASES[i++ % PHRASES.length]; perso.classList.remove("saute"); void perso.offsetWidth; perso.classList.add("saute"); }
    perso.addEventListener("click", parle);
    perso.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); parle(); } });
  }

  function feuilles() {
    if (calme || document.querySelector(".cosy-ciel")) return;
    var c = document.createElement("div"); c.className = "cosy-ciel"; c.setAttribute("aria-hidden", "true");
    var html = '<span class="cosy-nuage n1"></span><span class="cosy-nuage n2"></span><span class="cosy-nuage n3"></span>';
    var couleurs = ["#8cc977", "#f0a35e", "#f6b9c9", "#e8c25a", "#79b866"];
    for (var k = 0; k < 9; k++) {
      html += '<span class="cosy-feuille" style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (14 + Math.random() * 12).toFixed(1) + 's,' + (3 + Math.random() * 2).toFixed(1) + 's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's,0s;--fc:' + couleurs[k % couleurs.length] + '"></span>';
    }
    c.innerHTML = html;
    document.body.prepend(c);
  }

  function coins() {
    if (document.querySelector(".cosy-coin")) return;
    ["g", "d"].forEach(function (c) { var e = document.createElement("div"); e.className = "cosy-coin " + c; e.setAttribute("aria-hidden", "true"); document.body.appendChild(e); });
  }
  function pret() {
    coins();
    feuilles();
    var main = document.getElementById("contenu");
    if (main && document.querySelector("#nav")) {
      decorerAccueil();
      new MutationObserver(decorerAccueil).observe(main, { childList: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pret); else pret();
})();
