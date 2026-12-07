/* =====================================================================
   Sujets du Labo ECE (labo/labo.js). Un sujet =
     id, titre, emoji, domaine, niveau, resume, mission
     init()            → valeurs tirées au hasard pour cet essai
     contexte(d), donnees(d) → texte du sujet (HTML)
     requis            → matériel indispensable (["a","b"] = l'un ou l'autre)
     securite          → protections obligatoires
     acceptes          → matériel utile mais pas obligatoire
     pieges            → matériel à ne pas prendre, avec l'explication
     ordre             → les étapes du protocole, dans le bon ordre
     manip(zone, ctx)  → la manipulation simulée ; ctx.noter(résultat, lignes)
     verifier(res, d)  → { ok, msg } : ce que dit le prof à l'appel
     questions(res, d) → questions (QCM : opts + ok ; calcul : num + unite + tol)
     aide              → coups de main de Pr Minou par phase
     astuces           → l'astuce du prof affichée à chaque étape
   ===================================================================== */
window.LaboSujets = (function () {
  "use strict";
  const fr = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",").replace("-", "−");
  const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const sci = (x, n = 3) => { if (!x) return "0"; const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return e === 0 ? fr(m, n - 1) : `${fr(m, n - 1)} × 10${String(e).split("").map(c => SUP[c]).join("")}`; };
  const alea = (a, b, pas) => { const x = a + Math.random() * (b - a); return pas ? Math.round(x / pas) * pas : x; };
  const bruit = a => (Math.random() * 2 - 1) * a;
  const liste = L => `<ul>${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const bt = (id, txt, cls = "") => `<button type="button" class="lb-btn ${cls}" id="${id}">${txt}</button>`;

  /* ================= 1. Titrage colorimétrique du vinaigre ================= */
  const titrage = {
    id: "titrage-vinaigre", titre: "Le vinaigre est-il conforme ?", emoji: "🍶", domaine: "Chimie", niveau: "Terminale",
    resume: "Titrage colorimétrique d'un vinaigre par la soude, avec la burette au goutte à goutte.",
    mission: "Réaliser le titrage, obtenir un volume équivalent plausible et répondre aux questions.",
    init: () => ({ Veq: alea(8.4, 10.6, .05), cB: 0.100, VA: 10.0 }),
    contexte: () => `<p>L'étiquette d'un vinaigre d'alcool indique « 6° », soit environ 1 mol/L d'acide éthanoïque. Pour le vérifier, on a <b>dilué ce vinaigre 10 fois</b> : on obtient la solution S.</p><p>Tu dois déterminer la concentration <i>c</i><sub>A</sub> en acide éthanoïque de S par un <b>titrage colorimétrique</b> avec une solution d'hydroxyde de sodium (soude).</p>`,
    donnees: d => liste([`Prise d'essai : <i>V</i><sub>A</sub> = ${fr(d.VA, 1)} mL de solution S`, `Soude : <i>c</i><sub>B</sub> = 1,00 × 10⁻¹ mol/L (corrosive)`, `Réaction support : CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O`, `pH à l'équivalence ≈ 8,7`, `Zones de virage : hélianthine 3,1 – 4,4 ; BBT 6,0 – 7,6 ; phénolphtaléine 8,2 – 10,0`]),
    requis: ["burette", "pipette_jaugee", "propipette", ["erlenmeyer", "becher"], "agitateur_mag", "statif", "phenol", "sol_titrante"],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["becher", "erlenmeyer", "pissette", "eau_dist", "papier_abs", "etiquettes", "bidons", "entonnoir", "agitateur_verre", "phmetre"],
    pieges: { eprouvette: "pas assez précise pour prélever la prise d'essai : il faut une pipette jaugée.", pipette_graduee: "pour prélever exactement 10,0 mL, la pipette jaugée est plus précise.", helianthine: "sa zone de virage (3,1 – 4,4) ne contient pas le pH à l'équivalence (≈ 8,7).", bbt: "sa zone de virage (6,0 – 7,6) ne contient pas le pH à l'équivalence (≈ 8,7).", fiole_jaugee: "elle sert à préparer une solution de volume précis, pas à titrer." },
    ordre: ["Mettre blouse, lunettes et gants", "Rincer la burette avec la soude, la remplir et ajuster le zéro", "Prélever 10,0 mL de solution S à la pipette jaugée munie d'une propipette", "Verser dans l'erlenmeyer, ajouter 2 à 3 gouttes de phénolphtaléine et lancer l'agitation", "Verser la soude mL par mL, puis goutte à goutte près de l'équivalence", "Noter le volume équivalent à la première teinte rose qui persiste"],
    astuces: ["Les données du sujet t'indiquent quel indicateur coloré choisir : compare les zones de virage au pH à l'équivalence.", "On prépare toujours la burette avant de prélever la solution à titrer.", "Près de l'équivalence, le rose apparaît puis disparaît : c'est le moment de passer au goutte à goutte !", "c<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub> : vérifie que ton résultat a du sens (le vinaigre contient environ 1 mol/L d'acide)."],
    aide: {
      materiel: ["Il te faut de quoi prélever <b>précisément</b> 10,0 mL de S, de quoi verser la soude en lisant le volume, un récipient pour le mélange, de quoi agiter et de quoi tenir la burette.", "N'oublie pas l'<b>indicateur coloré</b> : compare les zones de virage au pH à l'équivalence (≈ 8,7). Et la soude est corrosive : protège tes yeux et tes mains.", "La liste complète : burette + statif, pipette jaugée + propipette, erlenmeyer, agitateur magnétique, phénolphtaléine, soude, blouse, lunettes, gants."],
      protocole: ["Commence par te protéger, puis prépare la burette (rinçage, remplissage, zéro).", "La lecture de V<sub>E</sub> est forcément la dernière étape, et l'indicateur s'ajoute avant de titrer."],
      manip: ["Verse 1 mL à la fois au début. Dès que le rose apparaît un instant puis disparaît, passe à la goutte à goutte.", "L'équivalence, c'est la <b>première goutte</b> qui donne un rose pâle qui reste. Si c'est fuchsia, tu as dépassé : clique sur « Nouvel essai ».", "Astuce de pro : un premier titrage rapide te donne une idée de V<sub>E</sub>, le deuxième se fait goutte à goutte autour de cette valeur."],
      questions: ["À l'équivalence : n(acide) = n(HO⁻ versés), donc c<sub>A</sub> × V<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub>, soit c<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub> (mêmes unités pour les volumes).", "Pour revenir au vinaigre, multiplie par le facteur de dilution : 10."]
    },
    manip(z, ctx) {
      const d = ctx.d; let V = 0, essai = 1;
      const g = [];
      for (let i = 0; i <= 25; i++) { const y = 30 + 8 * i; g.push(`<line x1="${i % 5 ? 120 : 114}" x2="126" y1="${y}" y2="${y}"/>`); if (i % 5 === 0) g.push(`<text x="108" y="${y + 4}" text-anchor="end">${i}</text>`); }
      z.innerHTML = `<div class="lb-manip-l">
        <svg viewBox="0 0 240 362" class="lb-svg lb-svg-tit" role="img" aria-label="Burette au-dessus d'un erlenmeyer posé sur un agitateur magnétique">
          <rect x="14" y="352" width="120" height="8" rx="3" fill="#7b8494"/><rect x="38" y="8" width="7" height="346" fill="#9aa3b2"/><rect x="38" y="116" width="80" height="7" rx="2" fill="#9aa3b2"/>
          <rect x="110" y="18" width="16" height="214" rx="3" fill="#f4fbff" stroke="#6f8fb8" stroke-width="2"/>
          <rect id="tLiq" x="112" y="30" width="12" height="200" fill="#d4ebff"/>
          <g class="lb-grad" stroke="#40618f" stroke-width="1" font-size="9" fill="#40618f">${g.join("")}</g>
          <path d="M112 232h12l-4 30h-4z" fill="#f4fbff" stroke="#6f8fb8" stroke-width="2"/><rect x="104" y="240" width="28" height="6" rx="2" fill="#4c5566"/>
          <circle id="tGoutte" cx="118" cy="266" r="3" fill="#cfe6ff" opacity="0"/>
          <rect x="58" y="338" width="120" height="16" rx="4" fill="#4c5566"/><circle cx="160" cy="346" r="3" fill="#7ee08c"/>
          <path id="tErl" d="M84 312H152L162 330Q163 336 157 336H79Q73 336 74 330Z" fill="#eef6ff"/>
          <path d="M107 270v14L74 330q-2 6 5 6h78q7 0 5-6L129 284v-14" fill="none" stroke="#6f8fb8" stroke-width="2.5"/>
          <rect class="lb-barreau" x="110" y="329" width="16" height="4" rx="2" fill="#fff" stroke="#8a93a3"/>
        </svg></div>
        <div class="lb-manip-r">
          <div class="lb-lecture">Volume de soude versé<br><b id="tV">0,00 mL</b></div>
          <div class="lb-btns">${bt("t1", "Verser 1 mL")}${bt("t05", "Verser 0,5 mL")}${bt("tg", "💧 1 goutte (0,05 mL)")}</div>
          <div class="lb-btns">${bt("tNote", "📝 Noter le volume", "lb-btn-vert")}${bt("tRe", "🔁 Nouvel essai", "lb-btn-clair")}</div>
          <p class="lb-petit">Essai n° <b id="tEs">1</b> · Burette de 25 mL · L'agitation est en marche.</p></div>`;
      const q = s => z.querySelector(s);
      const couleur = () => { const x = V - d.Veq; return x < -1e-9 ? "#eef6ff" : x < .16 ? "#f8c4dc" : x < .6 ? "#f07ab2" : "#d0247a"; };
      const maj = (flash) => {
        q("#tV").textContent = ctx.fr(V) + " mL"; q("#tLiq").setAttribute("y", 30 + 8 * V); q("#tLiq").setAttribute("height", Math.max(0, 200 - 8 * V));
        const e = q("#tErl"); e.style.fill = flash ? "#f8c4dc" : couleur();
        if (flash) setTimeout(() => { e.style.fill = couleur(); }, 450);
        const go = q("#tGoutte"); go.classList.remove("tombe"); void go.getBoundingClientRect(); go.classList.add("tombe");
      };
      const verse = dv => {
        if (V + dv > 25.001) { ctx.msg("La burette est vide ! Clique sur « Nouvel essai ».", "ko"); return; }
        V = Math.round((V + dv) * 100) / 100;
        const proche = V < d.Veq && d.Veq - V < 1;
        maj(proche);
        ctx.msg(V >= d.Veq ? (V - d.Veq < .16 ? "La solution est rose pâle et la couleur reste…" : "La solution est rose fuchsia.") : proche ? "Une teinte rose apparaît… puis disparaît avec l'agitation." : "", "");
      };
      q("#t1").onclick = () => verse(1); q("#t05").onclick = () => verse(.5); q("#tg").onclick = () => verse(.05);
      q("#tNote").onclick = () => { if (!V) { ctx.msg("Verse d'abord de la soude !", "ko"); return; } ctx.noter({ V, essai }, [`Essai ${essai} : V<sub>E</sub> = ${ctx.fr(V)} mL`]); ctx.msg(`V<sub>E</sub> = ${ctx.fr(V)} mL est noté. Appelle le prof pour qu'il vérifie !`, "ok"); };
      q("#tRe").onclick = () => { V = 0; essai++; q("#tEs").textContent = essai; maj(false); ctx.noter(null); ctx.msg("Nouvelle prise d'essai de 10,0 mL, burette remplie et remise à zéro.", ""); };
    },
    verifier(r, d) {
      const x = r.V - d.Veq;
      if (x < -.12) return { ok: false, msg: `À ${fr(r.V)} mL, ta solution est encore incolore : l'équivalence n'est pas atteinte. Continue au goutte à goutte jusqu'à la première teinte rose qui persiste.` };
      if (x > .25) return { ok: false, msg: `Ton mélange est rose fuchsia : tu as dépassé l'équivalence. Fais un nouvel essai et passe au goutte à goutte dès que le rose commence à apparaître.` };
      return { ok: true, msg: `Le rose pâle persistant indique bien l'équivalence.` };
    },
    questions(r, d) {
      const cA = d.cB * r.V / d.VA;
      return [
        { q: "À l'équivalence, quelle relation est vérifiée ? (A : acide éthanoïque ; B : ions hydroxyde)", opts: ["c<sub>A</sub> × V<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub>", "c<sub>A</sub> × V<sub>E</sub> = c<sub>B</sub> × V<sub>A</sub>", "c<sub>A</sub> = c<sub>B</sub>", "n<sub>A</sub> = 2 n<sub>B</sub>"], ok: 0, expl: "L'acide et les ions HO⁻ réagissent mole à mole : à l'équivalence, n(acide initial) = n(HO⁻ versés), donc c<sub>A</sub> × V<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub>." },
        { q: `Avec ton résultat (V<sub>E</sub> = ${fr(r.V)} mL), calcule la concentration c<sub>A</sub> de la solution S.`, num: cA, unite: "mol/L", tol: .02, affiche: sci(cA), expl: `c<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub> = 1,00 × 10⁻¹ × ${fr(r.V)} / ${fr(d.VA, 1)} = ${sci(cA)} mol/L.` },
        { q: "S a été obtenue en diluant le vinaigre 10 fois. Quelle est la concentration c<sub>0</sub> du vinaigre ?", num: 10 * cA, unite: "mol/L", tol: .02, affiche: sci(10 * cA), expl: `c<sub>0</sub> = 10 × c<sub>A</sub> = ${sci(10 * cA)} mol/L : c'est bien proche de 1 mol/L, l'étiquette semble ${Math.abs(10 * cA - 1) < .12 ? "correcte" : "un peu optimiste"}.` },
        { q: "Pourquoi utilise-t-on la phénolphtaléine pour ce titrage ?", opts: ["Sa zone de virage (8,2 – 10,0) contient le pH à l'équivalence (≈ 8,7)", "Elle accélère la réaction de titrage", "Elle devient incolore en milieu basique", "C'est le seul indicateur coloré qui existe"], ok: 0, expl: "Un indicateur coloré convient si sa zone de virage contient le pH à l'équivalence : c'est le cas de la phénolphtaléine (incolore en milieu acide, rose en milieu basique)." }
      ];
    }
  };

  /* ================= 2. Dilution : préparer une solution fille ================= */
  const dilution = {
    id: "dilution", titre: "Préparer une solution par dilution", emoji: "💧", domaine: "Chimie", niveau: "Seconde / Première",
    resume: "Choisir la bonne verrerie et ajuster au trait de jauge de la fiole.",
    mission: "Préparer 100,0 mL de solution fille, faire valider ta solution, puis répondre aux questions.",
    init() { const F = [4, 5, 10, 20][Math.floor(Math.random() * 4)], C0 = [0.200, 0.500][Math.floor(Math.random() * 2)]; return { F, C0, Vp: 100 / F, C1: C0 / F }; },
    contexte: d => `<p>Un laboratoire contrôle des solutions de sulfate de cuivre utilisées en agriculture. Tu disposes d'une solution mère S<sub>0</sub> de concentration C<sub>0</sub> = ${sci(d.C0)} mol/L.</p><p>Prépare <b>V<sub>1</sub> = 100,0 mL</b> d'une solution fille S<sub>1</sub> de concentration <b>C<sub>1</sub> = ${sci(d.C1)} mol/L</b>.</p>`,
    donnees: () => liste(["Pipettes jaugées disponibles : 5,0 – 10,0 – 20,0 – 25,0 mL", "Fioles jaugées disponibles : 50,0 – 100,0 – 200,0 – 250,0 mL", "Sulfate de cuivre : nocif, dangereux pour l'environnement (ne pas jeter à l'évier)", "Lors d'une dilution, la quantité de matière de soluté se conserve : C<sub>0</sub> × V<sub>0</sub> = C<sub>1</sub> × V<sub>1</sub>"]),
    requis: ["pipette_jaugee", "propipette", "fiole_jaugee", "becher", ["pissette", "eau_dist"]],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["eau_dist", "pissette", "papier_abs", "etiquettes", "bidons", "entonnoir", "agitateur_verre"],
    pieges: { eprouvette: "pas assez précise : le volume de la solution fille se mesure avec une fiole jaugée.", burette: "elle sert aux titrages ; pour prélever la solution mère, on utilise une pipette jaugée.", balance: "pas besoin de peser : on dilue une solution, on ne dissout pas un solide.", pipette_graduee: "moins précise qu'une pipette jaugée pour prélever un volume fixe.", plaque: "on ne chauffe pas une fiole jaugée (son volume changerait)." },
    ordre: ["Verser un peu de solution mère dans un bécher (on ne pipette jamais dans le flacon)", "Prélever le volume de solution mère à la pipette jaugée munie d'une propipette", "Verser le prélèvement dans la fiole jaugée de 100,0 mL", "Remplir la fiole aux deux tiers avec de l'eau distillée et agiter", "Compléter à la pissette jusqu'au trait de jauge (bas du ménisque sur le trait)", "Boucher et retourner plusieurs fois pour homogénéiser"],
    astuces: ["Facteur de dilution : F = C<sub>0</sub> / C<sub>1</sub> = V<sub>1</sub> / V<sub>0</sub>. Calcule-le avant de choisir ta verrerie.", "On ne plonge jamais la pipette directement dans le flacon de solution mère : on passe par un bécher.", "Ajuste au goutte à goutte : le bas du ménisque doit être sur le trait, à hauteur d'œil.", "Pense à vérifier tes unités : 100,0 mL = 0,1000 L."],
    aide: {
      materiel: ["Il faut de quoi prélever un volume précis de solution mère, un récipient de volume final très précis, de l'eau distillée, et un bécher intermédiaire.", "Le volume final précis s'obtient avec une <b>fiole jaugée</b>, le prélèvement avec une <b>pipette jaugée</b> (et sa propipette). Le sulfate de cuivre est nocif : gants !"],
      protocole: ["D'abord, on verse un peu de solution mère dans un bécher. On remplit la fiole aux 2/3 et on agite <b>avant</b> d'ajuster au trait.", "L'homogénéisation finale (boucher, retourner) est toujours la dernière étape."],
      manip: [`Calcule le facteur de dilution F = C<sub>0</sub> / C<sub>1</sub>, puis V<sub>0</sub> = V<sub>1</sub> / F.`, "Approche le trait avec le jet, puis termine goutte à goutte : le bas du ménisque doit toucher le trait (regarde la loupe).", "Si tu dépasses le trait, il n'y a pas d'autre solution que de recommencer. Et n'oublie pas de boucher et retourner la fiole à la fin !"],
      questions: ["F = C<sub>0</sub> / C<sub>1</sub> = V<sub>fille</sub> / V<sub>mère</sub>.", "n = C × V avec V en litres : 100,0 mL = 0,1000 L."]
    },
    manip(z, ctx) {
      const d = ctx.d; let st = 0, Vp = 0, Vf = 0, V = 0, agite = false, err = 0;
      const yOf = v => v <= 92 ? 286 - v / 92 * 104 : 182 - (v - 92) / 12 * 150;
      const yTrait = yOf(100);
      z.innerHTML = `<div class="lb-manip-l lb-fiole-l">
        <svg viewBox="0 0 160 300" class="lb-svg" role="img" aria-label="Fiole jaugée de 100 mL">
          <defs><clipPath id="dClip"><path d="M70 16h20v156a56 56 0 1 1-20 0z"/></clipPath></defs>
          <rect id="dLiq" x="0" y="300" width="160" height="300" fill="#7cc4f2" clip-path="url(#dClip)"/>
          <path id="dMen" d="" fill="#7cc4f2" clip-path="url(#dClip)"/>
          <path d="M70 16h20v156a56 56 0 1 1-20 0z" fill="none" stroke="#6f8fb8" stroke-width="3"/>
          <rect id="dBouchon" x="66" y="4" width="28" height="14" rx="4" fill="#3d7bd9" opacity="0"/>
          <line x1="64" x2="96" y1="${yTrait}" y2="${yTrait}" stroke="#d0247a" stroke-width="2"/><text x="100" y="${yTrait + 4}" font-size="10" fill="#d0247a">trait</text>
          <text x="80" y="262" text-anchor="middle" font-size="11" fill="#40618f">100,0 mL</text></svg>
        <svg viewBox="0 0 120 160" class="lb-svg lb-loupe" role="img" aria-label="Loupe sur le trait de jauge">
          <circle cx="60" cy="80" r="74" fill="#fff"/><clipPath id="dZc"><circle cx="60" cy="80" r="70"/></clipPath>
          <g clip-path="url(#dZc)"><rect x="30" y="0" width="60" height="160" fill="#f4fbff"/><path id="dZl" d="" fill="#7cc4f2"/><line x1="30" x2="90" y1="80" y2="80" stroke="#d0247a" stroke-width="2.5"/><path d="M30 0v160M90 0v160" stroke="#6f8fb8" stroke-width="3"/></g>
          <circle cx="60" cy="80" r="72" fill="none" stroke="#4c5566" stroke-width="5"/><text x="60" y="154" text-anchor="middle" font-size="10" fill="#4c5566">loupe</text></svg></div>
        <div class="lb-manip-r" id="dCtrl"></div>`;
      const q = s => z.querySelector(s);
      const dessin = () => {
        const y = yOf(Math.min(V, 104));
        q("#dLiq").setAttribute("y", V > 0 ? y + 3 : 300);
        q("#dMen").setAttribute("d", V > 92 ? `M60 ${y - 3}Q80 ${y + 6} 100 ${y - 3}V${y + 4}H60z` : "");
        const yz = 80 - (V - 100) * 60;
        q("#dZl").setAttribute("d", V > 98.5 ? `M30 ${yz - 9}Q60 ${yz + 9} 90 ${yz - 9}V170H30z` : "");
        q("#dBouchon").setAttribute("opacity", agite ? 1 : 0);
      };
      const pills = (nom, L, u) => `<div class="lb-pills" role="radiogroup" aria-label="${nom}">${L.map(v => `<button type="button" role="radio" aria-checked="false" data-${nom}="${v}">${fr(v, 1)} ${u}</button>`).join("")}</div>`;
      const ctrl = () => {
        const c = q("#dCtrl");
        if (st === 0) {
          c.innerHTML = `<p><b>Choisis ta verrerie</b></p><p class="lb-petit">Pipette jaugée :</p>${pills("p", [5, 10, 20, 25], "mL")}<p class="lb-petit">Fiole jaugée :</p>${pills("f", [50, 100, 200, 250], "mL")}${bt("dVal", "✔ Valider mes volumes", "lb-btn-vert")}`;
          c.querySelectorAll("[data-p],[data-f]").forEach(b => b.onclick = () => { const k = b.dataset.p ? "p" : "f"; c.querySelectorAll(`[data-${k}]`).forEach(x => x.setAttribute("aria-checked", x === b)); if (k === "p") Vp = +b.dataset.p; else Vf = +b.dataset.f; });
          q("#dVal").onclick = () => {
            if (!Vp || !Vf) { ctx.msg("Choisis une pipette et une fiole.", "ko"); return; }
            if (Vf !== 100) { err++; ctx.msg(`Le sujet demande 100,0 mL de solution fille : la fiole doit faire 100,0 mL.`, "ko"); ctx.son("ko"); return; }
            if (Vp !== d.Vp) { err++; ctx.msg(`Avec ${fr(Vp, 1)} mL dans 100,0 mL, le facteur de dilution vaut ${fr(100 / Vp, 1)}. Or il faut F = C<sub>0</sub> / C<sub>1</sub> = ${d.F}.`, "ko"); ctx.son("ko"); return; }
            st = 1; ctx.son("ok"); ctx.msg(`Bien vu : F = ${d.F}, donc V<sub>0</sub> = 100,0 / ${d.F} = ${fr(Vp, 1)} mL.`, "ok"); ctrl();
          };
          return;
        }
        const etapes = [[1, `🧪 Prélever ${fr(Vp, 1)} mL de S<sub>0</sub> (pipette + propipette)`], [2, "⬇️ Verser le prélèvement dans la fiole"], [3, "💧 Remplir aux 2/3 et agiter"]];
        c.innerHTML = `<div class="lb-lecture">Pipette ${fr(Vp, 1)} mL · Fiole ${fr(Vf, 1)} mL</div>
          <div class="lb-btns lb-col">${etapes.map(([n, t]) => `<button type="button" class="lb-btn ${st > n ? "fait" : ""}" data-st="${n}" ${st === n ? "" : "disabled"}>${st > n ? "✓ " : ""}${t}</button>`).join("")}</div>
          <p class="lb-petit">Ajuster au trait à la pissette :</p>
          <div class="lb-btns">${["+5 mL|5", "+1 mL|1", "1 goutte|0.05"].map(x => { const [t, v] = x.split("|"); return `<button type="button" class="lb-btn" data-j="${v}" ${st >= 4 && !agite ? "" : "disabled"}>${t === "1 goutte" ? "💧 1 goutte" : "Jet " + t}</button>`; }).join("")}</div>
          <div class="lb-btns">${bt("dAg", agite ? "✓ Fiole bouchée et homogénéisée" : "🔄 Boucher et retourner", agite ? "fait" : "")}${bt("dNote", "📝 Noter ma solution", "lb-btn-vert")}</div>
          ${bt("dRe", "🔁 Tout recommencer", "lb-btn-clair")}`;
        q("#dAg").disabled = st < 4 || agite;
        q("#dNote").disabled = st < 4;
        c.querySelectorAll("[data-st]").forEach(b => b.onclick = () => {
          const n = +b.dataset.st;
          if (n === 1) ctx.msg("Bas du ménisque sur le trait de la pipette : prélèvement réussi.", "ok");
          if (n === 2) { V = Vp + ctx.bruit(.01); ctx.msg("La solution mère est dans la fiole.", ""); }
          if (n === 3) { V = 66; ctx.msg("Fiole remplie aux 2/3 et agitée : la solution commence à être homogène.", ""); }
          st = n + 1; ctx.son("clic"); dessin(); ctrl();
        });
        c.querySelectorAll("[data-j]").forEach(b => b.onclick = () => {
          const dv = +b.dataset.j === .05 ? ctx.alea(.04, .06) : +b.dataset.j * ctx.alea(.9, 1.1);
          V += dv; dessin();
          if (V > 100.12) { ctx.son("ko"); ctx.msg("Oups ! Le bas du ménisque est <b>au-dessus</b> du trait : la solution est trop diluée. Il faut tout recommencer.", "ko"); c.querySelectorAll("[data-j],#dAg,#dNote").forEach(x => x.disabled = true); return; }
          ctx.msg(V < 99 ? "Le niveau monte dans le col…" : V < 99.88 ? "Presque ! Regarde la loupe : le ménisque est juste sous le trait." : "Le bas du ménisque touche le trait. 👌", "");
        });
        q("#dAg").onclick = () => { agite = true; ctx.son("clic"); ctx.msg("Fiole bouchée et retournée plusieurs fois : la solution est homogène.", "ok"); dessin(); ctrl(); };
        q("#dNote").onclick = () => { ctx.noter({ Vp, Vf, V, agite, err }, [`Pipette jaugée ${fr(Vp, 1)} mL, fiole ${fr(Vf, 1)} mL`, `Solution fille S<sub>1</sub> préparée${agite ? " et homogénéisée" : ""}`]); ctx.msg("Ta solution est notée. Appelle le prof !", "ok"); };
        q("#dRe").onclick = () => { st = 1; V = 0; agite = false; ctx.noter(null); ctx.msg("Fiole rincée : on recommence.", ""); dessin(); ctrl(); };
      };
      dessin(); ctrl();
    },
    verifier(r) {
      if (r.V < 99.88) return { ok: false, msg: "Le bas du ménisque est encore sous le trait de jauge : complète au goutte à goutte en regardant la loupe." };
      if (r.V > 100.12) return { ok: false, msg: "Le trait de jauge est dépassé : la solution est trop diluée, recommence." };
      if (!r.agite) return { ok: false, msg: "Ta solution n'est pas homogène : bouche la fiole et retourne-la plusieurs fois." };
      return { ok: true, msg: "Ménisque sur le trait et solution homogène." };
    },
    questions(r, d) {
      const n = d.C1 * 0.1;
      return [
        { q: "Quel est le facteur de dilution F de cette préparation ?", num: d.F, unite: "", tol: .001, affiche: String(d.F), expl: `F = C<sub>0</sub> / C<sub>1</sub> = ${sci(d.C0)} / ${sci(d.C1)} = ${d.F}.` },
        { q: "Quelle relation as-tu utilisée pour choisir la pipette ?", opts: ["V<sub>mère</sub> = V<sub>fille</sub> / F", "V<sub>mère</sub> = V<sub>fille</sub> × F", "V<sub>mère</sub> = C<sub>0</sub> × V<sub>fille</sub>", "V<sub>mère</sub> = C<sub>1</sub> / C<sub>0</sub>"], ok: 0, expl: `La quantité de soluté se conserve : C<sub>0</sub> × V<sub>mère</sub> = C<sub>1</sub> × V<sub>fille</sub>, donc V<sub>mère</sub> = V<sub>fille</sub> / F = 100,0 / ${d.F} = ${fr(d.Vp, 1)} mL.` },
        { q: "Quelle quantité de matière de sulfate de cuivre contient ta solution fille ?", num: n, unite: "mol", tol: .02, affiche: sci(n), expl: `n = C<sub>1</sub> × V<sub>1</sub> = ${sci(d.C1)} × 0,1000 = ${sci(n)} mol (le volume en litres !).` },
        { q: "Pourquoi prépare-t-on la solution fille dans une fiole jaugée plutôt que dans un bécher ?", opts: ["La fiole jaugée donne un volume final très précis", "Le bécher ne résiste pas au sulfate de cuivre", "La fiole jaugée permet de chauffer la solution", "La fiole jaugée garde la solution plus longtemps"], ok: 0, expl: "La fiole jaugée est étalonnée pour contenir exactement son volume (à ± 0,1 mL près pour 100 mL). Les graduations d'un bécher sont seulement indicatives." }
      ];
    }
  };

  /* ================= 3. Dosage par étalonnage (spectrophotométrie) ================= */
  const spectro = {
    id: "etalonnage-sirop", titre: "Du bleu dans mon sirop de menthe", emoji: "🍹", domaine: "Chimie", niveau: "Première / Terminale",
    resume: "Régler λ, faire le blanc, tracer la droite d'étalonnage et doser le colorant E131.",
    mission: "Doser le colorant bleu d'un sirop par étalonnage, obtenir une valeur plausible et répondre aux questions.",
    init: () => ({ k: alea(.088, .108), lmax: 638, CS: alea(4.2, 7.8, .01) }),
    contexte: () => `<p>Un sirop de menthe contient un colorant bleu, le <b>bleu patenté V (E131)</b>. On a dilué le sirop 10 fois : on obtient la solution S.</p><p>Tu dois déterminer la concentration C<sub>S</sub> en bleu patenté de la solution S grâce à une <b>courbe d'étalonnage</b> réalisée au spectrophotomètre.</p>`,
    donnees: () => liste(["Solutions étalons de bleu patenté : 2,0 – 4,0 – 6,0 – 8,0 – 10,0 µmol/L", "Le bleu patenté absorbe dans le rouge-orangé (entre 580 et 700 nm)", "Loi de Beer-Lambert : A = k × C", "Le sirop a été dilué 10 fois pour obtenir S"]),
    requis: ["spectro", "cuves", ["pissette", "eau_dist"], "becher"],
    securite: ["blouse", "lunettes"],
    acceptes: ["eau_dist", "pissette", "papier_abs", "gants", "etiquettes", "tubes", "pipette_graduee", "pipette_jaugee", "propipette", "bidons"],
    pieges: { phmetre: "il mesure le pH, pas l'absorbance d'une solution colorée.", conductimetre: "il mesure la conductivité, pas l'absorbance d'une solution colorée.", burette: "inutile ici : il n'y a pas de titrage à faire.", balance: "inutile : les solutions étalons sont déjà prêtes." },
    ordre: ["Régler le spectrophotomètre à la longueur d'onde du maximum d'absorption", "Faire le blanc avec une cuve d'eau distillée", "Mesurer l'absorbance des solutions étalons", "Tracer la droite d'étalonnage A = f(C)", "Mesurer l'absorbance de la solution S", "Lire la concentration de S sur la droite d'étalonnage"],
    astuces: ["Une cuve se tient par ses faces dépolies : les traces de doigts faussent la mesure.", "Le blanc se fait APRÈS avoir choisi la longueur d'onde.", "Ta droite doit passer par l'origine : une solution sans colorant n'absorbe pas.", "Pour revenir au sirop, multiplie par le facteur de dilution."],
    aide: {
      materiel: ["Pour mesurer une absorbance, il te faut l'appareil qui fait cette mesure, des récipients spéciaux transparents pour y mettre les solutions, et de l'eau distillée pour le blanc.", "La liste : spectrophotomètre, cuves, eau distillée (pissette), bécher, et blouse + lunettes."],
      protocole: ["On règle d'abord la longueur d'onde, PUIS on fait le blanc, puis on mesure les étalons.", "La lecture de C<sub>S</sub> se fait en dernier, sur la droite tracée avec les étalons."],
      manip: ["Déplace le curseur de λ jusqu'au sommet du spectre (autour de 640 nm), puis clique sur « Régler ».", "Fais le blanc AVANT les mesures : sinon tous les points sont décalés vers le haut et la droite ne passe pas par l'origine.", "Pour lire C<sub>S</sub> : C<sub>S</sub> = A<sub>S</sub> / k, où k est le coefficient directeur affiché sur ta droite."],
      questions: ["Beer-Lambert : A = k × C, l'absorbance est proportionnelle à la concentration.", "Le sirop est 10 fois plus concentré que S."]
    },
    manip(z, ctx) {
      const d = ctx.d, ETAL = [2, 4, 6, 8, 10];
      let lam = 520, regle = null, blanc = false, mes = {}, AS = null;
      const kl = l => d.k * Math.exp(-((l - d.lmax) ** 2) / (2 * 38 ** 2)) + d.k * .04;
      const mesurer = C => Math.max(0, kl(regle) * C + (blanc ? 0 : .12) + ctx.bruit(.004));
      /* spectre : A(λ) de l'étalon 10 µmol/L */
      const spX = l => 20 + (l - 400) / 350 * 270, spY = a => 96 - a / 1.15 * 80;
      let sp = ""; for (let l = 400; l <= 750; l += 5) sp += (l === 400 ? "M" : "L") + spX(l).toFixed(1) + " " + spY(kl(l) * 10).toFixed(1);
      z.innerHTML = `<div class="lb-spectro">
        <div class="lb-carte-int"><b>1. Longueur d'onde</b>
          <svg viewBox="0 0 300 112" class="lb-svg" role="img" aria-label="Spectre d'absorption du bleu patenté, maximum vers 640 nm">
            <defs><linearGradient id="sArc" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset=".2" stop-color="#3b82f6"/><stop offset=".4" stop-color="#22c55e"/><stop offset=".55" stop-color="#eab308"/><stop offset=".72" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs>
            <rect x="20" y="100" width="270" height="6" fill="url(#sArc)"/><path d="${sp}" fill="none" stroke="#1d4796" stroke-width="2.5"/>
            <line id="sMark" x1="0" x2="0" y1="10" y2="100" stroke="#d0247a" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="20" y="10" font-size="9" fill="#40618f">A</text><text x="292" y="98" font-size="9" fill="#40618f" text-anchor="end">λ (nm)</text>
            <text x="20" y="111" font-size="8" fill="#40618f">400</text><text x="290" y="111" font-size="8" fill="#40618f" text-anchor="end">750</text></svg>
          <div class="lb-ligne"><label for="sLam" class="lb-sr">Longueur d'onde</label><input type="range" id="sLam" min="400" max="750" step="2" value="${lam}"><b id="sLamT">${lam} nm</b>${bt("sRegle", "Régler", "lb-btn-petit")}</div></div>
        <div class="lb-carte-int"><b>2. Mesures</b>
          <div class="lb-afficheur" aria-live="polite"><span>λ = <b id="sAffL">—</b></span><span>A = <b id="sAffA">—</b></span></div>
          <div class="lb-btns">${bt("sBlanc", "⚪ Faire le blanc")}</div>
          <div class="lb-btns lb-cuves">${ETAL.map(c => `<button type="button" class="lb-btn lb-cuve" data-c="${c}" style="--b:${(.15 + c / 12).toFixed(2)}">C = ${fr(c, 1)}</button>`).join("")}<button type="button" class="lb-btn lb-cuve s" data-c="S" style="--b:${(.15 + d.CS / 12).toFixed(2)}">Solution S</button></div></div>
        <div class="lb-carte-int lb-graph"><b>3. Droite d'étalonnage</b><svg viewBox="0 0 320 210" class="lb-svg" id="sG" role="img" aria-label="Graphique de l'absorbance en fonction de la concentration"></svg>
          <div class="lb-ligne"><label for="sCS">C<sub>S</sub> lue sur la droite :</label><input id="sCS" inputmode="decimal" placeholder="ex. 5,6" size="6"><span>µmol/L</span>${bt("sNote", "📝 Noter", "lb-btn-vert")}</div></div></div>`;
      const q = s => z.querySelector(s);
      const majLam = () => { q("#sLamT").textContent = lam + " nm"; q("#sMark").setAttribute("x1", spX(lam)); q("#sMark").setAttribute("x2", spX(lam)); };
      const graphe = () => {
        const pts = ETAL.filter(c => mes[c] !== undefined).map(c => [c, mes[c]]), amax = Math.max(1.2, ...pts.map(p => p[1] + .1), AS ? AS + .1 : 0);
        const X = c => 40 + c / 12 * 265, Y = a => 180 - a / amax * 165;
        let h = `<g stroke="#d3e1f5">${[2, 4, 6, 8, 10, 12].map(c => `<line x1="${X(c)}" x2="${X(c)}" y1="15" y2="180"/>`).join("")}${[.2, .4, .6, .8, 1, 1.2].filter(a => a <= amax).map(a => `<line x1="40" x2="305" y1="${Y(a)}" y2="${Y(a)}"/>`).join("")}</g>
          <path d="M40 15V180H305" fill="none" stroke="#1b2840" stroke-width="1.5"/>
          <g font-size="9" fill="#40618f">${[0, 2, 4, 6, 8, 10, 12].map(c => `<text x="${X(c)}" y="192" text-anchor="middle">${c}</text>`).join("")}${[0, .2, .4, .6, .8, 1, 1.2].filter(a => a <= amax).map(a => `<text x="35" y="${Y(a) + 3}" text-anchor="end">${fr(a, 1)}</text>`).join("")}
          <text x="305" y="205" text-anchor="end">C (µmol/L)</text><text x="42" y="11">A</text></g>`;
        let k = null;
        if (pts.length === 5) { k = pts.reduce((s, p) => s + p[0] * p[1], 0) / pts.reduce((s, p) => s + p[0] * p[0], 0); h += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(12)}" y2="${Y(12 * k)}" stroke="#2e7d32" stroke-width="2"/><text x="300" y="${Math.max(24, Y(12 * k) + 14)}" text-anchor="end" font-size="11" fill="#2e7d32" font-weight="700">A = ${fr(k, 3)} × C</text>`; }
        if (AS !== null) h += `<line x1="40" x2="305" y1="${Y(AS)}" y2="${Y(AS)}" stroke="#d0247a" stroke-dasharray="5 4"/><text x="44" y="${Y(AS) - 4}" font-size="10" fill="#d0247a">A<tspan dy="2" font-size="7">S</tspan><tspan dy="-2"> = ${fr(AS, 3)}</tspan></text>`;
        h += pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="#1d4796"/>`).join("");
        q("#sG").innerHTML = h;
        return k;
      };
      q("#sLam").oninput = e => { lam = +e.target.value; majLam(); };
      q("#sRegle").onclick = () => {
        const deja = Object.keys(mes).length || AS !== null;
        regle = lam; blanc = false; mes = {}; AS = null; ctx.noter(null); graphe();
        q("#sAffL").textContent = regle + " nm"; q("#sAffA").textContent = "—"; ctx.son("clic");
        ctx.msg(`Spectrophotomètre réglé à ${regle} nm.${deja ? " Tu as changé λ : refais le blanc et toutes les mesures." : " Fais maintenant le blanc."}`, "");
      };
      q("#sBlanc").onclick = () => { if (!regle) { ctx.msg("Règle d'abord la longueur d'onde.", "ko"); return; } blanc = true; q("#sAffA").textContent = "0,000"; ctx.son("clic"); ctx.msg("Blanc fait : l'eau distillée donne A = 0.", "ok"); };
      z.querySelectorAll(".lb-cuve").forEach(b => b.onclick = () => {
        if (!regle) { ctx.msg("Règle d'abord la longueur d'onde.", "ko"); return; }
        const c = b.dataset.c, a = mesurer(c === "S" ? d.CS : +c);
        if (c === "S") AS = a; else mes[c] = a;
        b.classList.add("fait"); q("#sAffA").textContent = fr(a, 3); ctx.son("clic"); graphe();
        ctx.msg(c === "S" ? `A<sub>S</sub> = ${fr(a, 3)}. Lis maintenant C<sub>S</sub> sur ta droite.` : `Étalon à ${fr(+c, 1)} µmol/L : A = ${fr(a, 3)}.`, "");
      });
      q("#sNote").onclick = () => {
        const k = graphe(), CS = ctx.lireNombre(q("#sCS").value);
        if (!k) { ctx.msg("Mesure d'abord les 5 étalons pour tracer la droite.", "ko"); return; }
        if (AS === null) { ctx.msg("Mesure l'absorbance de la solution S.", "ko"); return; }
        if (isNaN(CS)) { ctx.msg("Écris la valeur de C<sub>S</sub> lue sur ta droite.", "ko"); return; }
        ctx.noter({ lam: regle, blanc, n: 5, AS, k, CS }, [`λ = ${regle} nm${blanc ? ", blanc fait" : ""}`, `Droite : A = ${fr(k, 3)} × C`, `A<sub>S</sub> = ${fr(AS, 3)}`, `C<sub>S</sub> = ${fr(CS, 2)} µmol/L`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      majLam(); graphe();
    },
    verifier(r, d) {
      if (!r.blanc) return { ok: false, msg: "Tes points ne sont pas sur une droite qui passe par l'origine : as-tu fait le blanc avant de mesurer ?" };
      if (Math.abs(r.lam - d.lmax) > 16) return { ok: false, msg: `À ${r.lam} nm, le colorant absorbe peu : la mesure est peu précise. Règle λ au maximum d'absorption (le sommet du spectre).` };
      const vrai = r.AS / r.k;
      if (Math.abs(r.CS - vrai) / vrai > .04) return { ok: false, msg: `Ta valeur de C<sub>S</sub> ne correspond pas à ta droite : avec A<sub>S</sub> = ${fr(r.AS, 3)}, relis l'abscisse du point de la droite qui a cette ordonnée (ou calcule C<sub>S</sub> = A<sub>S</sub> / k).` };
      return { ok: true, msg: "Ta droite passe bien par l'origine et ta lecture est cohérente." };
    },
    questions(r) {
      return [
        { q: "Que montre ta droite d'étalonnage ?", opts: ["L'absorbance est proportionnelle à la concentration (loi de Beer-Lambert)", "L'absorbance diminue quand la concentration augmente", "L'absorbance ne dépend pas de la concentration", "La concentration est proportionnelle à la longueur d'onde"], ok: 0, expl: "Les points sont alignés sur une droite qui passe par l'origine : A = k × C, c'est la loi de Beer-Lambert." },
        { q: "À quoi sert le « blanc » ?", opts: ["À retirer l'absorbance du solvant et de la cuve (A = 0 pour l'eau)", "À nettoyer le spectrophotomètre", "À choisir la longueur d'onde", "À éclaircir la solution S"], ok: 0, expl: "Le blanc règle le zéro de l'appareil : l'absorbance mesurée ensuite est due uniquement à l'espèce colorée." },
        { q: "Pourquoi travaille-t-on à la longueur d'onde du maximum d'absorption ?", opts: ["L'absorbance y est la plus grande : la mesure est plus précise", "La lumière y est invisible", "L'absorbance y est nulle", "C'est la seule longueur d'onde de l'appareil"], ok: 0, expl: "Au maximum d'absorption, une petite variation de concentration donne la plus grande variation d'absorbance : la mesure est plus sensible et plus précise." },
        { q: `Avec ta valeur C<sub>S</sub> = ${fr(r.CS, 2)} µmol/L, quelle est la concentration en bleu patenté du sirop (dilué 10 fois pour obtenir S) ?`, num: 10 * r.CS, unite: "µmol/L", tol: .02, affiche: fr(10 * r.CS, 1), expl: `C<sub>sirop</sub> = 10 × C<sub>S</sub> = ${fr(10 * r.CS, 1)} µmol/L.` }
      ];
    }
  };

  /* ================= 4. Célérité des ultrasons ================= */
  const ultrasons = {
    id: "celerite-ultrasons", titre: "La vitesse des ultrasons", emoji: "📡", domaine: "Physique", niveau: "Première / Terminale",
    resume: "Déplacer le récepteur, repérer les signaux en phase à l'oscilloscope et mesurer λ.",
    mission: "Mesurer la longueur d'onde des ultrasons, en déduire leur célérité et répondre aux questions.",
    init() { const v = alea(338, 346), f = 40000, lam = v / f * 1000; return { v, f, lam, x0: alea(0, lam) }; },
    contexte: () => `<p>Les chauves-souris et les capteurs de recul des voitures utilisent des <b>ultrasons</b>. On veut mesurer la célérité <i>v</i> des ultrasons dans l'air de la salle.</p><p>Un émetteur envoie des ultrasons de fréquence <i>f</i> = 40,0 kHz ; un récepteur, mobile le long d'une règle, est relié à l'oscilloscope avec l'émetteur.</p>`,
    donnees: () => liste(["Fréquence des ultrasons : f = 40,0 kHz", "λ est la plus petite distance entre deux points qui vibrent en phase", "Relation : v = λ × f", "Valeur de référence dans l'air à 20 °C : environ 343 m/s"]),
    requis: ["us", ["oscillo", "interface"], ["reglet", "metre"], "fils", ["gbf", "generateur"]],
    securite: [],
    acceptes: ["oscillo", "interface", "reglet", "metre", "banc_optique", "thermometre", "gbf", "generateur"],
    pieges: { micro: "un microphone ordinaire ne capte pas les ultrasons à 40 kHz : on utilise le récepteur d'ultrasons.", hautparleur: "il émet des sons audibles, pas des ultrasons à 40 kHz.", multimetre: "il n'affiche pas l'allure des signaux : il faut un oscilloscope (ou une interface d'acquisition).", chrono: "un chronomètre à main est bien trop lent pour des durées de quelques microsecondes.", laser: "inutile ici : on étudie une onde sonore." },
    ordre: ["Brancher l'émetteur (40 kHz) et relier émetteur et récepteur aux voies de l'oscilloscope", "Placer émetteur et récepteur face à face, alignés le long de la règle", "Déplacer le récepteur jusqu'à ce que les deux signaux soient en phase, et noter x₁", "Éloigner lentement le récepteur en comptant 10 nouvelles coïncidences des signaux", "Noter la nouvelle position x₂", "Calculer λ = (x₂ − x₁) / 10, puis v = λ × f"],
    astuces: ["Le récepteur d'ultrasons et l'oscilloscope sont les deux appareils clés de ce TP.", "On mesure plusieurs longueurs d'onde d'un coup pour être plus précis.", "En phase = les maximums des deux courbes sont alignés verticalement.", "λ est en mm : convertis en mètres avant de calculer v = λ × f."],
    aide: {
      materiel: ["Il faut un émetteur + récepteur d'ultrasons, un appareil qui affiche les deux signaux, de quoi mesurer la position du récepteur, et de quoi alimenter et relier le tout.", "La liste : émetteur + récepteur d'ultrasons, oscilloscope, règle (réglet), fils, et un générateur (ou GBF) pour l'émetteur. Pas de blouse ici !"],
      protocole: ["On branche et on aligne avant de mesurer. Ensuite : x₁ en phase, on compte les coïncidences, puis x₂.", "Le calcul de v vient forcément tout à la fin."],
      manip: ["Bouge le curseur jusqu'à ce que les maximums jaune et bleu soient alignés : note x₁. Puis éloigne le récepteur en comptant le nombre de fois où les courbes se retrouvent en phase.", "Utilise les boutons ±0,1 mm pour régler finement. Compte au moins 10 longueurs d'onde : l'incertitude relative est divisée par 10 !", "Entre deux coïncidences successives, le récepteur avance d'environ 8 à 9 mm."],
      questions: ["λ = (x₂ − x₁) / N, puis v = λ × f avec λ en mètres et f en hertz (40,0 kHz = 40 000 Hz)."]
    },
    manip(z, ctx) {
      const d = ctx.d; let x = 20, x1 = null, x2 = null;
      z.innerHTML = `<div class="lb-us">
        <svg viewBox="0 0 320 200" class="lb-svg lb-oscillo" role="img" aria-label="Écran de l'oscilloscope : signal de l'émetteur en jaune, du récepteur en bleu"><rect width="320" height="200" rx="10" fill="#0d1b2a"/><g id="uGrille"></g><path id="uS1" fill="none" stroke="#ffd34d" stroke-width="2.5"/><path id="uS2" fill="none" stroke="#4fd8ff" stroke-width="2.5"/>
          <text x="8" y="14" font-size="9" fill="#ffd34d">Voie 1 : émetteur</text><text x="8" y="112" font-size="9" fill="#4fd8ff">Voie 2 : récepteur</text><text x="312" y="194" font-size="9" fill="#9fb3c8" text-anchor="end">10 µs/div · f = 40,0 kHz</text></svg>
        <svg viewBox="0 0 320 70" class="lb-svg" role="img" aria-label="Règle graduée avec l'émetteur et le récepteur"><rect x="0" y="0" width="320" height="70" rx="8" fill="#f6efe2"/><rect x="6" y="22" width="22" height="26" rx="4" fill="#4c5566"/><text x="17" y="60" font-size="8" text-anchor="middle" fill="#4c5566">E</text>
          <rect x="30" y="50" width="280" height="12" fill="#ffe9a8" stroke="#a37b1f"/><g id="uRegle" stroke="#7a5a12" font-size="7" fill="#7a5a12"></g><g id="uRec"><rect x="-9" y="22" width="18" height="26" rx="4" fill="#1d4796"/><path d="M0 48v14" stroke="#d0247a" stroke-width="2"/></g></svg>
        <div class="lb-ligne"><label for="uX" class="lb-sr">Position du récepteur</label><input type="range" id="uX" min="0" max="120" step="0.1" value="${x}">
          <span class="lb-lecture-p">x = <b id="uXT">${fr(x, 1)} mm</b></span></div>
        <div class="lb-btns">${bt("uM1", "−1 mm")}${bt("uM01", "−0,1 mm")}${bt("uP01", "+0,1 mm")}${bt("uP1", "+1 mm")}</div>
        <div class="lb-btns">${bt("uN1", "📍 Noter x₁")}${bt("uN2", "📍 Noter x₂")}</div>
        <p class="lb-petit">x₁ = <b id="uX1">—</b> · x₂ = <b id="uX2">—</b></p>
        <div class="lb-ligne"><label for="uN">Nombre de longueurs d'onde entre x₁ et x₂ :</label><input id="uN" inputmode="numeric" size="4" placeholder="10">${bt("uNote", "📝 Noter le résultat", "lb-btn-vert")}</div></div>`;
      const q = s => z.querySelector(s);
      let gr = ""; for (let i = 1; i < 10; i++) gr += `<line x1="${i * 32}" x2="${i * 32}" y1="0" y2="200" stroke="#24415e"/>`; for (let j = 1; j < 8; j++) gr += `<line x1="0" x2="320" y1="${j * 25}" y2="${j * 25}" stroke="#24415e"/>`;
      q("#uGrille").innerHTML = gr;
      let rg = ""; for (let m = 0; m <= 120; m += 2) { const X = 30 + m / 120 * 280; rg += `<line x1="${X}" x2="${X}" y1="50" y2="${m % 10 ? 54 : 58}"/>`; if (m % 20 === 0) rg += `<text x="${X}" y="69" text-anchor="middle" stroke="none">${m}</text>`; }
      q("#uRegle").innerHTML = rg;
      const trace = (y0, a, ph) => { let p = ""; for (let i = 0; i <= 320; i += 3) p += (i ? "L" : "M") + i + " " + (y0 - a * Math.sin(2 * Math.PI * (i / 106.7) - ph)).toFixed(1); return p; };
      const maj = () => {
        const ph = 2 * Math.PI * (x + d.x0) / d.lam, a = 34 / (1 + x / 90);
        q("#uS1").setAttribute("d", trace(55, 34, 0)); q("#uS2").setAttribute("d", trace(150, a, ph));
        q("#uRec").setAttribute("transform", `translate(${30 + x / 120 * 280} 0)`); q("#uXT").textContent = fr(x, 1) + " mm"; q("#uX").value = x;
      };
      const bouge = v => { x = Math.max(0, Math.min(120, Math.round((x + v) * 10) / 10)); maj(); };
      q("#uX").oninput = e => { x = +e.target.value; maj(); };
      q("#uM1").onclick = () => bouge(-1); q("#uM01").onclick = () => bouge(-.1); q("#uP01").onclick = () => bouge(.1); q("#uP1").onclick = () => bouge(1);
      q("#uN1").onclick = () => { x1 = x; q("#uX1").textContent = fr(x1, 1) + " mm"; ctx.son("clic"); ctx.msg(`x₁ = ${fr(x1, 1)} mm noté. Éloigne maintenant le récepteur en comptant les coïncidences.`, ""); };
      q("#uN2").onclick = () => { x2 = x; q("#uX2").textContent = fr(x2, 1) + " mm"; ctx.son("clic"); ctx.msg(`x₂ = ${fr(x2, 1)} mm noté.`, ""); };
      q("#uNote").onclick = () => {
        const N = Math.round(ctx.lireNombre(q("#uN").value));
        if (x1 === null || x2 === null) { ctx.msg("Note d'abord x₁ et x₂.", "ko"); return; }
        if (!(N >= 1)) { ctx.msg("Écris le nombre de longueurs d'onde comptées.", "ko"); return; }
        const L = Math.abs(x2 - x1) / N;
        ctx.noter({ x1, x2, N }, [`x₁ = ${fr(x1, 1)} mm ; x₂ = ${fr(x2, 1)} mm`, `${N} longueur${N > 1 ? "s" : ""} d'onde comptée${N > 1 ? "s" : ""}`, `λ = ${fr(L, 2)} mm`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      maj();
    },
    verifier(r, d) {
      const e = v => { const p = (v + d.x0) / d.lam; return Math.abs(p - Math.round(p)); };
      if (e(r.x1) > .08) return { ok: false, msg: `En x₁ = ${fr(r.x1, 1)} mm, les deux signaux ne sont pas en phase : leurs maximums doivent être alignés verticalement.` };
      if (e(r.x2) > .08) return { ok: false, msg: `En x₂ = ${fr(r.x2, 1)} mm, les deux signaux ne sont pas en phase : ajuste au dixième de millimètre.` };
      const Nv = Math.round(Math.abs(r.x2 - r.x1) / d.lam);
      if (Nv !== r.N) return { ok: false, msg: `Le déplacement de ${fr(Math.abs(r.x2 - r.x1), 1)} mm ne correspond pas à ${r.N} longueur${r.N > 1 ? "s" : ""} d'onde : recompte les coïncidences en déplaçant lentement le récepteur.` };
      if (r.N < 5) return { ok: false, msg: `Ta mesure est juste, mais peu précise avec seulement ${r.N} longueur${r.N > 1 ? "s" : ""} d'onde. Mesure-en au moins 10 pour diviser l'incertitude relative.` };
      return { ok: true, msg: `Signaux bien en phase en x₁ et x₂, et ${r.N} longueurs d'onde : bonne précision.` };
    },
    questions(r) {
      const L = Math.abs(r.x2 - r.x1) / r.N, v = L * 1e-3 * 40000;
      return [
        { q: "Quelle relation lie la célérité v, la longueur d'onde λ et la fréquence f ?", opts: ["v = λ × f", "v = λ / f", "v = f / λ", "v = λ + f"], ok: 0, expl: "Pendant une période T, l'onde parcourt une longueur d'onde : v = λ / T = λ × f." },
        { q: `Avec tes mesures (x₁ = ${fr(r.x1, 1)} mm ; x₂ = ${fr(r.x2, 1)} mm ; ${r.N} longueurs d'onde), calcule λ.`, num: L, unite: "mm", tol: .01, affiche: fr(L, 2), expl: `λ = (x₂ − x₁) / ${r.N} = ${fr(Math.abs(r.x2 - r.x1), 1)} / ${r.N} = ${fr(L, 2)} mm.` },
        { q: "Déduis-en la célérité v des ultrasons dans l'air.", num: v, unite: "m/s", tol: .02, affiche: fr(v, 0), expl: `v = λ × f = ${fr(L, 2)} × 10⁻³ m × 40,0 × 10³ Hz = ${fr(v, 0)} m/s, proche de la valeur de référence (343 m/s).` },
        { q: "Pourquoi mesure-t-on la distance correspondant à 10 λ plutôt qu'à une seule ?", opts: ["Pour diviser l'incertitude relative sur λ", "Parce que les ultrasons accélèrent avec la distance", "Pour que le signal reçu soit plus fort", "Parce que λ change avec la distance"], ok: 0, expl: "L'incertitude sur une position (quelques dixièmes de mm) est la même pour 1 λ ou pour 10 λ : rapportée à une distance 10 fois plus grande, elle devient 10 fois plus petite en relatif." }
      ];
    }
  };

  /* ================= 5. Distance focale d'une lentille ================= */
  const lentille = {
    id: "focale-lentille", titre: "Mesurer la distance focale d'une lentille", emoji: "🔍", domaine: "Physique", niveau: "Première",
    resume: "Banc d'optique : déplacer lentille et écran pour obtenir une image nette, puis calculer f'.",
    mission: "Obtenir des images nettes, mesurer OA et OA', puis déterminer la distance focale f'.",
    init: () => ({ fp: [10, 12.5, 15, 20][Math.floor(Math.random() * 4)] }),
    contexte: () => `<p>Un fabricant de loupes veut vérifier la distance focale f' d'une <b>lentille convergente</b> dont l'étiquette s'est effacée.</p><p>À l'aide d'un banc d'optique, tu dois former des images nettes d'un objet lumineux sur un écran, mesurer les positions, puis déterminer f' avec la relation de conjugaison.</p>`,
    donnees: () => liste(["Relation de conjugaison : 1/OA' − 1/OA = 1/f'", "Grandissement : γ = OA' / OA", "Les distances sont algébriques : orientées dans le sens de la lumière (de gauche à droite)", "L'objet lumineux est placé à l'origine du banc (graduation 0)"]),
    requis: ["banc_optique", "lanterne", "lentille_cv", "ecran"],
    securite: [],
    acceptes: ["diaphragme", "metre", "reglet"],
    pieges: { lentille_dv: "une lentille divergente ne donne pas d'image réelle d'un objet réel sur un écran.", laser: "dangereux pour les yeux et inutile : on forme l'image d'un objet lumineux.", miroir: "inutile ici : on étudie une lentille.", prisme: "il disperse la lumière, il ne forme pas d'image." },
    ordre: ["Allumer la lanterne et placer l'objet lumineux à l'origine du banc", "Placer la lentille convergente à une distance de l'objet supérieure à f'", "Déplacer l'écran jusqu'à obtenir une image nette", "Mesurer OA et OA' en tenant compte de leurs signes", "Recommencer pour une autre position de la lentille", "Calculer f' avec la relation de conjugaison"],
    astuces: ["Sur un banc d'optique, il faut une source, un objet, la lentille et un écran.", "On mesure toujours plusieurs couples (OA, OA') pour vérifier son résultat.", "Fais des allers-retours avec l'écran autour de la position où l'image est la plus nette.", "OA est négatif (l'objet est avant la lentille), OA' est positif pour une image réelle."],
    aide: {
      materiel: ["Il faut un support gradué, une source de lumière avec un objet, la lentille étudiée, et une surface pour recevoir l'image.", "La liste : banc d'optique, lanterne + objet lumineux, lentille convergente, écran."],
      protocole: ["D'abord la source et l'objet, puis la lentille, puis l'écran : on suit le trajet de la lumière.", "On calcule f' seulement après avoir fait plusieurs mesures."],
      manip: ["Place la lentille assez loin de l'objet (au moins 25 cm), puis déplace l'écran : la barre « netteté » doit être au maximum.", "Si aucune position de l'écran ne donne d'image nette, éloigne la lentille de l'objet : elle est sûrement à moins de f'.", "Fais 2 mesures avec des positions de lentille bien différentes (au moins 5 cm d'écart)."],
      questions: ["1/f' = 1/OA' − 1/OA. Attention : OA est négatif, donc −1/OA est positif.", "γ = OA' / OA : il est négatif car l'image est renversée."]
    },
    manip(z, ctx) {
      const d = ctx.d; let xL = 30, xE = 70; const M = [];
      const imgVraie = () => xL > d.fp + .01 ? d.fp * xL / (xL - d.fp) : null;
      z.innerHTML = `<div class="lb-optique">
        <svg viewBox="0 0 620 130" class="lb-svg" role="img" aria-label="Banc d'optique : lanterne, lentille et écran"><rect width="620" height="130" rx="10" fill="#1b2433"/>
          <rect x="10" y="96" width="600" height="10" rx="3" fill="#9aa3b2"/><g id="oRegle" stroke="#1b2433" font-size="8" fill="#cfd6e2"></g>
          <rect x="6" y="40" width="22" height="40" rx="4" fill="#ffd34d"/><text x="17" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="#7a5a12">F</text><text x="17" y="34" text-anchor="middle" font-size="8" fill="#cfd6e2">objet</text>
          <path id="oRayons" fill="#ffd34d" opacity=".12"/>
          <g id="oLen"><path d="M0 20v76M-6 26l6-8 6 8M-6 90l6 8 6-8" stroke="#7fd3ff" stroke-width="3" fill="none"/><ellipse cx="0" cy="58" rx="5" ry="38" fill="#7fd3ff" opacity=".35"/><text y="14" text-anchor="middle" font-size="8" fill="#cfd6e2">lentille</text></g>
          <g id="oEcr"><rect x="-3" y="22" width="6" height="74" fill="#f4f6fb"/><text y="16" text-anchor="middle" font-size="8" fill="#cfd6e2">écran</text></g></svg>
        <div class="lb-opt-bas">
          <div class="lb-ecran-vue"><b>Sur l'écran</b><svg viewBox="0 0 160 120" class="lb-svg" role="img" aria-label="Image observée sur l'écran"><defs><filter id="oFlou" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur id="oFB" stdDeviation="0"/></filter></defs><rect width="160" height="120" rx="6" fill="#f4f6fb"/><g filter="url(#oFlou)"><g id="oImg"><path d="M-6 -12h16v5H-1v4h9v5h-9v10h-5z" fill="#e0a400"/></g></g></svg>
            <div class="lb-nette"><span>Netteté</span><span class="lb-jauge"><i id="oNet"></i></span></div></div>
          <div class="lb-opt-ctrl">
            <div class="lb-ligne"><label for="oL">Lentille :</label><input type="range" id="oL" min="5" max="80" step="0.5" value="${xL}"><b id="oLT"></b></div>
            <div class="lb-ligne"><label for="oE">Écran :</label><input type="range" id="oE" min="10" max="150" step="0.5" value="${xE}"><b id="oET"></b></div>
            <div class="lb-btns">${bt("oEm", "◀ écran −0,5")}${bt("oEp", "écran +0,5 ▶")}</div>
            <div class="lb-btns">${bt("oNote", "📝 Noter cette mesure", "lb-btn-vert")}${bt("oDel", "🗑️ Effacer la dernière", "lb-btn-clair")}</div>
            <table class="lb-tab"><thead><tr><th>n°</th><th>OA (cm)</th><th>OA' (cm)</th></tr></thead><tbody id="oTab"><tr><td colspan="3" class="lb-petit">Aucune mesure</td></tr></tbody></table></div></div></div>`;
      const q = s => z.querySelector(s), X = c => 17 + c / 150 * 590;
      let rg = ""; for (let c = 0; c <= 150; c += 5) { rg += `<line x1="${X(c)}" x2="${X(c)}" y1="96" y2="${c % 10 ? 100 : 104}"/>`; if (c % 10 === 0) rg += `<text x="${X(c)}" y="118" text-anchor="middle" stroke="none">${c}</text>`; }
      q("#oRegle").innerHTML = rg;
      const maj = () => {
        if (xE < xL + 2) xE = xL + 2;
        q("#oL").value = xL; q("#oE").value = xE; q("#oLT").textContent = fr(xL, 1) + " cm"; q("#oET").textContent = fr(xE, 1) + " cm";
        q("#oLen").setAttribute("transform", `translate(${X(xL)} 0)`); q("#oEcr").setAttribute("transform", `translate(${X(xE)} 0)`);
        const v = imgVraie(), sur = xE - xL;
        q("#oRayons").setAttribute("d", `M28 44L${X(xL)} 22V96L28 76z` + (v ? `M${X(xL)} 22L${X(xL + v)} 58L${X(xL)} 96z` : ""));
        let flou, net;
        if (!v) { flou = 14; net = 0; }
        else { const er = Math.abs(sur - v); flou = Math.min(14, er * .9); net = Math.max(0, 100 - er * 14); }
        const g = v ? Math.max(.35, Math.min(3, v / xL)) : 2.5;
        q("#oImg").setAttribute("transform", `translate(80 60) rotate(180) scale(${(g * 1.6).toFixed(2)})`);
        q("#oFB").setAttribute("stdDeviation", flou.toFixed(1));
        q("#oNet").style.width = net + "%"; q("#oNet").style.background = net > 85 ? "#2e7d32" : net > 50 ? "#e0a400" : "#b83232";
        return { v, sur };
      };
      const tab = () => { q("#oTab").innerHTML = M.length ? M.map((m, i) => `<tr><td>${i + 1}</td><td>${fr(m.OA, 1)}</td><td>${fr(m.OAp, 1)}</td></tr>`).join("") : `<tr><td colspan="3" class="lb-petit">Aucune mesure</td></tr>`; };
      const noter = () => M.length ? ctx.noter({ mesures: M.slice() }, M.map((m, i) => `Mesure ${i + 1} : OA = ${fr(m.OA, 1)} cm ; OA' = ${fr(m.OAp, 1)} cm`)) : ctx.noter(null);
      q("#oL").oninput = e => { xL = +e.target.value; maj(); };
      q("#oE").oninput = e => { xE = +e.target.value; maj(); };
      q("#oEm").onclick = () => { xE = Math.max(10, xE - .5); maj(); }; q("#oEp").onclick = () => { xE = Math.min(150, xE + .5); maj(); };
      q("#oNote").onclick = () => {
        const { v } = maj();
        if (M.length >= 4) { ctx.msg("4 mesures, c'est suffisant !", ""); return; }
        if (!v) ctx.msg("Attention : aucune image nette n'est possible avec la lentille à cette position.", "ko");
        else ctx.msg(`Mesure ${M.length + 1} notée.${M.length ? " Appelle le prof quand tu as fini." : " Fais-en une deuxième avec une autre position de la lentille."}`, "ok");
        M.push({ OA: -xL, OAp: xE - xL }); tab(); noter();
      };
      q("#oDel").onclick = () => { M.pop(); tab(); noter(); };
      maj();
    },
    verifier(r, d) {
      const M = r.mesures;
      if (M.length < 2) return { ok: false, msg: "Fais au moins 2 mesures avec des positions de lentille différentes : une seule mesure ne suffit pas pour conclure." };
      for (let i = 0; i < M.length; i++) {
        const xL = -M[i].OA, v = xL > d.fp ? d.fp * xL / (xL - d.fp) : null;
        if (!v || Math.abs(M[i].OAp - v) > 1.2) return { ok: false, msg: `Pour la mesure n° ${i + 1}, l'image n'était pas nette sur l'écran : regarde la barre de netteté avant de noter.` };
      }
      const oa = M.map(m => m.OA);
      if (Math.max(...oa) - Math.min(...oa) < 4) return { ok: false, msg: "Tes mesures sont presque identiques : change franchement la position de la lentille (au moins 5 cm) pour vérifier ton résultat." };
      return { ok: true, msg: "Toutes tes images étaient nettes." };
    },
    questions(r) {
      const m = r.mesures[0], f = 1 / (1 / m.OAp - 1 / m.OA), g = m.OAp / m.OA;
      return [
        { q: "Quelle est la relation de conjugaison d'une lentille mince ?", opts: ["1/OA' − 1/OA = 1/f'", "1/OA' + 1/OA = 1/f'", "OA' − OA = f'", "OA × OA' = f'"], ok: 0, expl: "La relation de conjugaison (relation de Descartes) : 1/OA' − 1/OA = 1/f', avec des distances algébriques." },
        { q: "Pourquoi OA est-il négatif dans tes mesures ?", opts: ["L'objet est avant la lentille, dans le sens opposé à celui de la lumière", "Parce que l'image est renversée", "Parce que la lentille est convergente", "Une distance est toujours négative"], ok: 0, expl: "L'axe est orienté dans le sens de la lumière, à partir du centre optique O : l'objet, placé avant la lentille, a une abscisse négative." },
        { q: `Avec ta 1ʳᵉ mesure (OA = ${fr(m.OA, 1)} cm ; OA' = ${fr(m.OAp, 1)} cm), calcule la distance focale f'.`, num: f, unite: "cm", tol: .03, affiche: fr(f, 1), expl: `1/f' = 1/${fr(m.OAp, 1)} − 1/(${fr(m.OA, 1)}) = ${fr(1 / f, 4)} cm⁻¹, donc f' = ${fr(f, 1)} cm.` },
        { q: "Calcule le grandissement γ pour cette même mesure.", num: g, unite: "", tol: .03, affiche: fr(g, 2), expl: `γ = OA' / OA = ${fr(m.OAp, 1)} / (${fr(m.OA, 1)}) = ${fr(g, 2)}. Il est négatif : l'image est renversée${Math.abs(g) > 1 ? " et agrandie" : " et réduite"}.` }
      ];
    }
  };

  return [titrage, dilution, spectro, ultrasons, lentille];
})();
