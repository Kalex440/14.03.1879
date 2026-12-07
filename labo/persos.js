/* =====================================================================
   Personnages du Labo ECE (dessins originaux en SVG, d'après la maquette) :
   - panda(t) : Pr Bambou, le prof panda à lunettes rondes, en blouse
   - chat(t)  : Pr Minou, le chat gris-mauve du labo, en blouse
   - eleve(t) : l'élève de face, cheveux châtains, grands yeux bruns, blouse blanche, mains sur son cahier
   t = largeur en pixels. Les bras qui saluent ont la classe « lb-coucou ».
   ===================================================================== */
window.LaboPersos = (function () {
  "use strict";
  let n = 0;
  const id = () => "lp" + (++n) + Math.random().toString(36).slice(2, 5);

  /* blouse blanche + chemise bleue + cravate (commune au panda et au chat) */
  function blouse(u, cravate) {
    return `<path d="M38 238c0-46 22-78 62-82c40 4 62 36 62 82z" fill="url(#${u}b)"/>
      <path d="M100 158l-17 4 17 40 17-40z" fill="#6aa7e0"/><path d="M93 166l7 3 7-3-3 8 4 24-8 8-8-8 4-24z" fill="${cravate}"/>
      <path d="M100 160l-26 6 12 26 14 46M100 160l26 6-12 26-14 46" fill="none" stroke="#d5d9e6" stroke-width="3" stroke-linejoin="round"/>
      <path d="M75 166l11 26-9 2 23 44M125 166l-11 26 9 2-23 44" fill="#fdfdff"/>
      <circle cx="108" cy="208" r="3" fill="#e08a3c"/><circle cx="106" cy="226" r="3" fill="#e08a3c"/>
      <path d="M124 200h20v14h-20z" fill="#eef0f6" stroke="#d5d9e6" stroke-width="1.5"/><path d="M130 192v14" stroke="#3b6fa8" stroke-width="3" stroke-linecap="round"/><path d="M137 194v12" stroke="#d0392b" stroke-width="3" stroke-linecap="round"/>`;
  }
  const defsBlouse = u => `<linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#eef0f7"/><stop offset="1" stop-color="#d7dbe8"/></linearGradient>`;

  /* ---------- Pr Bambou, le panda ---------- */
  function panda(t = 130) {
    const u = id();
    return `<svg class="lp lp-panda" viewBox="-16 0 232 240" width="${t}" height="${Math.round(t * 240 / 232)}" role="img" aria-label="Pr Bambou, le prof panda, qui te salue">
      <defs>${defsBlouse(u)}<radialGradient id="${u}t" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f6f4ee"/><stop offset="1" stop-color="#dcd8cf"/></radialGradient></defs>
      <ellipse cx="100" cy="236" rx="64" ry="5" fill="#000" opacity=".12"/>
      ${blouse(u, "#8b3a2e")}
      <path d="M44 214c-8-18-4-34 8-46" stroke="#e9ebf3" stroke-width="22" stroke-linecap="round" fill="none"/>
      <g class="lb-coucou" style="transform-origin:150px 176px"><path d="M148 180c22-4 38-16 44-36" stroke="#f1f2f8" stroke-width="22" stroke-linecap="round" fill="none"/>
        <ellipse cx="196" cy="128" rx="14" ry="16" fill="#2e2b2f"/><path d="M185 118q-2-8 4-10M193 114q0-8 6-8M202 116q2-7 7-5" stroke="#2e2b2f" stroke-width="6" stroke-linecap="round" fill="none"/></g>
      <circle cx="46" cy="40" r="23" fill="#2e2b2f"/><circle cx="154" cy="40" r="23" fill="#2e2b2f"/><circle cx="48" cy="42" r="11" fill="#45414a"/><circle cx="152" cy="42" r="11" fill="#45414a"/>
      <ellipse cx="100" cy="94" rx="74" ry="64" fill="url(#${u}t)"/>
      <ellipse cx="70" cy="96" rx="22" ry="17" transform="rotate(-18 70 96)" fill="#2e2b2f"/><ellipse cx="130" cy="96" rx="22" ry="17" transform="rotate(18 130 96)" fill="#2e2b2f"/>
      <path d="M60 99q10-11 20 0M120 99q10-11 20 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
      <g fill="none" stroke="#3a2a22" stroke-width="3.5"><circle cx="70" cy="97" r="20"/><circle cx="130" cy="97" r="20"/><path d="M90 95q10-5 20 0M50 93l-14-6M150 93l14-6"/></g>
      <ellipse cx="66" cy="88" rx="6" ry="3" fill="#fff" opacity=".35"/><ellipse cx="126" cy="88" rx="6" ry="3" fill="#fff" opacity=".35"/>
      <ellipse cx="46" cy="124" rx="11" ry="7" fill="#ffadb9" opacity=".7"/><ellipse cx="154" cy="124" rx="11" ry="7" fill="#ffadb9" opacity=".7"/>
      <path d="M92 114q8-5 16 0q-2 7-8 9q-6-2-8-9z" fill="#2e2b2f"/>
      <path class="lp-bouche" d="M88 128q12 16 24 0q-2 0-12 2q-10-2-12-2z" fill="#8c2f3b"/><path d="M93 135q7 6 14 0q-7-3-14 0z" fill="#ff8f9e"/><path d="M100 123v6" stroke="#2e2b2f" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- Pr Minou, le chat ---------- */
  function chat(t = 110) {
    const u = id(), f = "#aaa6c8", fd = "#8d88ad";
    return `<svg class="lp lp-chat" viewBox="-16 0 232 240" width="${t}" height="${Math.round(t * 240 / 232)}" role="img" aria-label="Pr Minou, le chat du labo">
      <defs>${defsBlouse(u)}<radialGradient id="${u}t" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#bdb9d8"/><stop offset=".75" stop-color="${f}"/><stop offset="1" stop-color="${fd}"/></radialGradient></defs>
      <ellipse cx="100" cy="236" rx="64" ry="5" fill="#000" opacity=".12"/>
      ${blouse(u, "#c0392b")}<circle cx="114" cy="172" r="4" fill="#f2c14e"/>
      <path d="M156 214c8-18 4-34-8-46" stroke="#e9ebf3" stroke-width="22" stroke-linecap="round" fill="none"/>
      <g class="lb-coucou" style="transform-origin:52px 176px"><path d="M52 180c-22-4-38-16-44-36" stroke="#f1f2f8" stroke-width="22" stroke-linecap="round" fill="none"/>
        <ellipse cx="4" cy="128" rx="14" ry="16" fill="${f}"/><ellipse cx="4" cy="132" rx="7" ry="6" fill="#f4f1f8"/><path d="M-4 116q2-6 6-6M6 113q3-6 7-4" stroke="${fd}" stroke-width="3" stroke-linecap="round" fill="none"/></g>
      <path d="M34 72L40 6l52 36z" fill="${f}"/><path d="M44 58l3-38 30 24z" fill="#f4b8c8"/><path d="M166 72L160 6l-52 36z" fill="${f}"/><path d="M156 58l-3-38-30 24z" fill="#f4b8c8"/>
      <ellipse cx="100" cy="96" rx="76" ry="62" fill="url(#${u}t)"/>
      <path d="M86 38q4 14 0 24M100 36v26M114 38q-4 14 0 24" stroke="${fd}" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 100q20-12 46 0q8 10 28 10q20 0 28-10q26-12 46 0c-2 30-34 52-74 52s-72-22-74-52z" fill="#f6f3fa"/>
      <path d="M58 96q12-14 24 0M118 96q12-14 24 0" stroke="#3b2f3f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M56 94l-6-3M144 94l6-3" stroke="#3b2f3f" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="54" cy="118" rx="11" ry="7" fill="#ffadb9" opacity=".75"/><ellipse cx="146" cy="118" rx="11" ry="7" fill="#ffadb9" opacity=".75"/>
      <path d="M94 112h12l-6 6z" fill="#f08aa2"/>
      <path class="lp-bouche" d="M100 118q-4 10-12 6M100 118q4 10 12 6" stroke="#3b2f3f" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M93 125q7 8 14 0q-7 2-14 0z" fill="#e35b78"/>
      <path d="M34 110h-20M36 118l-18 6M166 110h20M164 118l18 6" stroke="${fd}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- l'élève, de face, à sa paillasse ---------- */
  function eleve(t = 150) {
    const u = id();
    const oeil = x => `<ellipse cx="${x}" cy="104" rx="11" ry="14" fill="#3a2216"/><ellipse cx="${x}" cy="107" rx="8" ry="10" fill="#7a4626"/><ellipse cx="${x}" cy="110" rx="5" ry="5" fill="#a8683a" opacity=".8"/>
      <circle cx="${x - 3}" cy="98" r="4.2" fill="#fff"/><circle cx="${x + 4}" cy="111" r="2" fill="#fff"/>`;
    return `<svg class="lp lp-eleve" viewBox="0 0 200 210" width="${t}" height="${Math.round(t * 1.05)}" role="img" aria-label="Toi, l'élève, à ta paillasse">
      <defs>${defsBlouse(u)}<radialGradient id="${u}h" cx=".45" cy=".2" r=".9"><stop offset="0" stop-color="#a26b42"/><stop offset=".55" stop-color="#7a4a2a"/><stop offset="1" stop-color="#55311a"/></radialGradient>
        <radialGradient id="${u}p" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffe3cf"/><stop offset="1" stop-color="#f3c3a2"/></radialGradient></defs>
      <path d="M36 210c0-40 26-62 64-64c38 2 64 24 64 64z" fill="url(#${u}b)"/>
      <path d="M100 148l-16 4 16 34 16-34z" fill="#2f3b57"/><path d="M100 150l-22 6 10 22 12 20M100 150l22 6-10 22-12 20" fill="none" stroke="#d5d9e6" stroke-width="3"/>
      <path d="M44 196q10-26 28-30M156 196q-10-26-28-30" stroke="#eceef5" stroke-width="20" stroke-linecap="round" fill="none"/>
      <rect x="58" y="184" width="84" height="26" rx="3" fill="#fffdf6" stroke="#d9cfb8" stroke-width="2"/><path d="M100 184v26M66 192h26M66 199h22M108 192h26M108 199h20" stroke="#c9bfa8" stroke-width="1.5"/>
      <ellipse cx="66" cy="190" rx="10" ry="8" fill="#ffe0c9"/><ellipse cx="134" cy="190" rx="10" ry="8" fill="#ffe0c9"/>
      <rect x="90" y="132" width="20" height="18" rx="6" fill="#f3c3a2"/>
      <ellipse cx="42" cy="104" rx="10" ry="13" fill="#f3c3a2"/><ellipse cx="158" cy="104" rx="10" ry="13" fill="#f3c3a2"/>
      <ellipse cx="100" cy="98" rx="58" ry="52" fill="url(#${u}p)"/>
      <path d="M36 102C26 54 56 14 100 14S174 54 164 102Q160 90 156 80Q152 90 146 94Q144 78 138 66Q132 82 122 90Q120 74 112 62Q106 78 98 88Q94 72 86 62Q80 80 70 90Q70 76 64 66Q58 82 48 92Q44 86 42 78Q40 92 36 102z" fill="url(#${u}h)" stroke="#55311a" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M98 18q-6-14 6-16q-4 8 2 14z" fill="#7a4a2a"/>
      <path d="M38 96q-6 10 0 20q2-12 6-18zM164 96q6 10 0 20q-2-12-6-18z" fill="#6b3f22"/>
      <path d="M60 36q20-16 50-14q-26 6-40 22zM118 26q22 6 30 26q-14-12-30-16z" fill="#c08a5c" opacity=".55"/>
      <path d="M86 62q-4 14-14 24M112 62q0 14-8 22M138 66q2 12-6 20" stroke="#5e381f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>
      <path d="M66 86q9-5 18-1M116 85q9-4 18 1" stroke="#6b3f22" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${oeil(76)}${oeil(124)}
      <ellipse cx="62" cy="122" rx="10" ry="6" fill="#ff9fae" opacity=".6"/><ellipse cx="138" cy="122" rx="10" ry="6" fill="#ff9fae" opacity=".6"/>
      <path d="M98 117q2 2 4 0" stroke="#d99a7a" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path class="lp-bouche" d="M90 126q10 9 20 0q-10 3-20 0z" fill="#b5484f"/><path d="M90 126q10 9 20 0" stroke="#7a2f33" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  return { panda, chat, eleve };
})();
