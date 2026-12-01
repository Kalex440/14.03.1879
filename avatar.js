/* Créateur d'avatar : petits habitants ronds en volume, dessinés en SVG pour ce site
   (dessins originaux, aucune image externe, rien de repris d'un jeu vidéo).
   Un avatar = un petit objet gardé dans le navigateur de l'élève. */
window.Avatar = (function () {
  const PEAUX = ["#ffe0c7", "#f6c9a0", "#e0a678", "#c58459", "#8d5a3b", "#5b3a29", "#ffd9bd", "#e9b386", "#a86b45", "#6e4430"];
  const CHEVEUX = ["#2b2118", "#5a3b22", "#a8652a", "#e3b448", "#c4452f", "#7a4bd1", "#2f7fd6", "#dcdcdc", "#8a5530", "#f3dc8c", "#f08a3c", "#ff9ec4", "#3fb8a0", "#7cc46a"];
  const HAUTS = ["#1f63d6", "#e2453c", "#2e8a3e", "#ffc634", "#7a4bd1", "#ff7eb6", "#13a5a5", "#2b2f45", "#6fb8ff", "#ff9f6b", "#9be07a", "#c99cf0", "#fffaf0", "#8a5a34"];
  const FONDS = ["#dcebff", "#ffe8c7", "#e1f5d8", "#f1e1ff", "#ffe0e6", "#e0f7f7", "#fff6bf", "#e8e8ee", "#cdeef5", "#fbe6c4"];
  const COIFFURES = ["court", "meche", "epis", "frange", "carre", "long", "queue", "couettes", "tresses", "chignon", "boucle", "afro", "crete"];
  const YEUX = ["ronds", "petits", "cils", "joyeux", "clin", "etoiles", "endormis", "etonnes", "lunettes"];
  const BOUCHES = ["sourire", "grand", "chat", "langue", "neutre", "surpris", "bisou"];
  const JOUES = ["rose", "peche", "rousseur", "aucune"];
  const TENUES = ["tshirt", "robe", "salopette", "sweat", "fleurie", "mariniere"];
  const MOTIFS = ["uni", "pois", "rayures", "etoiles", "coeurs"];
  const ACCESSOIRES = ["aucun", "paille", "bonnet", "casquette", "noeud", "fleur", "bandeau", "feuilles", "soleil", "casque"];
  const NOMS = {
    court: "Courts", meche: "Mèche", epis: "En épis", frange: "Frange", carre: "Carré", long: "Longs", queue: "Queue de cheval", couettes: "Couettes", tresses: "Tresses", chignon: "Chignon", boucle: "Bouclés", afro: "Afro", crete: "Crête",
    ronds: "Ronds", petits: "Petits points", cils: "Avec cils", joyeux: "Joyeux", clin: "Clin d'œil", etoiles: "Étoiles", endormis: "Endormis", etonnes: "Étonnés", lunettes: "Lunettes",
    sourire: "Sourire", grand: "Grand sourire", chat: "Petit museau", langue: "Langue tirée", neutre: "Neutre", surpris: "Surpris", bisou: "Bisou",
    rose: "Roses", peche: "Pêche", rousseur: "Taches de rousseur", aucune: "Sans",
    tshirt: "T-shirt", robe: "Robe", salopette: "Salopette", sweat: "Sweat à capuche", fleurie: "Chemise à fleurs", mariniere: "Marinière",
    uni: "Uni", pois: "Pois", rayures: "Rayures", coeurs: "Cœurs",
    aucun: "Aucun", paille: "Chapeau de paille", bonnet: "Bonnet", casquette: "Casquette", noeud: "Nœud", fleur: "Fleur", bandeau: "Bandeau", feuilles: "Couronne de feuilles", soleil: "Lunettes de soleil", casque: "Casque audio"
  };
  /* Réglages proposés dans l'écran « Crée ton personnage » (dans cet ordre) */
  const OPTIONS = [
    { groupe: "Visage", cle: "peau", nom: "Peau", type: "couleur", valeurs: PEAUX },
    { groupe: "Visage", cle: "yeux", nom: "Yeux", type: "forme", valeurs: YEUX },
    { groupe: "Visage", cle: "bouche", nom: "Bouche", type: "forme", valeurs: BOUCHES },
    { groupe: "Visage", cle: "joues", nom: "Joues", type: "forme", valeurs: JOUES },
    { groupe: "Cheveux", cle: "coiffure", nom: "Coiffure", type: "forme", valeurs: COIFFURES },
    { groupe: "Cheveux", cle: "cheveux", nom: "Couleur des cheveux", type: "couleur", valeurs: CHEVEUX },
    { groupe: "Tenue", cle: "tenue", nom: "Tenue", type: "forme", valeurs: TENUES },
    { groupe: "Tenue", cle: "haut", nom: "Couleur de la tenue", type: "couleur", valeurs: HAUTS },
    { groupe: "Tenue", cle: "motif", nom: "Motif", type: "forme", valeurs: MOTIFS },
    { groupe: "Accessoires", cle: "accessoire", nom: "Accessoire", type: "forme", valeurs: ACCESSOIRES },
    { groupe: "Accessoires", cle: "fond", nom: "Fond", type: "couleur", valeurs: FONDS }
  ];
  /* Personnages tout faits (à choisir puis à personnaliser) */
  const PRESETS = [
    { nom: "Coco", cfg: { peau: 1, cheveux: 1, coiffure: "chignon", yeux: "cils", bouche: "sourire", joues: "rose", tenue: "robe", haut: 5, motif: "pois", accessoire: "fleur", fond: 4 } },
    { nom: "Letchi", cfg: { peau: 4, cheveux: 0, coiffure: "afro", yeux: "joyeux", bouche: "grand", joues: "peche", tenue: "fleurie", haut: 3, motif: "uni", accessoire: "aucun", fond: 6 } },
    { nom: "Vanille", cfg: { peau: 0, cheveux: 9, coiffure: "couettes", yeux: "ronds", bouche: "chat", joues: "rousseur", tenue: "salopette", haut: 8, motif: "uni", accessoire: "noeud", fond: 0 } },
    { nom: "Combava", cfg: { peau: 2, cheveux: 13, coiffure: "epis", yeux: "clin", bouche: "langue", joues: "rose", tenue: "tshirt", haut: 2, motif: "etoiles", accessoire: "casquette", fond: 2 } },
    { nom: "Papaye", cfg: { peau: 3, cheveux: 10, coiffure: "long", yeux: "etoiles", bouche: "sourire", joues: "peche", tenue: "mariniere", haut: 1, motif: "rayures", accessoire: "paille", fond: 8 } },
    { nom: "Goyave", cfg: { peau: 7, cheveux: 11, coiffure: "carre", yeux: "cils", bouche: "bisou", joues: "rose", tenue: "sweat", haut: 11, motif: "coeurs", accessoire: "aucun", fond: 3 } },
    { nom: "Tamarin", cfg: { peau: 9, cheveux: 0, coiffure: "tresses", yeux: "ronds", bouche: "grand", joues: "rose", tenue: "robe", haut: 10, motif: "uni", accessoire: "bandeau", fond: 5 } },
    { nom: "Galabé", cfg: { peau: 6, cheveux: 6, coiffure: "meche", yeux: "lunettes", bouche: "sourire", joues: "aucune", tenue: "sweat", haut: 7, motif: "uni", accessoire: "casque", fond: 7 } },
    { nom: "Bichique", cfg: { peau: 8, cheveux: 8, coiffure: "court", yeux: "petits", bouche: "chat", joues: "peche", tenue: "salopette", haut: 13, motif: "uni", accessoire: "bonnet", fond: 9 } },
    { nom: "Mangue", cfg: { peau: 5, cheveux: 3, coiffure: "queue", yeux: "joyeux", bouche: "sourire", joues: "rose", tenue: "fleurie", haut: 9, motif: "uni", accessoire: "feuilles", fond: 1 } },
    { nom: "Zévi", cfg: { peau: 1, cheveux: 12, coiffure: "crete", yeux: "etonnes", bouche: "surpris", joues: "rousseur", tenue: "tshirt", haut: 6, motif: "pois", accessoire: "soleil", fond: 5 } },
    { nom: "Bibasse", cfg: { peau: 2, cheveux: 7, coiffure: "boucle", yeux: "endormis", bouche: "sourire", joues: "rose", tenue: "mariniere", haut: 12, motif: "rayures", accessoire: "aucun", fond: 6 } }
  ];
  const pick = a => a[Math.floor(Math.random() * a.length)], idx = a => Math.floor(Math.random() * a.length);
  const BASE = { peau: 1, cheveux: 1, coiffure: "court", yeux: "ronds", bouche: "sourire", joues: "rose", tenue: "tshirt", haut: 0, motif: "uni", accessoire: "aucun", fond: 0 };
  const defaut = () => ({ ...BASE });
  const aleatoire = () => ({ peau: idx(PEAUX), cheveux: idx(CHEVEUX), coiffure: pick(COIFFURES), yeux: pick(YEUX), bouche: pick(BOUCHES), joues: pick(JOUES), tenue: pick(TENUES), haut: idx(HAUTS), motif: Math.random() < .5 ? "uni" : pick(MOTIFS), accessoire: Math.random() < .35 ? "aucun" : pick(ACCESSOIRES), fond: idx(FONDS) });
  /* anciens avatars : on complète les nouveaux réglages, « chauve » devient « courts » */
  const normalise = c => {
    if (!c || typeof c !== "object") return c;
    const n = { ...BASE, ...c };
    if (n.coiffure === "chauve") n.coiffure = "court";
    return n;
  };
  const valide = c => !!c && typeof c === "object" && !!PEAUX[c.peau] && !!CHEVEUX[c.cheveux] && COIFFURES.includes(c.coiffure) && YEUX.includes(c.yeux) && BOUCHES.includes(c.bouche) && !!HAUTS[c.haut] && !!FONDS[c.fond]
    && JOUES.includes(c.joues || "rose") && TENUES.includes(c.tenue || "tshirt") && MOTIFS.includes(c.motif || "uni") && ACCESSOIRES.includes(c.accessoire || "aucun");

  const teinte = (hex, f) => { const n = parseInt(hex.slice(1), 16); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f)))).map(v => v.toString(16).padStart(2, "0")).join(""); };
  const clair = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16 & 255) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) > 170; };

  function svg(cfg, taille, titre) {
    const c = valide(normalise(cfg)) ? normalise(cfg) : defaut();
    const p = PEAUX[c.peau], h = CHEVEUX[c.cheveux], t = HAUTS[c.haut], fd = FONDS[c.fond];
    const u = "av" + Math.random().toString(36).slice(2, 7), I = s => u + s;
    const rad = (id, col) => `<radialGradient id="${I(id)}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${teinte(col, 1.28)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${teinte(col, .74)}"/></radialGradient>`;
    const encre = "#2b2018", ligne = teinte(h, .72), tl = teinte(t, .72);
    const motifCol = clair(t) ? teinte(t, .62) : teinte(t, 1.55);
    const motifs = {
      pois: `<pattern id="${I("m")}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.2" fill="${motifCol}"/><circle cx="9" cy="9" r="2.2" fill="${motifCol}"/></pattern>`,
      rayures: `<pattern id="${I("m")}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="4" fill="${motifCol}"/></pattern>`,
      etoiles: `<pattern id="${I("m")}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 2l1.8 3.8 4 .4-3 2.7.9 4-3.7-2.1-3.7 2.1.9-4-3-2.7 4-.4z" fill="${motifCol}"/></pattern>`,
      coeurs: `<pattern id="${I("m")}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 13C3 9 2 6.5 4 4.6 5.6 3.2 7.2 4 8 5.4 8.8 4 10.4 3.2 12 4.6 14 6.5 13 9 8 13z" fill="${motifCol}"/></pattern>`
    };
    const motif = c.tenue === "mariniere" ? `<pattern id="${I("m")}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="4.5" fill="${clair(t) ? "#2f5fb0" : "#fffaf0"}"/></pattern>`
      : c.tenue === "fleurie" ? `<pattern id="${I("m")}" width="22" height="22" patternUnits="userSpaceOnUse"><g fill="${clair(t) ? "#ff7eb6" : "#fffaf0"}"><circle cx="6" cy="5" r="2.4"/><circle cx="9.5" cy="7" r="2.4"/><circle cx="8" cy="10.5" r="2.4"/><circle cx="4" cy="10.5" r="2.4"/><circle cx="2.6" cy="7" r="2.4"/></g><circle cx="6" cy="8" r="1.8" fill="#ffd15c"/><path d="M15 16c4-3 6-1 6 2-3 1-5 0-6-2z" fill="${clair(t) ? "#2e8a3e" : "#bff0a0"}"/></pattern>`
      : (motifs[c.motif] || "");
    const aMotif = !!motif;

    /* ---- cheveux derrière la tête ---- */
    const H = `url(#${I("h")})`;
    let arriere = "";
    if (c.coiffure === "long") arriere = `<path d="M20 60C14 110 22 128 40 128H80C98 128 106 110 100 60Z" fill="${H}"/>`;
    if (c.coiffure === "carre") arriere = `<path d="M20 58C16 88 20 100 30 100H90C100 100 104 88 100 58Z" fill="${H}"/>`;
    if (c.coiffure === "queue") arriere = `<path d="M92 50C114 52 116 86 104 104 102 86 98 70 88 62Z" fill="${H}"/>`;
    if (c.coiffure === "couettes") arriere = `<ellipse cx="16" cy="76" rx="11" ry="17" fill="${H}" transform="rotate(16 16 76)"/><ellipse cx="104" cy="76" rx="11" ry="17" fill="${H}" transform="rotate(-16 104 76)"/>`;
    if (c.coiffure === "tresses") arriere = [92, 104, 116].map((y, i) => `<ellipse cx="${22 - i * 1}" cy="${y}" rx="7" ry="7.5" fill="${H}"/><ellipse cx="${98 + i * 1}" cy="${y}" rx="7" ry="7.5" fill="${H}"/>`).join("") + `<path d="M16 122h12M92 122h12" stroke="#ff7eb6" stroke-width="4" stroke-linecap="round"/>`;
    if (c.coiffure === "afro") arriere = `<circle cx="60" cy="54" r="52" fill="${H}"/>`;

    /* ---- corps et tenue ---- */
    const T = `url(#${I("t")})`, M = aMotif ? `<path d="M10 146C10 114 34 104 60 104S110 114 110 146Z" fill="url(#${I("m")})"/>` : "";
    let corps = `<path d="M10 146C10 114 34 104 60 104S110 114 110 146Z" fill="${T}"/>${M}`;
    if (c.tenue === "tshirt") corps += `<path d="M47 104Q60 116 73 104" fill="none" stroke="${tl}" stroke-width="3.2" stroke-linecap="round"/>`;
    if (c.tenue === "mariniere") corps += `<path d="M46 104Q60 118 74 104" fill="${teinte(p, .92)}"/>`;
    if (c.tenue === "robe") corps += `<path d="M42 104Q60 124 78 104" fill="${teinte(p, .92)}"/><path d="M40 104Q60 128 80 104" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="22" cy="118" rx="16" ry="12" fill="${T}"/><ellipse cx="98" cy="118" rx="16" ry="12" fill="${T}"/>`;
    if (c.tenue === "fleurie") corps += `<path d="M44 104L60 126 76 104Z" fill="${teinte(p, .92)}"/><path d="M40 104L52 128 60 118ZM80 104L68 128 60 118Z" fill="${T}" stroke="${tl}" stroke-width="1.5"/><circle cx="60" cy="134" r="2" fill="${tl}"/>`;
    if (c.tenue === "sweat") corps += `<path d="M30 112C34 98 86 98 90 112 80 106 40 106 30 112Z" fill="${teinte(t, .82)}"/><path d="M52 112v14M68 112v14" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round"/><circle cx="52" cy="127" r="2.2" fill="#fffaf0"/><circle cx="68" cy="127" r="2.2" fill="#fffaf0"/><path d="M40 136h40v10H40z" fill="${teinte(t, .85)}" rx="4"/>`;
    if (c.tenue === "salopette") corps = `<path d="M10 146C10 114 34 104 60 104S110 114 110 146Z" fill="url(#${I("ts")})"/><path d="M47 104Q60 116 73 104" fill="none" stroke="#c9b9a0" stroke-width="3" stroke-linecap="round"/><path d="M34 146V124Q34 118 40 118H80Q86 118 86 124V146Z" fill="${T}"/>${aMotif ? `<path d="M34 146V124Q34 118 40 118H80Q86 118 86 124V146Z" fill="url(#${I("m")})"/>` : ""}<path d="M38 120L32 106M82 120L88 106" stroke="${T}" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="123" r="3" fill="#ffd15c" stroke="${tl}"/><circle cx="80" cy="123" r="3" fill="#ffd15c" stroke="${tl}"/><rect x="50" y="128" width="20" height="10" rx="3" fill="none" stroke="${tl}" stroke-width="2"/>`;
    corps += `<path d="M20 124C26 112 40 107 52 106" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>`;

    /* ---- tête ---- */
    const P = `url(#${I("p")})`;
    const tete = `<rect x="50" y="88" width="20" height="20" rx="9" fill="${teinte(p, .82)}"/>
      <circle cx="22" cy="68" r="8" fill="${P}"/><circle cx="98" cy="68" r="8" fill="${P}"/>
      <ellipse cx="60" cy="62" rx="39" ry="37" fill="${P}"/>
      <ellipse cx="44" cy="40" rx="13" ry="7" fill="#fff" opacity=".22" transform="rotate(-20 44 40)"/>`;

    /* ---- cheveux devant ---- */
    const calotte = `<path d="M20 64C16 26 40 16 60 16S104 26 100 64C94 46 82 38 70 38 64 46 52 48 44 42 36 44 26 52 20 64Z" fill="${H}"/>`;
    const reflet = `<path d="M38 26Q52 18 68 20" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="5" stroke-linecap="round"/>`;
    let avant = "";
    switch (c.coiffure) {
      case "court": case "long": case "queue": case "couettes": case "tresses": avant = calotte; break;
      case "chignon": avant = `<circle cx="60" cy="14" r="14" fill="${H}"/>` + calotte; break;
      case "meche": avant = `<path d="M20 66C14 26 40 14 62 15S106 28 100 62C96 50 88 44 80 42 66 54 40 60 20 66Z" fill="${H}"/>`; break;
      case "epis": avant = `<path d="M20 64L18 40 30 42 30 24 42 30 48 12 58 26 70 12 76 28 90 22 90 40 102 40 100 64C94 48 82 40 70 40 60 48 44 46 38 42 30 46 24 54 20 64Z" fill="${H}"/>`; break;
      case "frange": avant = `<path d="M20 66C14 22 106 22 100 66 98 54 96 50 94 46 82 48 70 44 60 46 48 44 34 48 24 46 22 52 21 58 20 66Z" fill="${H}"/>`; break;
      case "carre": avant = `<path d="M20 70C14 22 106 22 100 70 98 56 96 50 92 46 78 50 64 42 60 44 54 42 40 50 28 46 24 52 21 60 20 70Z" fill="${H}"/>`; break;
      case "boucle": avant = [[28, 44], [38, 30], [52, 22], [68, 22], [82, 30], [92, 44], [20, 60], [100, 60]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="${H}"/>`).join(""); break;
      case "afro": avant = `<path d="M22 58C24 30 44 22 60 22S96 30 98 58C88 44 76 40 60 42 44 40 32 44 22 58Z" fill="${H}"/>`; break;
      case "crete": avant = `<path d="M60 0C72 8 74 28 70 40 64 36 56 36 50 40 46 28 48 8 60 0Z" fill="${H}"/><path d="M24 58C26 44 34 40 44 42M96 58C94 44 86 40 76 42" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`; break;
    }
    if (c.coiffure !== "crete") avant += reflet;

    /* ---- yeux ---- */
    const oeil = x => `<ellipse cx="${x}" cy="66" rx="6" ry="8" fill="${encre}"/><ellipse cx="${x}" cy="69" rx="3.8" ry="3.2" fill="#5a3e2e"/><circle cx="${x + 2.2}" cy="62.8" r="2.4" fill="#fff"/><circle cx="${x - 2}" cy="70" r="1.1" fill="#fff"/>`;
    const sourcils = `<path d="M38 52q7-4 13 0M69 52q6-4 13 0" fill="none" stroke="${ligne}" stroke-width="2.6" stroke-linecap="round"/>`;
    let ye = "";
    switch (c.yeux) {
      case "ronds": ye = sourcils + oeil(45) + oeil(75); break;
      case "petits": ye = sourcils + `<circle cx="45" cy="66" r="3.6" fill="${encre}"/><circle cx="75" cy="66" r="3.6" fill="${encre}"/><circle cx="46.2" cy="64.8" r="1.1" fill="#fff"/><circle cx="76.2" cy="64.8" r="1.1" fill="#fff"/>`; break;
      case "cils": ye = oeil(45) + oeil(75) + `<path d="M38 60l-4-3M40 58l-2-4M82 60l4-3M80 58l2-4" stroke="${encre}" stroke-width="2.2" stroke-linecap="round"/>`; break;
      case "joyeux": ye = `<path d="M38 68Q45 58 52 68M68 68Q75 58 82 68" fill="none" stroke="${encre}" stroke-width="3.6" stroke-linecap="round"/>`; break;
      case "clin": ye = sourcils + oeil(45) + `<path d="M68 67Q75 61 82 67" fill="none" stroke="${encre}" stroke-width="3.6" stroke-linecap="round"/>`; break;
      case "etoiles": ye = [45, 75].map(x => `<ellipse cx="${x}" cy="66" rx="7" ry="8.5" fill="${encre}"/><path d="M${x} 59.5l1.9 4 4.3.5-3.2 2.9.9 4.2-3.9-2.2-3.9 2.2.9-4.2-3.2-2.9 4.3-.5z" fill="#ffe27a"/>`).join(""); break;
      case "endormis": ye = `<path d="M38 66Q45 72 52 66M68 66Q75 72 82 66" fill="none" stroke="${encre}" stroke-width="3.4" stroke-linecap="round"/>`; break;
      case "etonnes": ye = `<path d="M37 48q8-6 15-1M68 47q7-5 15 1" fill="none" stroke="${ligne}" stroke-width="2.6" stroke-linecap="round"/><circle cx="45" cy="66" r="8" fill="#fff" stroke="${encre}" stroke-width="1.8"/><circle cx="75" cy="66" r="8" fill="#fff" stroke="${encre}" stroke-width="1.8"/><circle cx="45" cy="66" r="3.4" fill="${encre}"/><circle cx="75" cy="66" r="3.4" fill="${encre}"/>`; break;
      case "lunettes": ye = oeil(45) + oeil(75) + `<circle cx="45" cy="66" r="12" fill="#fff" fill-opacity=".25" stroke="#3b2a1c" stroke-width="2.6"/><circle cx="75" cy="66" r="12" fill="#fff" fill-opacity=".25" stroke="#3b2a1c" stroke-width="2.6"/><path d="M57 65Q60 62 63 65" fill="none" stroke="#3b2a1c" stroke-width="2.6"/>`; break;
    }
    /* ---- joues ---- */
    const jc = c.joues === "peche" ? "#ffad7a" : "#ff8c9c";
    let jo = "";
    if (c.joues === "rose" || c.joues === "peche") jo = `<ellipse cx="34" cy="80" rx="8" ry="5" fill="${jc}" opacity=".55"/><ellipse cx="86" cy="80" rx="8" ry="5" fill="${jc}" opacity=".55"/>`;
    if (c.joues === "rousseur") jo = [[30, 78], [35, 81], [38, 77], [82, 77], [85, 81], [90, 78]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="1.4" fill="${teinte(p, .62)}"/>`).join("");
    /* ---- bouche ---- */
    let bo = "";
    switch (c.bouche) {
      case "sourire": bo = `<path d="M51 84Q60 93 69 84" fill="none" stroke="#7a3a2a" stroke-width="3" stroke-linecap="round"/>`; break;
      case "grand": bo = `<path d="M49 82Q60 98 71 82Z" fill="#b8434f" stroke="#7a3a2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M54 90q6 4 12 0" fill="#ff9aa8"/>`; break;
      case "chat": bo = `<path d="M50 84q5 5 10 0q5 5 10 0" fill="none" stroke="#7a3a2a" stroke-width="2.8" stroke-linecap="round"/>`; break;
      case "langue": bo = `<path d="M50 83Q60 92 70 83" fill="none" stroke="#7a3a2a" stroke-width="2.8" stroke-linecap="round"/><path d="M58 88q3 8 8 0" fill="#ff8a9a" stroke="#7a3a2a" stroke-width="1.6"/>`; break;
      case "neutre": bo = `<path d="M53 86H67" stroke="#7a3a2a" stroke-width="3" stroke-linecap="round"/>`; break;
      case "surpris": bo = `<ellipse cx="60" cy="87" rx="5" ry="6" fill="#b8434f" stroke="#7a3a2a" stroke-width="2"/>`; break;
      case "bisou": bo = `<path d="M57 82q6 2 2 5q4 3-2 5" fill="none" stroke="#7a3a2a" stroke-width="2.8" stroke-linecap="round"/><path d="M76 82c-3-3-1-6 1.5-4.5 2.5-1.5 4.5 1.5 1.5 4.5l-1.5 1.5z" fill="#ff7e96"/>`; break;
    }
    /* ---- accessoires ---- */
    let ac = "";
    switch (c.accessoire) {
      case "paille": ac = `<ellipse cx="60" cy="34" rx="56" ry="13" fill="url(#${I("pa")})" stroke="#c9a24f" stroke-width="2"/><path d="M32 34C32 2 88 2 88 34Z" fill="url(#${I("pa")})" stroke="#c9a24f" stroke-width="2"/><path d="M33 28H87" stroke="#e86a6a" stroke-width="6"/><path d="M40 18q20-6 40 0" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>`; break;
      case "bonnet": ac = `<path d="M18 46C16 10 104 10 102 46Z" fill="url(#${I("ac")})"/><rect x="16" y="38" width="88" height="14" rx="7" fill="${teinte(t, .82)}"/><circle cx="60" cy="8" r="9" fill="#fffaf0"/>`; break;
      case "casquette": ac = `<path d="M20 44C18 12 102 12 100 44Z" fill="url(#${I("ac")})"/><path d="M60 40C84 36 112 38 116 46 100 50 76 48 60 46Z" fill="${teinte(t, .8)}"/><circle cx="60" cy="16" r="3" fill="${teinte(t, .7)}"/>`; break;
      case "noeud": ac = `<g transform="translate(88 28) rotate(18)"><path d="M0 0L-16-10V10ZM0 0L16-10V10Z" fill="url(#${I("ac")})" stroke="${tl}" stroke-width="1.5" stroke-linejoin="round"/><circle r="5" fill="${teinte(t, .85)}"/></g>`; break;
      case "fleur": ac = `<g transform="translate(90 34)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="6" ry="9" fill="#ff7e9e" transform="rotate(${a})"/>`).join("")}<circle r="4.5" fill="#ffd15c"/></g>`; break;
      case "bandeau": ac = `<path d="M20 48C30 30 90 30 100 48" fill="none" stroke="url(#${I("ac")})" stroke-width="9" stroke-linecap="round"/><g transform="translate(96 42)"><path d="M0 0L10-8 12 6Z" fill="${teinte(t, .85)}"/></g>`; break;
      case "feuilles": ac = [[26, 40, -50], [36, 28, -30], [50, 21, -10], [70, 21, 10], [84, 28, 30], [94, 40, 50]].map(q => `<path d="M0 0c-6-6-6-14 0-18 6 4 6 12 0 18z" fill="${q[0] % 20 ? "#6cc252" : "#8fd86a"}" stroke="#3f8a3b" stroke-width="1.2" transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})"/>`).join("") + `<circle cx="60" cy="18" r="3.5" fill="#ff8fb0"/>`; break;
      case "soleil": ac = `<rect x="31" y="58" width="26" height="17" rx="8" fill="#2b2f45"/><rect x="63" y="58" width="26" height="17" rx="8" fill="#2b2f45"/><path d="M57 63h6M31 62l-9-3M89 62l9-3" stroke="#2b2f45" stroke-width="3" stroke-linecap="round"/><path d="M36 62l8 0M68 62l8 0" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/>`; break;
      case "casque": ac = `<path d="M18 62C14 10 106 10 102 62" fill="none" stroke="#3b3f55" stroke-width="7" stroke-linecap="round"/><rect x="8" y="54" width="18" height="26" rx="8" fill="url(#${I("ac")})" stroke="#3b3f55" stroke-width="2"/><rect x="94" y="54" width="18" height="26" rx="8" fill="url(#${I("ac")})" stroke="#3b3f55" stroke-width="2"/>`; break;
    }
    const taillePx = taille || 96;
    return `<svg class="avsvg" viewBox="0 0 120 140" width="${taillePx}" height="${Math.round(taillePx * 140 / 120)}" role="img" aria-label="${titre || "Avatar"}" xmlns="http://www.w3.org/2000/svg">
      <defs><clipPath id="${I("c")}"><rect x="0" y="0" width="120" height="140" rx="26"/></clipPath>
      <radialGradient id="${I("f")}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="${teinte(fd, 1.35)}"/><stop offset="1" stop-color="${fd}"/></radialGradient>
      ${rad("p", p)}${rad("h", h)}${rad("t", t)}${rad("ts", "#fffaf0")}${rad("ac", t)}${rad("pa", "#f3d488")}${motif}</defs>
      <g clip-path="url(#${I("c")})"><rect width="120" height="140" fill="url(#${I("f")})"/>
      <ellipse cx="60" cy="146" rx="56" ry="10" fill="#000" opacity=".08"/>
      ${arriere}${corps}${tete}${avant}${jo}${ye}${bo}${ac}</g></svg>`;
  }
  return { PEAUX, CHEVEUX, HAUTS, FONDS, COIFFURES, YEUX, BOUCHES, JOUES, TENUES, MOTIFS, ACCESSOIRES, NOMS, OPTIONS, PRESETS, defaut, aleatoire, valide, normalise, svg };
})();
