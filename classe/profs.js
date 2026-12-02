/* Classe virtuelle : les profs animaux (dessins originaux faits pour ce site, en SVG). */
window.Profs = (function () {
  const T = (c, k) => { const n = parseInt(c.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, "0"); return "#" + f(n >> 16) + f(n >> 8 & 255) + f(n & 255); };
  const ESP = {
    capybara: { nom: "Pr Capy", animal: "capybara", fourrure: "#b98352" },
    chien: { nom: "Pr Wouf", animal: "chien", fourrure: "#f3dcb4", oreille: "#a8652a" },
    chat: { nom: "Pr Minou", animal: "chat", fourrure: "#b9bfcc", oreille: "#ffb3c7" },
    jaguar: { nom: "Pr Jagua", animal: "jaguar", fourrure: "#f0b34a", tache: "#6b3f1a" },
    panda: { nom: "Pr Bambou", animal: "panda", fourrure: "#f7f5f0", noir: "#2f2a28" },
    lapin: { nom: "Pr Carotte", animal: "lapin", fourrure: "#f1e6dc", oreille: "#ffb3c7" }
  };
  const LISTE = Object.keys(ESP);
  function svg(esp, taille, pose) {
    const e = ESP[esp] || ESP.capybara; esp = ESP[esp] ? esp : "capybara";
    const f = e.fourrure, u = "pf" + Math.random().toString(36).slice(2, 7);
    const g = `<radialGradient id="${u}f" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${T(f, 1.12)}"/><stop offset=".6" stop-color="${f}"/><stop offset="1" stop-color="${T(f, .78)}"/></radialGradient>
      <radialGradient id="${u}v" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#7fb2e8"/><stop offset="1" stop-color="#2f5f9e"/></radialGradient>`;
    let oreilles = "", museau = "", deco = "", yeuxFond = "";
    if (esp === "capybara") {
      oreilles = `<ellipse cx="62" cy="40" rx="11" ry="9" fill="${T(f, .8)}"/><ellipse cx="138" cy="40" rx="11" ry="9" fill="${T(f, .8)}"/>`;
      museau = `<rect x="68" y="88" width="64" height="44" rx="22" fill="${T(f, .88)}"/><ellipse cx="88" cy="100" rx="4" ry="3" fill="#3d2414"/><ellipse cx="112" cy="100" rx="4" ry="3" fill="#3d2414"/><path class="pf-bouche" d="M92 116q8 6 16 0" stroke="#3d2414" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      deco = `<path d="M84 26q16-14 32 0" fill="#ffd770" stroke="#c99a2e" stroke-width="2"/><circle cx="100" cy="20" r="6" fill="#ff8fa8"/>`;
    } else if (esp === "chien") {
      oreilles = `<path d="M46 50q-22 10-14 56q14 4 26-10z" fill="${e.oreille}"/><path d="M154 50q22 10 14 56q-14 4-26-10z" fill="${e.oreille}"/>`;
      museau = `<ellipse cx="100" cy="106" rx="30" ry="22" fill="#fff3e0"/><ellipse cx="100" cy="96" rx="10" ry="7" fill="#2b2018"/><path class="pf-bouche" d="M100 103v8M90 114q10 8 20 0" stroke="#2b2018" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      deco = `<ellipse cx="128" cy="64" rx="14" ry="12" fill="${e.oreille}" opacity=".55"/>`;
    } else if (esp === "chat") {
      oreilles = `<path d="M50 58L56 14l34 26z" fill="${f}"/><path d="M57 50l3-24 18 15z" fill="${e.oreille}"/><path d="M150 58l-6-44-34 26z" fill="${f}"/><path d="M143 50l-3-24-18 15z" fill="${e.oreille}"/>`;
      museau = `<ellipse cx="100" cy="106" rx="24" ry="17" fill="#f2f3f7"/><path d="M94 98h12l-6 6z" fill="#ff8fa8"/><path class="pf-bouche" d="M100 104q-5 8-11 4M100 104q5 8 11 4" stroke="#2b2018" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M70 102h-26M70 110l-24 6M130 102h26M130 110l24 6" stroke="#6b6f7a" stroke-width="2" stroke-linecap="round"/>`;
      deco = `<path d="M86 34q14-8 28 0" stroke="${T(f, .7)}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    } else if (esp === "jaguar") {
      oreilles = `<circle cx="58" cy="38" r="15" fill="${f}"/><circle cx="58" cy="38" r="8" fill="${e.tache}"/><circle cx="142" cy="38" r="15" fill="${f}"/><circle cx="142" cy="38" r="8" fill="${e.tache}"/>`;
      museau = `<ellipse cx="100" cy="106" rx="26" ry="18" fill="#fff1d6"/><path d="M92 97h16l-8 8z" fill="#5b3a29"/><path class="pf-bouche" d="M100 105q-5 8-11 4M100 105q5 8 11 4" stroke="#2b2018" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      deco = [[62, 62], [72, 48], [136, 60], [128, 46], [100, 38], [54, 86], [146, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${e.tache}" stroke-width="3"/>`).join("");
    } else if (esp === "panda") {
      oreilles = `<circle cx="56" cy="38" r="17" fill="${e.noir}"/><circle cx="144" cy="38" r="17" fill="${e.noir}"/>`;
      yeuxFond = `<ellipse cx="76" cy="80" rx="17" ry="21" transform="rotate(20 76 80)" fill="${e.noir}"/><ellipse cx="124" cy="80" rx="17" ry="21" transform="rotate(-20 124 80)" fill="${e.noir}"/>`;
      museau = `<ellipse cx="100" cy="108" rx="22" ry="15" fill="#fff"/><ellipse cx="100" cy="100" rx="9" ry="6" fill="${e.noir}"/><path class="pf-bouche" d="M100 106q-5 8-11 4M100 106q5 8 11 4" stroke="#2b2018" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      deco = `<path d="M118 28q14-14 26-6q-10 4-14 14z" fill="#7cc46a"/><path d="M122 30l14-6" stroke="#4f8a3b" stroke-width="2"/>`;
    } else {
      oreilles = `<ellipse cx="74" cy="14" rx="14" ry="38" fill="${f}"/><ellipse cx="74" cy="16" rx="7" ry="28" fill="${e.oreille}"/><ellipse cx="126" cy="14" rx="14" ry="38" transform="rotate(14 126 40)" fill="${f}"/><ellipse cx="126" cy="16" rx="7" ry="28" transform="rotate(14 126 40)" fill="${e.oreille}"/>`;
      museau = `<ellipse cx="100" cy="106" rx="22" ry="15" fill="#fffaf5"/><path d="M94 98h12l-6 6z" fill="#ff8fa8"/><path class="pf-bouche" d="M100 104v6M100 110q-6 6-10 2M100 110q6 6 10 2" stroke="#2b2018" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="95" y="116" width="10" height="8" rx="2" fill="#fff" stroke="#d8cfc6"/>`;
      deco = `<circle cx="100" cy="36" r="7" fill="#ff9f6b"/><path d="M100 30l-4-8M100 30l4-8" stroke="#4f8a3b" stroke-width="3" stroke-linecap="round"/>`;
    }
    const bras = pose === "montre"
      ? `<g class="pf-bras"><path d="M150 170q30-18 44-52" stroke="${T(f, .9)}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M190 120l18-44" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><circle cx="208" cy="76" r="5" fill="#ffd770"/></g>`
      : `<path d="M150 170q18 14 10 34" stroke="${T(f, .9)}" stroke-width="16" stroke-linecap="round" fill="none"/>`;
    return `<svg class="pf" viewBox="0 0 220 260" width="${taille}" height="${Math.round(taille * 260 / 220)}" role="img" aria-label="${e.nom}, le prof ${e.animal}"><defs>${g}</defs>
      <ellipse cx="100" cy="252" rx="58" ry="7" fill="#000" opacity=".15"/>
      <path d="M56 250q-6-70 44-84q50 14 44 84z" fill="url(#${u}v)"/><path d="M100 168v80" stroke="#fffaf0" stroke-width="3" stroke-dasharray="2 8"/>
      <path d="M86 168l14 16 14-16" fill="#fffaf0"/>
      <path d="M50 170q-18 14-10 34" stroke="${T(f, .9)}" stroke-width="16" stroke-linecap="round" fill="none"/>${bras}
      ${oreilles}<ellipse cx="100" cy="84" rx="58" ry="56" fill="url(#${u}f)"/>${deco}${yeuxFond}
      <ellipse cx="78" cy="78" rx="8" ry="10" fill="#2b2018"/><ellipse cx="122" cy="78" rx="8" ry="10" fill="#2b2018"/><circle cx="81" cy="74" r="3" fill="#fff"/><circle cx="125" cy="74" r="3" fill="#fff"/>
      <ellipse cx="62" cy="100" rx="9" ry="5" fill="#ff8fa8" opacity=".5"/><ellipse cx="138" cy="100" rx="9" ry="5" fill="#ff8fa8" opacity=".5"/>
      <circle cx="78" cy="78" r="15" fill="none" stroke="#5b3a29" stroke-width="3"/><circle cx="122" cy="78" r="15" fill="none" stroke="#5b3a29" stroke-width="3"/><path d="M93 78h14" stroke="#5b3a29" stroke-width="3"/>
      ${museau}</svg>`;
  }
  return { ESP, LISTE, svg };
})();
