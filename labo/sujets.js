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


  /* ================= 0. Préparer une solution S (prélever à la pipette jaugée) — façon mini-jeu ================= */
  const prelevement = {
    id: "prelevement", titre: "Préparer une solution S", emoji: "🧪", domaine: "Chimie", niveau: "Seconde",
    resume: "Prélever pile 10,00 mL à la pipette jaugée en réglant au mL, au dixième puis au centième, verser, agiter et vérifier la concentration.",
    mission: "Prélever exactement 10,0 mL de solution S, les verser dans le bécher, vérifier la concentration et répondre aux questions.",
    init: () => ({ C: alea(.080, .120, .005), V: 10.0 }),
    contexte: d => `<p>Pour un TP de chimie, le professeur a besoin d'un bécher contenant <b>exactement 10,0 mL</b> de la solution S.</p><p>La solution S a une concentration <b>C = ${sci(d.C)} mol/L</b>. Prélève-la avec la verrerie adaptée, verse-la dans le bécher puis vérifie la concentration à l'agitateur-mesureur.</p>`,
    donnees: d => liste(["Solution S : C = " + sci(d.C) + " mol/L (irritante : gants et lunettes)", "Pipette jaugée de 10,0 mL (précision ± 0,02 mL), à utiliser avec une propipette", "Le volume est atteint quand le <b>bas du ménisque</b> est sur le trait de jauge, l'œil à la hauteur du trait", "Quantité de matière : n = C × V (V en litres)"]),
    requis: ["pipette_jaugee", "propipette", "becher", "agitateur_mag"],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["pissette", "eau_dist", "papier_abs", "etiquettes", "erlenmeyer"],
    pieges: { eprouvette: "pas assez précise pour prélever exactement 10,0 mL : il faut une pipette jaugée.", pipette_graduee: "pour un volume fixe de 10,0 mL, la pipette jaugée est plus précise.", burette: "elle sert aux titrages, pas à prélever un volume fixe.", fiole_jaugee: "elle sert à préparer un volume précis de solution, pas à prélever." },
    ordre: ["Mettre blouse, lunettes et gants", "Prendre la pipette jaugée de 10,0 mL et sa propipette", "Prélever la solution S jusqu'au trait de jauge (bas du ménisque sur le trait)", "Verser le prélèvement dans le bécher", "Lancer l'agitation et vérifier la concentration"],
    astuces: ["Pour prélever un volume fixe et précis, on choisit une pipette jaugée… et jamais à la bouche : propipette !", "On s'équipe toujours avant de toucher aux produits.", "Aspire d'abord mL par mL, puis affine au dixième et au centième de mL : le bas du ménisque doit toucher le trait.", "n = C × V : pense à convertir 10,0 mL en litres (0,0100 L)."],
    aide: {
      materiel: ["Il te faut de quoi prélever <b>exactement</b> 10,0 mL, un récipient pour recevoir le prélèvement et de quoi agiter.", "La liste : pipette jaugée de 10,0 mL + propipette, bécher, agitateur magnétique. Et blouse, lunettes, gants !"],
      protocole: ["On s'équipe d'abord, puis on prend la verrerie, on prélève, on verse et on vérifie."],
      manip: ["Utilise le « + » de la ligne 1 mL pour monter vite, puis la ligne 0,10 mL et enfin la ligne 0,01 mL pour arriver pile à 10,00 mL.", "Si tu dépasses le trait, le « − » laisse redescendre le liquide. Quand tu es à 10,00 mL, clique sur « Valider le prélèvement ».", "Verse ensuite tout le prélèvement dans le bécher, puis lance l'agitation."],
      questions: ["n = C × V avec V en litres : 10,0 mL = 1,00 × 10⁻² L."]
    },
    manip(z, ctx) {
      const d = ctx.d; let st = 0, Vp = 0, Vb = 0, timer = null, mesure = 0;
      const yTop = 40, yBas = 250, h = v => (yBas - yTop) * Math.min(15, v) / 15;   // la pipette contient au plus ~15 mL au-dessus de la pointe
      const yTrait = yBas - h(10);
      z.innerHTML = `<div class="lb-manip-l">
        <svg viewBox="0 0 220 362" class="lb-svg lb-svg-tit" role="img" aria-label="Pipette jaugée munie d'une propipette, au-dessus d'un bécher posé sur un agitateur">
          <ellipse cx="70" cy="22" rx="16" ry="18" fill="#2f5fd0"/><rect x="62" y="34" width="16" height="12" rx="3" fill="#2550b8"/>
          <rect x="64" y="${yTop}" width="12" height="${yBas - yTop}" rx="5" fill="#f4fbff" stroke="#6f8fb8" stroke-width="2"/>
          <rect id="pLiq" x="66" y="${yBas}" width="8" height="0" fill="#3f9cf0"/>
          <line x1="56" x2="84" y1="${yTrait}" y2="${yTrait}" stroke="#e0306a" stroke-width="3"/><text x="90" y="${yTrait + 4}" font-size="11" fill="#e0306a" font-weight="700">10,0 mL</text>
          <path d="M66 ${yBas}h8l-2 30h-4z" fill="#f4fbff" stroke="#6f8fb8" stroke-width="2"/>
          <circle id="pGoutte" cx="70" cy="${yBas + 34}" r="3" fill="#7cc8ff" opacity="0"/>
          <rect x="20" y="338" width="150" height="18" rx="5" fill="#4c5566"/><rect x="118" y="342" width="34" height="11" rx="2" fill="#1e2a3a"/><text id="pLcd" x="135" y="351" font-size="9" fill="#7fd1ff" text-anchor="middle" font-family="monospace">0.00</text>
          <path d="M30 292h80l-3 44q0 3-3 3H36q-3 0-3-3z" fill="rgba(235,245,255,.7)" stroke="#6f8fb8" stroke-width="2.5"/>
          <rect id="pBec" x="34" y="336" width="72" height="0" fill="#3f9cf0" opacity=".85"/>
          <rect class="lb-barreau" x="62" y="332" width="16" height="4" rx="2" fill="#fff" stroke="#8a93a3"/>
        </svg></div>
        <div class="lb-manip-r">
          <div class="lb-lecture">Volume dans la pipette<br><b id="pV">0,00 mL</b></div>
          <div id="pCmd"></div>
          <p class="lb-petit">Bécher : <b id="pVb">0,0 mL</b> · Solution S : ${sci(d.C)} mol/L</p></div>`;
      const q = s => z.querySelector(s);
      const dessine = () => {
        q("#pLiq").setAttribute("y", yBas - h(Vp)); q("#pLiq").setAttribute("height", h(Vp)); q("#pV").textContent = ctx.fr(Vp) + " mL";
        q("#pBec").setAttribute("y", 336 - Vb * 2.2); q("#pBec").setAttribute("height", Vb * 2.2); q("#pVb").textContent = ctx.fr(Vb, 1) + " mL";
      };
      const cmd = html => { q("#pCmd").innerHTML = `<div class="lb-btns">${html}</div>`; };
      const etape = () => {
        if (ctx.etape) ctx.etape(Math.min(st, 3));
        if (st === 0) { cmd(bt("pPrend", "🧪 Prendre la pipette jaugée + propipette", "lb-btn-violet")); q("#pPrend").onclick = () => { st = 1; ctx.son("clic"); ctx.msg("Parfait ! Pipette jaugée de 10,0 mL et propipette en main.", "ok"); etape(); }; }
        else if (st === 1) {
          /* trois réglages : 1 mL, 0,10 mL et 0,01 mL ; « + » aspire, « − » laisse redescendre */
          const pas = [[1, "1 mL"], [.1, "0,10 mL"], [.01, "0,01 mL"]];
          cmd(`<div class="lb-asp">${pas.map(([v, t], k) => `<div class="lb-asp-l"><button type="button" class="lb-btn lb-dose-b" data-asp="-${v}" aria-label="Laisser redescendre ${t}">−</button><span class="lb-asp-v">${t}</span><button type="button" class="lb-btn lb-dose-b" data-asp="${v}" aria-label="Aspirer ${t}">+</button></div>`).join("")}</div>
            ${bt("pValP", "✔ Valider le prélèvement", "lb-btn-vert")}${bt("pVide", "↩ Vider la pipette", "lb-btn-clair")}`);
          q("#pCmd").querySelectorAll("[data-asp]").forEach(b => b.onclick = () => {
            const dv = +b.dataset.asp; Vp = Math.max(0, Math.min(15, Math.round((Vp + dv) * 100) / 100)); dessine(); ctx.son("clic");
            window.dispatchEvent(new CustomEvent("lb-aspire", { detail: dv > 0 })); setTimeout(() => window.dispatchEvent(new CustomEvent("lb-aspire", { detail: false })), 500);
            ctx.msg(Vp > 10 ? `${ctx.fr(Vp)} mL : le bas du ménisque est <b>au-dessus</b> du trait. Laisse redescendre avec « − ».` : Vp === 10 ? "Le bas du ménisque est pile sur le trait ! Valide ton prélèvement. 🎯" : `${ctx.fr(Vp)} mL : continue d'aspirer jusqu'au trait (10,00 mL).`, Vp === 10 ? "ok" : "");
          });
          q("#pValP").onclick = () => {
            if (Math.abs(Vp - 10) > .015) { ctx.msg(`${ctx.fr(Vp)} mL : le bas du ménisque n'est pas sur le trait. Ajuste avec les + et − (0,01 mL près du trait).`, "ko"); return; }
            st = 2; ctx.son("ok"); ctx.msg(`Bravo ! ${ctx.fr(Vp)} mL : le bas du ménisque est sur le trait. 🎯`, "ok"); etape(); };
          q("#pVide").onclick = () => { Vp = 0; dessine(); ctx.msg("Pipette vidée : recommence le prélèvement.", ""); };
        }
        else if (st === 2) { cmd(bt("pVerse", "💧 Verser dans le bécher (clique plusieurs fois)", "lb-btn-violet"));
          q("#pVerse").onclick = () => { const dv = Math.min(Vp, 2.5); Vp = Math.round((Vp - dv) * 100) / 100; Vb = Math.round((Vb + dv) * 100) / 100; dessine(); ctx.son("clic");
            const g = q("#pGoutte"); g.classList.remove("tombe"); void g.getBoundingClientRect(); g.classList.add("tombe");
            if (Vp <= 0) { st = 3; ctx.msg("Parfait ! Tout le prélèvement est dans le bécher.", "ok"); etape(); } else ctx.msg(`Encore ${ctx.fr(Vp, 1)} mL dans la pipette…`, ""); };
        }
        else if (st === 3) { cmd(bt("pAgit", "🔄 Lancer l'agitation et mesurer", "lb-btn-violet"));
          q("#pAgit").onclick = () => { q("#pAgit").disabled = true; const t = setInterval(() => { mesure = Math.min(d.C, mesure + d.C / 14); q("#pLcd").textContent = mesure.toFixed(3);
            if (mesure >= d.C) { clearInterval(t); st = 4; ctx.noter({ V: Vb, C: d.C }, [`V prélevé = ${ctx.fr(Vb, 1)} mL`, `C mesurée = ${sci(d.C)} mol/L`]); ctx.msg(`C = ${sci(d.C)} mol/L : c'est bien la concentration attendue ! ✨ Appelle le prof.`, "ok"); etape(); } }, 90); };
        }
        else cmd(bt("pRe", "🔁 Nouvel essai", "lb-btn-clair")), q("#pRe").onclick = () => { st = 0; Vp = Vb = mesure = 0; q("#pLcd").textContent = "0.00"; dessine(); ctx.noter(null); ctx.msg("Nouvel essai : bécher rincé, pipette vide.", ""); etape(); };
      };
      dessine(); etape();
    },
    verifier(r) {
      if (Math.abs(r.V - 10) > .25) return { ok: false, msg: `Tu as versé ${fr(r.V, 1)} mL : il fallait exactement 10,0 mL (bas du ménisque sur le trait).` };
      return { ok: true, msg: "10,0 mL prélevés à la pipette jaugée, c'est précis." };
    },
    questions(r, d) {
      const n = d.C * r.V / 1000;
      return [
        { q: "Quel volume en litres as-tu prélevé ?", num: r.V / 1000, unite: "L", tol: .01, affiche: sci(r.V / 1000), expl: `${fr(r.V, 1)} mL = ${sci(r.V / 1000)} L (on divise par 1 000).` },
        { q: "Calcule la quantité de matière de soluté contenue dans le bécher.", num: n, unite: "mol", tol: .02, affiche: sci(n), expl: `n = C × V = ${sci(d.C)} × ${sci(r.V / 1000)} = ${sci(n)} mol.` },
        { q: "Pourquoi utilise-t-on une pipette jaugée plutôt qu'une éprouvette graduée ?", opts: ["Elle délivre un volume fixe beaucoup plus précis", "Elle est plus rapide à remplir", "Elle contient plus de liquide", "Elle résiste mieux à la chaleur"], ok: 0, expl: "Une pipette jaugée de 10,0 mL délivre son volume à ± 0,02 mL près, contre environ ± 0,2 mL pour une éprouvette." },
        { q: "À quoi sert la propipette ?", opts: ["À aspirer le liquide sans jamais pipeter à la bouche", "À chauffer la pipette", "À mesurer la concentration", "À boucher le bécher"], ok: 0, expl: "On ne pipette jamais à la bouche : la propipette permet d'aspirer puis de laisser couler le liquide en toute sécurité." }
      ];
    }
  };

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
          <p class="lb-petit">Règle la quantité à verser avec <b>−</b> et <b>+</b>, puis ouvre le robinet.</p>
          <div class="lb-dose"><button type="button" class="lb-btn lb-dose-b" id="tMoins" aria-label="Diminuer la quantité à verser">−</button><span class="lb-dose-v" id="tDose" aria-live="polite">1,00 mL</span><button type="button" class="lb-btn lb-dose-b" id="tPlus" aria-label="Augmenter la quantité à verser">+</button></div>
          <div class="lb-btns">${bt("tVerse", "🚰 Verser 1,00 mL", "lb-btn-violet")}${bt("tg", "💧 1 goutte (0,05 mL)")}</div>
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
      const doses = [.05, .1, .2, .5, 1, 2, 5]; let iDose = 4;
      const majDose = () => { const v = doses[iDose]; q("#tDose").textContent = ctx.fr(v) + " mL"; q("#tVerse").textContent = `🚰 Verser ${ctx.fr(v)} mL`; q("#tMoins").disabled = iDose === 0; q("#tPlus").disabled = iDose === doses.length - 1; };
      q("#tMoins").onclick = () => { if (iDose > 0) { iDose--; majDose(); } };
      q("#tPlus").onclick = () => { if (iDose < doses.length - 1) { iDose++; majDose(); } };
      q("#tVerse").onclick = () => verse(doses[iDose]); q("#tg").onclick = () => verse(.05);
      majDose();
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

  /* ================= outils communs aux nouvelles manips ================= */
  /* petit graphique SVG : axes gradués + points + options (droites, repères) */
  function graphe(svg, o) {
    const W = 340, H = 220, x0 = 44, y0 = 186, w = 282, h = 168, xmin = o.xmin || 0, ymin = o.ymin || 0;
    const X = x => x0 + (x - xmin) / (o.xmax - xmin) * w, Y = y => y0 - (y - ymin) / (o.ymax - ymin) * h;
    const pasX = o.pasX || (o.xmax - xmin) / 5, pasY = o.pasY || (o.ymax - ymin) / 5;
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    for (let x = xmin; x <= o.xmax + 1e-9; x += pasX) g += `<line x1="${X(x)}" x2="${X(x)}" y1="${y0}" y2="${y0 - h}" stroke="#e3ebf6"/><text x="${X(x)}" y="${y0 + 13}" font-size="9" fill="#40618f" text-anchor="middle">${fr(x, o.decX || 0)}</text>`;
    for (let y = ymin; y <= o.ymax + 1e-9; y += pasY) g += `<line x1="${x0}" x2="${x0 + w}" y1="${Y(y)}" y2="${Y(y)}" stroke="#e3ebf6"/><text x="${x0 - 4}" y="${Y(y) + 3}" font-size="9" fill="#40618f" text-anchor="end">${fr(y, o.decY || 0)}</text>`;
    g += `<path d="M${x0} ${y0 - h - 4}V${y0}H${x0 + w + 4}" fill="none" stroke="#1b2840" stroke-width="1.5"/>
      <text x="${x0 + w}" y="${H - 2}" font-size="10" fill="#1b2840" text-anchor="end">${o.xl}</text><text x="${x0 + 2}" y="10" font-size="10" fill="#1b2840">${o.yl}</text>`;
    if (o.avant) g += o.avant(X, Y);
    g += (o.pts || []).map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(Math.max(ymin, Math.min(o.ymax, y))).toFixed(1)}" r="3.2" fill="${o.couleur || "#1d4796"}"/>`).join("");
    if (o.apres) g += o.apres(X, Y);
    svg.innerHTML = g;
    return { X, Y };
  }
  /* droite des moindres carrés y = a x + b */
  const droite = P => { const n = P.length, sx = P.reduce((s, p) => s + p[0], 0), sy = P.reduce((s, p) => s + p[1], 0), sxx = P.reduce((s, p) => s + p[0] * p[0], 0), sxy = P.reduce((s, p) => s + p[0] * p[1], 0); const a = (n * sxy - sx * sy) / (n * sxx - sx * sx); return { a, b: (sy - a * sx) / n }; };
  /* commandes de burette : appelle verse(dv) */
  /* Doseur − / + : l'élève règle la quantité, puis clique sur « Verser » (le bouton porte data-v, lu au moment du clic) */
  const fmtDose = p => fr(p, p < .1 ? 2 : 1);
  const burette = (pas, def = 1) => { const i = Math.max(0, pas.indexOf(def));
    return `<p class="lb-petit">Règle la quantité à verser avec <b>−</b> et <b>+</b>, puis ouvre le robinet.</p>
    <div class="lb-dose" data-pas="${pas.join(",")}" data-i="${i}"><button type="button" class="lb-btn lb-dose-b" data-d="-1" aria-label="Diminuer la quantité à verser">−</button><span class="lb-dose-v" aria-live="polite">${fmtDose(pas[i])} mL</span><button type="button" class="lb-btn lb-dose-b" data-d="1" aria-label="Augmenter la quantité à verser">+</button></div>
    <div class="lb-btns"><button type="button" class="lb-btn lb-btn-violet" data-v="${pas[i]}">🚰 Verser ${fmtDose(pas[i])} mL</button></div>`; };
  const doseur = z => z.querySelectorAll(".lb-dose").forEach(el => {
    const pas = el.dataset.pas.split(",").map(Number), bv = el.nextElementSibling.querySelector("[data-v]");
    const maj = () => { const i = +el.dataset.i, v = pas[i]; el.querySelector(".lb-dose-v").textContent = fmtDose(v) + " mL"; bv.dataset.v = v; bv.textContent = `🚰 Verser ${fmtDose(v)} mL`;
      el.querySelector('[data-d="-1"]').disabled = i === 0; el.querySelector('[data-d="1"]').disabled = i === pas.length - 1; };
    el.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { el.dataset.i = Math.min(pas.length - 1, Math.max(0, +el.dataset.i + +b.dataset.d)); maj(); });
    maj(); });

  /* ================= 6. Titrage pH-métrique ================= */
  const titragePH = {
    id: "titrage-ph", titre: "Combien de vitamine C dans ce comprimé ?", emoji: "🍊", domaine: "Chimie", niveau: "Terminale",
    resume: "Titrage pH-métrique : étalonner le pH-mètre, tracer pH = f(V) et repérer le saut de pH.",
    mission: "Réaliser le titrage pH-métrique, déterminer le volume équivalent et répondre aux questions.",
    init() { const CA = alea(.045, .065), VA = 20, cB = .100; return { CA, VA, cB, Veq: CA * VA / cB, pKa: 4.10, Veau: 30 }; },
    contexte: () => `<p>Un comprimé de vitamine C a été dissous dans de l'eau : on obtient la solution S d'acide ascorbique (un acide faible, noté AH).</p><p>Tu dois déterminer la concentration c<sub>A</sub> de S par un <b>titrage pH-métrique</b> avec une solution d'hydroxyde de sodium, et vérifier la valeur du pK<sub>A</sub> du couple.</p>`,
    donnees: () => liste(["Prise d'essai : V<sub>A</sub> = 20,0 mL de S, à laquelle on ajoute environ 30 mL d'eau distillée pour immerger la sonde", "Soude : c<sub>B</sub> = 1,00 × 10⁻¹ mol/L (corrosive)", "Réaction support : AH + HO⁻ → A⁻ + H₂O", "Couple AH / A⁻ : pK<sub>A</sub> voisin de 4", "Le pH-mètre s'étalonne avec des solutions tampons (pH 4 et pH 7)"]),
    requis: ["burette", "statif", "pipette_jaugee", "propipette", "becher", "agitateur_mag", "phmetre", "sol_titrante", ["pissette", "eau_dist"]],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["pissette", "eau_dist", "erlenmeyer", "papier_abs", "etiquettes", "bidons", "eprouvette", "phenol", "bbt"],
    pieges: { conductimetre: "on suit le pH du mélange, pas sa conductivité.", spectro: "inutile ici : on mesure un pH, pas une absorbance.", papier_ph: "trop imprécis pour tracer une courbe de titrage : il faut un pH-mètre.", pipette_graduee: "pour prélever exactement 20,0 mL, la pipette jaugée est plus précise." },
    ordre: ["Étalonner le pH-mètre avec les solutions tampons", "Rincer et remplir la burette avec la soude, ajuster le zéro", "Prélever 20,0 mL de S à la pipette jaugée, les verser dans un bécher et ajouter de l'eau distillée", "Placer le barreau aimanté et la sonde du pH-mètre, lancer l'agitation", "Verser la soude mL par mL en notant le pH, et resserrer les ajouts près du saut", "Tracer pH = f(V) et déterminer le volume équivalent"],
    astuces: ["Un titrage pH-métrique, c'est une burette + un pH-mètre (étalonné !) + de l'agitation.", "On étalonne le pH-mètre avant toute mesure.", "Près du saut de pH, ajoute la soude par petits volumes : c'est là que se cache l'équivalence.", "À la demi-équivalence, pH = pK<sub>A</sub> : lis-le sur ta courbe."],
    aide: {
      materiel: ["Il te faut tout le matériel d'un titrage (burette, statif, pipette jaugée, agitateur), plus l'appareil qui mesure le pH.", "La liste : burette + statif, pipette jaugée + propipette, bécher, agitateur magnétique, pH-mètre, soude, eau distillée, et blouse, lunettes, gants."],
      protocole: ["L'étalonnage du pH-mètre se fait tout au début, avant de remplir la burette.", "Le tracé de la courbe et la lecture de V<sub>E</sub> viennent à la fin."],
      manip: ["Commence par « Étalonner le pH-mètre ». Puis verse 1 mL à la fois : le pH monte doucement…", "Quand le pH se met à monter vite, passe à 0,2 mL : il faut au moins 3 points dans le saut.", "Clique sur « Afficher dpH/dV » : V<sub>E</sub> correspond au pic de la dérivée. Continue quelques mL après le saut."],
      questions: ["À l'équivalence : n(AH) = n(HO⁻ versés), donc c<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub>.", "À la demi-équivalence (V = V<sub>E</sub>/2), [AH] = [A⁻], donc pH = pK<sub>A</sub>."]
    },
    manip(z, ctx) {
      const d = ctx.d; let V = 0, etal = false, pts = [], deriv = false;
      const pHvrai = v => {
        const Vt = d.VA + d.Veau + v, Ct = d.CA * d.VA / Vt, Na = d.cB * v / Vt, Ka = 10 ** -d.pKa;
        const f = h => Na + h - Ct * Ka / (Ka + h) - 1e-14 / h;
        let lo = -14, hi = 0; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; f(10 ** m) > 0 ? hi = m : lo = m; } return -(lo + hi) / 2;
      };
      const mesure = v => pHvrai(v) + (etal ? 0 : .45) + ctx.bruit(.02);
      z.innerHTML = `<div class="lb-manip-r">
        <div class="lb-afficheur"><span>V versé = <b id="pV">0,0 mL</b></span><span>pH = <b id="pP">—</b></span></div>
        <div class="lb-btns"><button type="button" class="lb-btn" id="pEtal">🧪 Étalonner le pH-mètre</button></div>
        ${burette([.1, .2, .5, 1, 2], 1)}
        <div class="lb-btns"><button type="button" class="lb-btn lb-btn-clair" id="pDer">📈 Afficher dpH/dV</button><button type="button" class="lb-btn lb-btn-clair" id="pRe">🔁 Recommencer</button></div></div>
        <div class="lb-manip-g"><svg viewBox="0 0 340 220" class="lb-svg lb-graphe" id="pG" role="img" aria-label="Courbe pH en fonction du volume versé"></svg>
          <div class="lb-ligne"><label for="pVE">V<sub>E</sub> lu sur la courbe :</label><input id="pVE" inputmode="decimal" size="6" placeholder="ex. 11,2"><span>mL</span><button type="button" class="lb-btn lb-btn-vert" id="pNote">📝 Noter</button></div></div>`;
      const q = s => z.querySelector(s);
      const trace = () => graphe(q("#pG"), { xmax: 25, ymax: 14, pasY: 2, xl: "V (mL)", yl: "pH", pts,
        apres: (X, Y) => { if (!deriv || pts.length < 3) return ""; const D = []; for (let i = 1; i < pts.length; i++) { const dv = pts[i][0] - pts[i - 1][0]; if (dv > 0) D.push([(pts[i][0] + pts[i - 1][0]) / 2, (pts[i][1] - pts[i - 1][1]) / dv]); } const m = Math.max(1, ...D.map(p => p[1])); return `<path d="${D.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1] / m * 13).toFixed(1)).join("")}" fill="none" stroke="#d0247a" stroke-width="2"/><text x="320" y="24" font-size="9" fill="#d0247a" text-anchor="end">dpH/dV (échelle libre)</text>`; } });
      const maj = () => { q("#pV").textContent = fr(V, 1) + " mL"; q("#pP").textContent = pts.length || V === 0 && etal ? fr(mesure(V), 2) : "—"; trace(); };
      q("#pEtal").onclick = () => { etal = true; ctx.son("clic"); q("#pEtal").classList.add("fait"); q("#pEtal").textContent = "✓ pH-mètre étalonné"; ctx.msg("pH-mètre étalonné avec les solutions tampons pH 4 et pH 7.", "ok"); };
      doseur(z);
      z.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
        if (V + +b.dataset.v > 25.001) { ctx.msg("La burette est vide !", "ko"); return; }
        if (!pts.length) pts.push([0, mesure(0)]);
        V = Math.round((V + +b.dataset.v) * 10) / 10; const p = mesure(V); pts.push([V, p]);
        q("#pP").textContent = fr(p, 2); q("#pV").textContent = fr(V, 1) + " mL"; trace(); ctx.son("clic");
      });
      q("#pDer").onclick = () => { deriv = !deriv; q("#pDer").textContent = deriv ? "📈 Masquer dpH/dV" : "📈 Afficher dpH/dV"; trace(); };
      q("#pRe").onclick = () => { V = 0; pts = []; ctx.noter(null); maj(); ctx.msg("Nouveau prélèvement : on recommence.", ""); };
      q("#pNote").onclick = () => {
        const VE = ctx.lireNombre(q("#pVE").value);
        if (pts.length < 5) { ctx.msg("Fais d'abord le titrage : il faut des points sur la courbe.", "ko"); return; }
        if (isNaN(VE)) { ctx.msg("Écris la valeur de V<sub>E</sub> lue sur ta courbe.", "ko"); return; }
        ctx.noter({ VE, etal, pts: pts.slice() }, [`${pts.length} mesures de pH`, `V<sub>E</sub> = ${fr(VE, 1)} mL`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      maj();
    },
    verifier(r, d) {
      if (!r.etal) return { ok: false, msg: "Tes valeurs de pH semblent décalées : as-tu étalonné le pH-mètre avant de commencer ?" };
      const pres = r.pts.filter(p => Math.abs(p[0] - d.Veq) < 1.5).length, max = Math.max(...r.pts.map(p => p[0]));
      if (max < d.Veq + 2) return { ok: false, msg: "Ta courbe s'arrête trop tôt : continue à verser quelques mL après le saut de pH pour bien le voir." };
      if (pres < 3) return { ok: false, msg: "Il y a trop peu de points dans le saut de pH : refais le titrage en versant par 0,2 mL près de l'équivalence." };
      if (Math.abs(r.VE - d.Veq) > .35) return { ok: false, msg: `Ta valeur V<sub>E</sub> = ${fr(r.VE, 1)} mL ne correspond pas au milieu du saut de ta courbe. Aide-toi de la courbe dérivée : V<sub>E</sub> est au pic.` };
      return { ok: true, msg: "Ta courbe est bien construite et V<sub>E</sub> est au milieu du saut." };
    },
    questions(r, d) {
      const cA = d.cB * r.VE / d.VA;
      return [
        { q: "Comment repère-t-on l'équivalence sur la courbe pH = f(V) ?", opts: ["Au milieu du saut de pH, là où la dérivée dpH/dV est maximale", "Au point où pH = 7", "Au début de la courbe", "Là où le pH ne varie plus"], ok: 0, expl: "L'équivalence correspond au saut de pH : on la repère par la méthode des tangentes ou au maximum de la dérivée dpH/dV. Pour un acide faible titré par une base forte, le pH à l'équivalence est supérieur à 7." },
        { q: `Avec ton résultat (V<sub>E</sub> = ${fr(r.VE, 1)} mL), calcule la concentration c<sub>A</sub> de S.`, num: cA, unite: "mol/L", tol: .02, affiche: sci(cA), expl: `c<sub>A</sub> = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub> = 1,00 × 10⁻¹ × ${fr(r.VE, 1)} / 20,0 = ${sci(cA)} mol/L.` },
        { q: "Que vaut le pH à la demi-équivalence (V = V<sub>E</sub> / 2) ?", opts: ["Le pK<sub>A</sub> du couple AH / A⁻", "7", "Le pH initial", "La moitié du pH à l'équivalence"], ok: 0, expl: "À la demi-équivalence, la moitié de AH a été transformée en A⁻ : [AH] = [A⁻], donc pH = pK<sub>A</sub> + log([A⁻]/[AH]) = pK<sub>A</sub>." },
        { q: "Lis sur ta courbe le pH à la demi-équivalence : quelle valeur de pK<sub>A</sub> trouves-tu ?", num: d.pKa, unite: "", tol: .04, affiche: fr(d.pKa, 1), expl: `On lit pH ≈ ${fr(d.pKa, 1)} pour V = ${fr(r.VE / 2, 1)} mL : c'est la valeur tabulée du pK<sub>A</sub> de l'acide ascorbique (4,1).` }
      ];
    }
  };

  /* ================= 7. Titrage conductimétrique ================= */
  const titrageCond = {
    id: "titrage-conducti", titre: "Le sérum physiologique est-il bien dosé ?", emoji: "💉", domaine: "Chimie", niveau: "Terminale",
    resume: "Titrage conductimétrique des ions chlorure : tracer σ = f(V) et trouver l'intersection des deux droites.",
    mission: "Réaliser le titrage conductimétrique, déterminer le volume équivalent et répondre aux questions.",
    init() { const C = alea(.145, .163), VA = 5.0, cB = .0500; return { C, VA, cB, Veq: C * VA / cB, Veau: 150 }; },
    contexte: () => `<p>Le sérum physiologique est une solution de chlorure de sodium. Sa notice indique « 0,9 % », soit environ 9 g de NaCl par litre.</p><p>Tu dois vérifier cette valeur en dosant les ions chlorure Cl⁻ par un <b>titrage conductimétrique</b> avec une solution de nitrate d'argent.</p>`,
    donnees: () => liste(["Prise d'essai : V<sub>A</sub> = 5,0 mL de sérum, dans environ 150 mL d'eau distillée", "Nitrate d'argent (Ag⁺ + NO₃⁻) : c<sub>B</sub> = 5,00 × 10⁻² mol/L (tache la peau)", "Réaction support : Ag⁺ + Cl⁻ → AgCl (précipité blanc)", "Conductivités molaires ioniques (mS·m²/mol) : Cl⁻ 7,6 ; NO₃⁻ 7,1 ; Ag⁺ 6,2 ; Na⁺ 5,0", "M(NaCl) = 58,5 g/mol"]),
    requis: ["burette", "statif", "pipette_jaugee", "propipette", "becher", "agitateur_mag", "conductimetre", ["nitrate_argent", "sol_titrante"], ["pissette", "eau_dist", "eprouvette"]],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["pissette", "eau_dist", "eprouvette", "papier_abs", "etiquettes", "bidons"],
    pieges: { phmetre: "on suit la conductivité de la solution, pas son pH.", phenol: "pas d'indicateur coloré ici : l'équivalence se lit sur la courbe σ = f(V).", spectro: "inutile ici : on mesure une conductivité.", pipette_graduee: "pour prélever exactement 5,0 mL, la pipette jaugée est plus précise." },
    ordre: ["Étalonner le conductimètre", "Rincer et remplir la burette de nitrate d'argent, ajuster le zéro", "Prélever 5,0 mL de sérum à la pipette jaugée et les verser dans un grand bécher avec environ 150 mL d'eau", "Placer la cellule du conductimètre et le barreau aimanté, lancer l'agitation", "Verser le nitrate d'argent mL par mL en notant la conductivité σ", "Tracer σ = f(V), modéliser par deux droites et lire le volume équivalent à leur intersection"],
    astuces: ["Un titrage conductimétrique se fait avec un conductimètre et sa cellule, sans indicateur coloré.", "On ajoute beaucoup d'eau pour que la dilution due aux ajouts soit négligeable.", "Mesure régulièrement, de part et d'autre de l'équivalence : il faut deux belles droites.", "Concentration massique : t = c × M."],
    aide: {
      materiel: ["Il te faut le matériel d'un titrage (burette, statif, pipette jaugée, agitateur) et l'appareil qui mesure la conductivité.", "La liste : burette + statif, pipette jaugée + propipette, grand bécher, agitateur magnétique, conductimètre, nitrate d'argent, eau distillée, et blouse, lunettes, gants."],
      protocole: ["Comme pour le pH-mètre, on étalonne le conductimètre en premier.", "On trace les deux droites et on lit leur intersection tout à la fin."],
      manip: ["Verse 1 mL à la fois jusqu'à au moins 25 mL : tu dois voir σ baisser un peu, puis remonter franchement.", "Écris une estimation de V<sub>E</sub> (le « coude » de la courbe), puis clique sur « Tracer les droites » : le site trace une droite de chaque côté et donne l'intersection.", "Il faut au moins 3 points de chaque côté du coude."],
      questions: ["À l'équivalence : n(Cl⁻) = n(Ag⁺ versés), donc c = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub>.", "Concentration en masse : t = c × M(NaCl), en g/L."]
    },
    manip(z, ctx) {
      const d = ctx.d; let V = 0, etal = false, pts = [], inter = null;
      const sigma = v => { const Vt = (d.VA + d.Veau + v) / 1000, n0 = d.C * d.VA / 1000, nB = d.cB * v / 1000, na = n0, cl = Math.max(0, n0 - nB), ag = Math.max(0, nB - n0), no3 = nB;
        return (5.01 * na + 7.63 * cl + 6.19 * ag + 7.14 * no3) / Vt * 1000 / 100; };
      const mesure = v => sigma(v) * (etal ? 1 : 1.08) * (1 + ctx.bruit(.004));
      z.innerHTML = `<div class="lb-manip-r">
        <div class="lb-afficheur"><span>V versé = <b id="cV">0,0 mL</b></span><span>σ = <b id="cS">—</b> mS/cm</span></div>
        <div class="lb-btns"><button type="button" class="lb-btn" id="cEtal">🧪 Étalonner le conductimètre</button></div>
        ${burette([.5, 1, 2], 1)}
        <div class="lb-btns"><button type="button" class="lb-btn lb-btn-clair" id="cRe">🔁 Recommencer</button></div></div>
        <div class="lb-manip-g"><svg viewBox="0 0 340 220" class="lb-svg lb-graphe" id="cG" role="img" aria-label="Courbe de la conductivité en fonction du volume versé"></svg>
          <div class="lb-ligne"><label for="cEst">Coude vers :</label><input id="cEst" inputmode="decimal" size="5" placeholder="ex. 15"><span>mL</span><button type="button" class="lb-btn" id="cDr">📐 Tracer les droites</button></div>
          <div class="lb-ligne"><span>V<sub>E</sub> (intersection) = <b id="cVE">—</b></span><button type="button" class="lb-btn lb-btn-vert" id="cNote">📝 Noter</button></div></div>`;
      const q = s => z.querySelector(s);
      let dr = null;
      const trace = () => { const smax = Math.max(1, ...pts.map(p => p[1])) * 1.15;
        graphe(q("#cG"), { xmax: 30, ymax: Math.ceil(smax * 5) / 5, pasY: .2, decY: 1, xl: "V (mL)", yl: "σ (mS/cm)", pts,
          apres: (X, Y) => !dr ? "" : `<line x1="${X(0)}" y1="${Y(dr[0].b)}" x2="${X(inter[0] + 3)}" y2="${Y(dr[0].a * (inter[0] + 3) + dr[0].b)}" stroke="#2e7d32" stroke-width="1.8"/><line x1="${X(inter[0] - 3)}" y1="${Y(dr[1].a * (inter[0] - 3) + dr[1].b)}" x2="${X(30)}" y2="${Y(dr[1].a * 30 + dr[1].b)}" stroke="#2e7d32" stroke-width="1.8"/><line x1="${X(inter[0])}" x2="${X(inter[0])}" y1="${Y(inter[1])}" y2="186" stroke="#d0247a" stroke-dasharray="4 3"/>` }); };
      q("#cEtal").onclick = () => { etal = true; ctx.son("clic"); q("#cEtal").classList.add("fait"); q("#cEtal").textContent = "✓ Conductimètre étalonné"; ctx.msg("Conductimètre étalonné avec la solution étalon.", "ok"); };
      doseur(z);
      z.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
        if (V + +b.dataset.v > 30.001) { ctx.msg("Tu as assez de points (30 mL maximum).", ""); return; }
        if (!pts.length) pts.push([0, mesure(0)]);
        V = Math.round((V + +b.dataset.v) * 10) / 10; const s = mesure(V); pts.push([V, s]); dr = null; inter = null; q("#cVE").textContent = "—";
        q("#cV").textContent = fr(V, 1) + " mL"; q("#cS").textContent = fr(s, 3); trace(); ctx.son("clic");
      });
      q("#cDr").onclick = () => {
        const e = ctx.lireNombre(q("#cEst").value);
        if (isNaN(e)) { ctx.msg("Écris d'abord où se trouve à peu près le coude de la courbe.", "ko"); return; }
        const A = pts.filter(p => p[0] < e - .4), B = pts.filter(p => p[0] > e + .4);
        if (A.length < 3 || B.length < 3) { ctx.msg("Il faut au moins 3 points de chaque côté du coude.", "ko"); return; }
        dr = [droite(A), droite(B)]; const x = (dr[1].b - dr[0].b) / (dr[0].a - dr[1].a); inter = [x, dr[0].a * x + dr[0].b];
        q("#cVE").textContent = fr(x, 1) + " mL"; trace(); ctx.son("clic");
      };
      q("#cRe").onclick = () => { V = 0; pts = []; dr = null; inter = null; q("#cVE").textContent = "—"; ctx.noter(null); trace(); };
      q("#cNote").onclick = () => {
        if (!inter) { ctx.msg("Trace d'abord les deux droites pour lire V<sub>E</sub> à leur intersection.", "ko"); return; }
        const A = pts.filter(p => p[0] < inter[0] - .4).length, B = pts.filter(p => p[0] > inter[0] + .4).length;
        ctx.noter({ VE: inter[0], etal, A, B }, [`${pts.length} mesures de conductivité`, `V<sub>E</sub> = ${fr(inter[0], 1)} mL (intersection des droites)`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      trace();
    },
    verifier(r, d) {
      if (r.A < 3 || r.B < 3) return { ok: false, msg: "Une de tes droites repose sur trop peu de points : il en faut au moins 3 de chaque côté de l'équivalence." };
      if (Math.abs(r.VE - d.Veq) > .5) return { ok: false, msg: `L'intersection de tes droites (${fr(r.VE, 1)} mL) ne tombe pas au coude de la courbe : vérifie ton estimation et retrace les droites.` };
      return { ok: true, msg: `Deux belles droites, et l'intersection donne V<sub>E</sub>.${r.etal ? "" : " (Pense quand même à étalonner le conductimètre la prochaine fois.)"}` };
    },
    questions(r, d) {
      const c = d.cB * r.VE / d.VA, t = c * 58.5;
      return [
        { q: "Pourquoi la conductivité diminue-t-elle légèrement avant l'équivalence ?", opts: ["Les ions Cl⁻ qui précipitent sont remplacés par des ions NO₃⁻, un peu moins conducteurs", "Les ions Ag⁺ s'accumulent dans la solution", "La solution est diluée par l'eau ajoutée", "Le précipité AgCl conduit le courant"], ok: 0, expl: "Avant l'équivalence, chaque ion Cl⁻ consommé est remplacé par un ion NO₃⁻ (λ plus faible) : σ baisse un peu. Après l'équivalence, on ajoute des ions Ag⁺ et NO₃⁻ qui ne réagissent plus : σ augmente nettement." },
        { q: `Avec V<sub>E</sub> = ${fr(r.VE, 1)} mL, calcule la concentration c en ions chlorure du sérum.`, num: c, unite: "mol/L", tol: .02, affiche: sci(c), expl: `c = c<sub>B</sub> × V<sub>E</sub> / V<sub>A</sub> = 5,00 × 10⁻² × ${fr(r.VE, 1)} / 5,0 = ${sci(c)} mol/L.` },
        { q: "Déduis-en la concentration en masse t de chlorure de sodium du sérum.", num: t, unite: "g/L", tol: .03, affiche: fr(t, 2), expl: `t = c × M(NaCl) = ${sci(c)} × 58,5 = ${fr(t, 2)} g/L, soit ${fr(t / 10, 2)} % : ${Math.abs(t - 9) < .4 ? "c'est conforme à la notice (0,9 %)" : "c'est un peu éloigné des 0,9 % annoncés"}.` },
        { q: "Pourquoi ajoute-t-on environ 150 mL d'eau avant le titrage ?", opts: ["Pour que la dilution due à la solution versée soit négligeable et que les portions de courbe soient des droites", "Pour accélérer la réaction", "Pour éviter la formation du précipité", "Pour diminuer la conductivité à zéro"], ok: 0, expl: "Avec un grand volume d'eau, le volume total change peu pendant le titrage : la conductivité varie de façon affine avec V, ce qui donne deux droites bien nettes." }
      ];
    }
  };

  /* ================= 8. Suivi cinétique par spectrophotométrie ================= */
  const cinetique = {
    id: "cinetique-spectro", titre: "Un colorant qui pâlit", emoji: "🟣", domaine: "Chimie", niveau: "Terminale",
    resume: "Suivi cinétique au spectrophotomètre : mesurer A(t), trouver t½ et vérifier l'ordre 1.",
    mission: "Suivre la décoloration au spectrophotomètre, déterminer le temps de demi-réaction et répondre aux questions.",
    init() { const t12 = alea(90, 170, 1); return { t12, k: Math.LN2 / t12, A0: alea(1.0, 1.3), lam: 590 }; },
    contexte: () => `<p>Le cristal violet est un colorant qui se décolore lentement en milieu basique : la solution passe du violet à l'incolore.</p><p>Tu dois suivre cette transformation au <b>spectrophotomètre</b>, déterminer le <b>temps de demi-réaction</b> t<sub>1/2</sub> et vérifier si la réaction est d'ordre 1 par rapport au colorant.</p>`,
    donnees: () => liste(["Le cristal violet absorbe à λ = 590 nm ; les autres espèces n'absorbent pas", "Loi de Beer-Lambert : A = k × [colorant]", "Soude : corrosive", "Ordre 1 : la concentration décroît exponentiellement, ln(A) est une fonction affine du temps et t<sub>1/2</sub> ne dépend pas de la concentration initiale"]),
    requis: ["spectro", "cuves", "chrono", "becher", "sol_titrante", ["pissette", "eau_dist"]],
    securite: ["blouse", "lunettes", "gants"],
    acceptes: ["pissette", "eau_dist", "pipette_graduee", "pipette_jaugee", "propipette", "eprouvette", "papier_abs", "agitateur_verre", "bidons", "interface"],
    pieges: { burette: "il n'y a pas de titrage ici : on suit une absorbance au cours du temps.", phmetre: "on suit la couleur du colorant, pas le pH.", plaque: "on travaille à température constante : la chauffer changerait la vitesse de réaction.", phenol: "inutile : c'est le colorant lui-même qui sert de témoin." },
    ordre: ["Régler le spectrophotomètre à 590 nm et faire le blanc", "Préparer les volumes de colorant et de soude séparément", "Mélanger les deux solutions et déclencher le chronomètre", "Remplir rapidement une cuve et la placer dans le spectrophotomètre", "Mesurer l'absorbance à intervalles réguliers", "Tracer A = f(t) et déterminer t1/2"],
    astuces: ["Spectrophotomètre + cuves + chronomètre : le trio du suivi cinétique.", "Le chronomètre démarre au moment du mélange, pas à la première mesure.", "Mesure régulièrement pendant au moins 2 ou 3 temps de demi-réaction.", "k = ln 2 / t<sub>1/2</sub> pour une réaction d'ordre 1."],
    aide: {
      materiel: ["Il faut l'appareil qui mesure l'absorbance, ses récipients, de quoi mesurer le temps, et de l'eau distillée pour le blanc.", "La liste : spectrophotomètre, cuves, chronomètre, bécher, soude, eau distillée, et blouse, lunettes, gants (soude)."],
      protocole: ["Comme toujours au spectrophotomètre : on règle λ et on fait le blanc avant tout.", "Le chronomètre se déclenche au moment du mélange."],
      manip: ["Fais le blanc, puis clique sur « Mélanger et lancer le chrono ». Le temps défile en accéléré : mesure A toutes les 30 s environ.", "Continue jusqu'à ce que A soit nettement plus faible (au moins 2 à 3 t<sub>1/2</sub>), avec au moins 6 mesures.", "t<sub>1/2</sub> : c'est la date où A vaut la moitié de A<sub>0</sub>. Le bouton « ln A » te montre si les points s'alignent (ordre 1)."],
      questions: ["Si ln(A) = f(t) est une droite, la réaction est d'ordre 1, et k = ln 2 / t<sub>1/2</sub>."]
    },
    manip(z, ctx) {
      const d = ctx.d; let blanc = false, t0 = null, pts = [], lnA = false, id = null;
      const tSim = () => t0 === null ? 0 : Math.min(600, (Date.now() - t0) / 1000 * 10);
      const A = t => d.A0 * Math.exp(-d.k * t) + (blanc ? 0 : .1) + ctx.bruit(.006);
      z.innerHTML = `<div class="lb-manip-r">
        <div class="lb-afficheur"><span>λ = 590 nm</span><span>t = <b id="kT">0 s</b></span><span>A = <b id="kA">—</b></span></div>
        <div class="lb-btns"><button type="button" class="lb-btn" id="kBl">⚪ Faire le blanc</button><button type="button" class="lb-btn lb-btn-violet" id="kGo">🧪 Mélanger et lancer le chrono</button></div>
        <div class="lb-btns"><button type="button" class="lb-btn lb-btn-vert" id="kMes" disabled>📏 Mesurer A</button><button type="button" class="lb-btn lb-btn-clair" id="kLn">📉 Tracer ln A = f(t)</button><button type="button" class="lb-btn lb-btn-clair" id="kRe">🔁 Recommencer</button></div>
        <p class="lb-petit">Le temps défile 10 fois plus vite qu'en vrai (10 minutes de réaction en 1 minute).</p></div>
        <div class="lb-manip-g"><svg viewBox="0 0 340 220" class="lb-svg lb-graphe" id="kG" role="img" aria-label="Absorbance en fonction du temps"></svg>
          <div class="lb-ligne"><label for="kT12">t<sub>1/2</sub> lu sur la courbe :</label><input id="kT12" inputmode="decimal" size="5" placeholder="ex. 120"><span>s</span><button type="button" class="lb-btn lb-btn-vert" id="kNote">📝 Noter</button></div></div>`;
      const q = s => z.querySelector(s);
      const trace = () => {
        if (lnA) { const P = pts.filter(p => p[1] > 0).map(p => [p[0], Math.log(p[1])]); const dd = P.length >= 3 ? droite(P) : null;
          graphe(q("#kG"), { xmax: 600, ymin: -3, ymax: .5, pasX: 100, pasY: .5, decY: 1, xl: "t (s)", yl: "ln A", pts: P, couleur: "#6d4fd1",
            apres: (X, Y) => dd ? `<line x1="${X(0)}" y1="${Y(dd.b)}" x2="${X(600)}" y2="${Y(dd.a * 600 + dd.b)}" stroke="#2e7d32" stroke-width="1.8"/>` : "" }); }
        else graphe(q("#kG"), { xmax: 600, ymax: 1.4, pasX: 100, pasY: .2, decY: 1, xl: "t (s)", yl: "A", pts,
          apres: (X, Y) => pts.length ? `<line x1="44" x2="326" y1="${Y(pts[0][1] / 2)}" y2="${Y(pts[0][1] / 2)}" stroke="#d0247a" stroke-dasharray="4 3"/><text x="324" y="${Y(pts[0][1] / 2) - 4}" font-size="9" fill="#d0247a" text-anchor="end">A₀ / 2</text>` : "" });
      };
      const tic = () => { if (!document.body.contains(z)) { clearInterval(id); return; } const t = tSim(); q("#kT").textContent = Math.round(t) + " s"; if (t >= 600) { clearInterval(id); q("#kMes").disabled = true; ctx.msg("Fin du suivi (10 minutes).", ""); } };
      q("#kBl").onclick = () => { if (t0 !== null) { ctx.msg("Le blanc se fait avant de lancer la réaction.", "ko"); return; } blanc = true; q("#kBl").classList.add("fait"); q("#kBl").textContent = "✓ Blanc fait"; ctx.son("clic"); };
      q("#kGo").onclick = () => { if (t0 !== null) return; t0 = Date.now(); pts = [[0, A(0)]]; q("#kA").textContent = fr(pts[0][1], 3); q("#kMes").disabled = false; q("#kGo").disabled = true; id = setInterval(tic, 200); trace(); ctx.son("ok"); ctx.msg("C'est parti ! Mesure A régulièrement.", ""); };
      q("#kMes").onclick = () => { const t = Math.round(tSim()); const a = A(t); pts.push([t, a]); q("#kA").textContent = fr(a, 3); trace(); ctx.son("clic"); };
      q("#kLn").onclick = () => { lnA = !lnA; q("#kLn").textContent = lnA ? "📈 Revenir à A = f(t)" : "📉 Tracer ln A = f(t)"; trace(); };
      q("#kRe").onclick = () => { clearInterval(id); t0 = null; pts = []; q("#kMes").disabled = true; q("#kGo").disabled = false; q("#kT").textContent = "0 s"; q("#kA").textContent = "—"; ctx.noter(null); trace(); };
      q("#kNote").onclick = () => {
        const t12 = ctx.lireNombre(q("#kT12").value);
        if (pts.length < 2) { ctx.msg("Lance d'abord la réaction et fais des mesures.", "ko"); return; }
        if (isNaN(t12)) { ctx.msg("Écris la valeur de t<sub>1/2</sub> lue sur ta courbe.", "ko"); return; }
        ctx.noter({ t12, blanc, n: pts.length, tmax: Math.max(...pts.map(p => p[0])) }, [`${pts.length} mesures d'absorbance`, `t<sub>1/2</sub> = ${fr(t12, 0)} s`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      trace();
    },
    verifier(r, d) {
      if (!r.blanc) return { ok: false, msg: "Ton absorbance ne tend pas vers 0 alors que la solution se décolore : as-tu fait le blanc ?" };
      if (r.n < 6) return { ok: false, msg: "Trop peu de mesures pour tracer une courbe fiable : il en faut au moins 6." };
      if (r.tmax < 1.8 * d.t12) return { ok: false, msg: "Tu as arrêté trop tôt : suis la réaction pendant au moins 2 à 3 temps de demi-réaction." };
      if (Math.abs(r.t12 - d.t12) / d.t12 > .12) return { ok: false, msg: `Avec t<sub>1/2</sub> = ${fr(r.t12, 0)} s, l'absorbance n'est pas égale à A<sub>0</sub>/2 sur ta courbe : relis l'abscisse du point où la courbe croise la ligne « A₀ / 2 ».` };
      return { ok: true, msg: "Ta courbe est complète et t<sub>1/2</sub> est bien lu." };
    },
    questions(r) {
      const k = Math.LN2 / r.t12;
      return [
        { q: "Comment vérifier que la réaction est d'ordre 1 par rapport au colorant ?", opts: ["ln(A) = f(t) est une droite (et t<sub>1/2</sub> ne dépend pas de la concentration initiale)", "A = f(t) est une droite", "A augmente au cours du temps", "La solution change de couleur"], ok: 0, expl: "Pour un ordre 1, [colorant] = [colorant]₀ × e<sup>−kt</sup>. Comme A est proportionnelle à la concentration, ln(A) = ln(A₀) − k t : c'est une fonction affine du temps." },
        { q: "Pourquoi peut-on suivre la concentration du colorant avec l'absorbance ?", opts: ["Le colorant est la seule espèce qui absorbe à 590 nm et A est proportionnelle à sa concentration", "L'absorbance mesure la vitesse de la réaction", "La soude absorbe aussi à 590 nm", "L'absorbance est toujours égale à 1"], ok: 0, expl: "Loi de Beer-Lambert : A = k × [colorant], valable car seul le cristal violet absorbe à cette longueur d'onde." },
        { q: `Avec t<sub>1/2</sub> = ${fr(r.t12, 0)} s, calcule la constante de vitesse k.`, num: k, unite: "s⁻¹", tol: .03, affiche: sci(k), expl: `k = ln 2 / t<sub>1/2</sub> = 0,693 / ${fr(r.t12, 0)} = ${sci(k)} s⁻¹.` },
        { q: "Si on refait l'expérience à une température plus élevée, le temps de demi-réaction…", opts: ["diminue : la température est un facteur cinétique", "augmente", "ne change pas", "devient nul"], ok: 0, expl: "Une température plus élevée augmente la vitesse de réaction : la décoloration est plus rapide et t<sub>1/2</sub> diminue." }
      ];
    }
  };

  /* ================= 9. Charge d'un condensateur (dipôle RC) ================= */
  const rc = {
    id: "condensateur-rc", titre: "La temporisation du plafonnier", emoji: "💡", domaine: "Physique", niveau: "Terminale",
    resume: "Charge d'un condensateur : enregistrer u_C(t), déterminer τ et en déduire la capacité C.",
    mission: "Enregistrer la charge du condensateur, déterminer la constante de temps τ et en déduire C.",
    init() { const C = [47, 100, 220][Math.floor(Math.random() * 3)] * alea(.93, 1.07) * 1e-6, R = 10e3; return { C, R, E: 5.0, tau: R * C }; },
    contexte: () => `<p>Dans une voiture, le plafonnier reste allumé quelques secondes après la fermeture de la portière : c'est un circuit RC qui fixe cette durée.</p><p>L'étiquette du condensateur est illisible. Tu dois enregistrer sa <b>charge</b> à travers une résistance connue, déterminer la <b>constante de temps τ</b> et en déduire sa capacité C.</p>`,
    donnees: () => liste(["Générateur de tension continue : E = 5,0 V", "Résistance : R = 10,0 kΩ", "Constante de temps : τ = R × C", "À t = τ, la tension aux bornes du condensateur vaut 63 % de E"]),
    requis: ["generateur", "resistance", "condensateur", "interrupteur", "fils", ["interface", "oscillo"]],
    securite: [],
    acceptes: ["interface", "oscillo", "multimetre", "plaquette", "gbf"],
    pieges: { bobine: "le circuit étudié est un dipôle RC, pas RL.", phmetre: "rien à voir : on mesure une tension électrique.", chrono: "la charge dure parfois moins d'une seconde : un chronomètre à main est trop imprécis, il faut une acquisition.", lentille_cv: "inutile : c'est un TP d'électricité." },
    ordre: ["Réaliser le circuit série : générateur, interrupteur, résistance, condensateur", "Brancher l'interface d'acquisition aux bornes du condensateur", "Vérifier que le condensateur est déchargé", "Fermer l'interrupteur en lançant l'acquisition", "Repérer la tension 0,63 × E sur la courbe et lire τ", "Calculer C = τ / R"],
    astuces: ["Il faut de quoi alimenter, les deux dipôles R et C, et de quoi enregistrer une tension qui varie vite.", "On câble le circuit avant de brancher la mesure.", "τ se lit à l'abscisse du point où u<sub>C</sub> = 0,63 × E.", "Attention aux unités : C = τ / R, avec τ en s et R en Ω, donne C en F."],
    aide: {
      materiel: ["Il faut un générateur, la résistance, le condensateur, un interrupteur, des fils et une interface d'acquisition (ou un oscilloscope).", "Pas de blouse ici : c'est un TP d'électricité en basse tension."],
      protocole: ["On câble d'abord le circuit, puis on branche l'acquisition aux bornes du condensateur.", "On calcule C tout à la fin, avec τ."],
      manip: ["Clique sur « Fermer l'interrupteur » pour enregistrer la charge, puis affiche la ligne u = 0,63 E.", "Déplace le curseur jusqu'au point où la courbe croise la ligne 0,63 E : son abscisse, c'est τ.", "Tu peux aussi utiliser la tangente à l'origine : elle coupe la droite u = E à t = τ."],
      questions: ["u<sub>C</sub>(τ) = E × (1 − e<sup>−1</sup>) ≈ 0,63 E.", "C = τ / R : convertis en µF à la fin (1 µF = 10⁻⁶ F)."]
    },
    manip(z, ctx) {
      const d = ctx.d, tmax = Math.ceil(d.tau * 6 * 2) / 2; let charge = false, ligne = false, tCur = 0, dessin = 0, id = null;
      const u = t => d.E * (1 - Math.exp(-t / d.tau));
      z.innerHTML = `<div class="lb-manip-g"><svg viewBox="0 0 340 220" class="lb-svg lb-graphe" id="rG" role="img" aria-label="Tension aux bornes du condensateur en fonction du temps"></svg>
        <div class="lb-ligne"><label for="rT">Curseur :</label><input type="range" id="rT" min="0" max="${tmax}" step="${(tmax / 300).toFixed(4)}" value="0"><b id="rLec">t = 0 s · u = 0 V</b></div></div>
        <div class="lb-manip-r">
        <div class="lb-btns"><button type="button" class="lb-btn lb-btn-violet" id="rGo">⚡ Fermer l'interrupteur (acquisition)</button><button type="button" class="lb-btn lb-btn-clair" id="rL">➖ Tracer u = 0,63 E</button><button type="button" class="lb-btn lb-btn-clair" id="rRe">🔁 Décharger et recommencer</button></div>
        <div class="lb-ligne"><label for="rTau">τ lu sur la courbe :</label><input id="rTau" inputmode="decimal" size="6" placeholder="ex. 1,0"><span>s</span><button type="button" class="lb-btn lb-btn-vert" id="rNote">📝 Noter</button></div></div>`;
      const q = s => z.querySelector(s);
      const trace = () => graphe(q("#rG"), { xmax: tmax, ymax: 6, pasY: 1, pasX: tmax / 5, decX: tmax / 5 < 1 ? 2 : 1, decY: 0, xl: "t (s)", yl: "u_C (V)",
        apres: (X, Y) => { let p = ""; const n = Math.round(200 * dessin); for (let i = 0; i <= n; i++) { const t = tmax * i / 200; p += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(u(t) + (i % 7 ? 0 : 0)).toFixed(1); }
          let s = n ? `<path d="${p}" fill="none" stroke="#1d4796" stroke-width="2.2"/>` : "";
          s += `<line x1="44" x2="326" y1="${Y(d.E)}" y2="${Y(d.E)}" stroke="#9aa3b2" stroke-dasharray="3 3"/><text x="326" y="${Y(d.E) - 3}" font-size="9" fill="#6b7486" text-anchor="end">E</text>`;
          if (ligne) s += `<line x1="44" x2="326" y1="${Y(.63 * d.E)}" y2="${Y(.63 * d.E)}" stroke="#d0247a" stroke-dasharray="4 3"/><text x="326" y="${Y(.63 * d.E) - 3}" font-size="9" fill="#d0247a" text-anchor="end">0,63 E</text>`;
          if (charge) s += `<line x1="${X(tCur)}" x2="${X(tCur)}" y1="18" y2="186" stroke="#e0a400" stroke-width="1.5"/><circle cx="${X(tCur)}" cy="${Y(u(tCur))}" r="4" fill="#e0a400"/>`;
          return s; } });
      const lec = () => { q("#rLec").textContent = `t = ${fr(tCur, 2)} s · u = ${charge ? fr(u(tCur), 2) : "0"} V`; };
      q("#rGo").onclick = () => { if (charge) return; charge = true; dessin = 0; ctx.son("ok"); id = setInterval(() => { dessin = Math.min(1, dessin + .05); trace(); if (dessin >= 1) clearInterval(id); }, 50); };
      q("#rL").onclick = () => { ligne = !ligne; trace(); };
      q("#rT").oninput = e => { tCur = +e.target.value; lec(); trace(); };
      q("#rRe").onclick = () => { clearInterval(id); charge = false; dessin = 0; ctx.noter(null); lec(); trace(); ctx.msg("Condensateur déchargé (court-circuit) : prêt pour une nouvelle acquisition.", ""); };
      q("#rNote").onclick = () => {
        const tau = ctx.lireNombre(q("#rTau").value);
        if (!charge) { ctx.msg("Enregistre d'abord la charge du condensateur.", "ko"); return; }
        if (isNaN(tau)) { ctx.msg("Écris la valeur de τ lue sur la courbe.", "ko"); return; }
        ctx.noter({ tau }, [`Charge enregistrée (E = 5,0 V ; R = 10,0 kΩ)`, `τ = ${fr(tau, 2)} s`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      lec(); trace();
    },
    verifier(r, d) {
      if (Math.abs(r.tau - d.tau) / d.tau > .06) return { ok: false, msg: `À t = ${fr(r.tau, 2)} s, la tension n'est pas égale à 0,63 × E sur ta courbe. Trace la ligne 0,63 E et place le curseur sur son intersection avec la courbe.` };
      return { ok: true, msg: "τ est bien lu à 63 % de la tension finale." };
    },
    questions(r, d) {
      const C = r.tau / d.R * 1e6;
      return [
        { q: "Que vaut la tension u<sub>C</sub> à la date t = τ pendant la charge ?", opts: ["Environ 63 % de E", "E / 2", "E", "Environ 37 % de E"], ok: 0, expl: "u<sub>C</sub>(t) = E (1 − e<sup>−t/τ</sup>), donc u<sub>C</sub>(τ) = E (1 − e<sup>−1</sup>) ≈ 0,63 E." },
        { q: `Avec τ = ${fr(r.tau, 2)} s et R = 10,0 kΩ, calcule la capacité C du condensateur (en µF).`, num: C, unite: "µF", tol: .02, affiche: fr(C, 0), expl: `C = τ / R = ${fr(r.tau, 2)} / (10,0 × 10³) = ${sci(C * 1e-6)} F = ${fr(C, 0)} µF.` },
        { q: "Au bout de combien de temps considère-t-on que le condensateur est chargé ?", opts: ["Environ 5τ (u<sub>C</sub> atteint 99 % de E)", "τ", "τ / 2", "Il n'est jamais chargé"], ok: 0, expl: "À t = 5τ, u<sub>C</sub> = E (1 − e<sup>−5</sup>) ≈ 0,99 E : on considère que le régime permanent est atteint." },
        { q: "Pour que le plafonnier reste allumé deux fois plus longtemps, on peut…", opts: ["doubler la résistance R (ou la capacité C)", "doubler la tension E", "diviser R par deux", "enlever le condensateur"], ok: 0, expl: "La durée est proportionnelle à τ = R × C : doubler R ou C double τ. La tension E ne change pas τ." }
      ];
    }
  };

  /* ================= 10. Diffraction : le diamètre d'un cheveu ================= */
  const diffraction = {
    id: "diffraction-cheveu", titre: "Le diamètre d'un cheveu", emoji: "💇", domaine: "Physique", niveau: "Terminale",
    resume: "Diffraction d'un laser par des fils calibrés : courbe d'étalonnage puis mesure du diamètre d'un cheveu.",
    mission: "Mesurer la largeur de la tache centrale pour des fils calibrés et un cheveu, et en déduire le diamètre du cheveu.",
    init: () => ({ lam: 650e-9, D: 2.00, ac: alea(55, 95, 1), fils: [50, 75, 100, 125, 150] }),
    contexte: () => `<p>Un laboratoire de cosmétique veut mesurer l'effet d'un shampooing « épaississant » sur le diamètre des cheveux.</p><p>Tu dois éclairer des <b>fils calibrés</b> puis un <b>cheveu</b> avec un laser, mesurer la largeur L de la tache centrale de diffraction sur l'écran, et en déduire le diamètre a du cheveu.</p>`,
    donnees: () => liste(["Laser rouge : λ = 650 nm (ne jamais regarder le faisceau, ni directement ni par réflexion)", "Distance fil–écran : D = 2,00 m", "Fils calibrés : a = 50, 75, 100, 125 et 150 µm", "Écart angulaire : θ = λ / a et, pour les petits angles, θ ≈ L / (2D)"]),
    requis: ["laser", "fentes", "ecran", ["metre", "reglet"]],
    securite: [],
    acceptes: ["metre", "reglet", "banc_optique", "pied_coulisse"],
    pieges: { lanterne: "la diffraction s'observe avec une lumière monochromatique et directive : c'est le rôle du laser.", lentille_cv: "inutile : on ne forme pas d'image, on observe une figure de diffraction.", prisme: "il disperse la lumière, il ne sert pas à mesurer une figure de diffraction.", reseau: "le sujet porte sur la diffraction par un fil, pas par un réseau." },
    ordre: ["Placer le laser, le support du fil et l'écran, et mesurer D = 2,00 m", "Allumer le laser en orientant le faisceau vers le mur, jamais vers les yeux", "Placer un fil calibré et mesurer la largeur L de la tache centrale", "Recommencer pour les autres fils calibrés", "Tracer L = f(1/a) (courbe d'étalonnage)", "Placer le cheveu, mesurer L et en déduire son diamètre"],
    astuces: ["Laser + fils + écran + de quoi mesurer : c'est tout !", "Sécurité laser : le faisceau ne doit jamais croiser les yeux de personne.", "Mesure L d'un bord sombre à l'autre de la tache centrale, en millimètres.", "Plus le fil est fin, plus la tache centrale est large : L est proportionnelle à 1/a."],
    aide: {
      materiel: ["Il faut une source de lumière monochromatique, les objets diffractants (fils calibrés et cheveu), un écran et de quoi mesurer.", "La liste : laser, fentes et fils de diffraction, écran, mètre ruban (ou réglet). Pas de blouse ici."],
      protocole: ["On installe et on mesure D d'abord, puis on allume le laser en sécurité.", "On mesure d'abord les fils calibrés (pour l'étalonnage), le cheveu en dernier."],
      manip: ["Choisis un fil, puis lis la largeur L de la tache centrale sur la règle (d'une extinction à l'autre) et écris-la dans le tableau.", "Mesure au moins 3 fils, puis le cheveu. La droite L = f(1/a) se trace toute seule.", "Pour le cheveu : a = 2λD / L, ou lis 1/a sur la droite d'étalonnage."],
      questions: ["θ = λ / a et θ ≈ L / (2D), donc a = 2 λ D / L. Attention aux unités : λ en m, D en m, L en m."]
    },
    manip(z, ctx) {
      const d = ctx.d; let obj = 50; const L = {}, vrai = a => 2 * d.lam * d.D / (a * 1e-6) * 1000;
      z.innerHTML = `<div class="lb-diff">
        <div class="lb-btns" role="radiogroup" aria-label="Objet diffractant">${d.fils.map(a => `<button type="button" class="lb-btn lb-btn-petit" role="radio" data-a="${a}">Fil ${a} µm</button>`).join("")}<button type="button" class="lb-btn lb-btn-petit" role="radio" data-a="c">💇 Cheveu</button></div>
        <svg viewBox="0 0 440 120" class="lb-svg lb-ecran-laser" id="dE" role="img" aria-label="Figure de diffraction sur l'écran, avec une règle graduée en millimètres"></svg>
        <div class="lb-ligne"><label for="dL">L mesurée pour <b id="dNom">le fil 50 µm</b> :</label><input id="dL" inputmode="decimal" size="5" placeholder="ex. 26"><span>mm</span><button type="button" class="lb-btn" id="dOk">✔ Écrire dans le tableau</button></div>
        <div class="lb-diff-bas"><table class="lb-tab"><thead><tr><th>Objet</th><th>a (µm)</th><th>L (mm)</th></tr></thead><tbody id="dTab"></tbody></table>
          <svg viewBox="0 0 340 220" class="lb-svg lb-graphe" id="dG" role="img" aria-label="Courbe d'étalonnage L en fonction de 1/a"></svg></div>
        <div class="lb-ligne"><label for="dAc">Diamètre du cheveu :</label><input id="dAc" inputmode="decimal" size="5" placeholder="ex. 70"><span>µm</span><button type="button" class="lb-btn lb-btn-vert" id="dNote">📝 Noter</button></div></div>`;
      const q = s => z.querySelector(s);
      const ecran = () => {
        const a = obj === "c" ? d.ac : obj, Lv = vrai(a), px = 6, cx = 220; let s = `<rect width="440" height="120" fill="#11151c"/>`;
        for (let i = -210; i <= 210; i += 2) { const x = i / px / 1000, b = Math.PI * a * 1e-6 * x / (d.lam * d.D), I = b === 0 ? 1 : (Math.sin(b) / b) ** 2; s += `<rect x="${cx + i - 1}" y="18" width="2.2" height="54" fill="#ff2a2a" opacity="${Math.min(1, Math.sqrt(I) * 1.05).toFixed(3)}"/>`; }
        s += `<rect x="10" y="84" width="420" height="30" fill="#ffe9a8"/>`;
        for (let mm = -35; mm <= 35; mm++) { const x = cx + mm * px; s += `<line x1="${x}" x2="${x}" y1="84" y2="${mm % 10 ? (mm % 5 ? 89 : 93) : 97}" stroke="#7a5a12"/>`; if (mm % 10 === 0) s += `<text x="${x}" y="109" font-size="9" text-anchor="middle" fill="#7a5a12">${mm}</text>`; }
        s += `<text x="426" y="109" font-size="9" text-anchor="end" fill="#7a5a12">mm</text>`;
        q("#dE").innerHTML = s;
        q("#dNom").textContent = obj === "c" ? "le cheveu" : `le fil ${obj} µm`;
        z.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.a === String(obj))));
        return Lv;
      };
      const tab = () => {
        q("#dTab").innerHTML = d.fils.concat(["c"]).filter(a => L[a] !== undefined).map(a => `<tr><td>${a === "c" ? "Cheveu" : "Fil"}</td><td>${a === "c" ? "?" : a}</td><td>${fr(L[a], 1)}</td></tr>`).join("") || `<tr><td colspan="3" class="lb-petit">Aucune mesure</td></tr>`;
        const P = d.fils.filter(a => L[a] !== undefined).map(a => [1000 / a, L[a]]);
        const k = P.length >= 2 ? P.reduce((s, p) => s + p[0] * p[1], 0) / P.reduce((s, p) => s + p[0] * p[0], 0) : null;
        graphe(q("#dG"), { xmax: 25, ymax: 60, pasX: 5, pasY: 10, xl: "1/a (mm⁻¹)", yl: "L (mm)", pts: P,
          apres: (X, Y) => (k ? `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(Math.min(25, 60 / k))}" y2="${Y(Math.min(60, 25 * k))}" stroke="#2e7d32" stroke-width="1.8"/><text x="322" y="30" font-size="10" fill="#2e7d32" text-anchor="end">L = ${fr(k, 2)} × (1/a)</text>` : "") + (k && L.c !== undefined ? `<line x1="44" x2="${X(L.c / k)}" y1="${Y(L.c)}" y2="${Y(L.c)}" stroke="#d0247a" stroke-dasharray="4 3"/><line x1="${X(L.c / k)}" x2="${X(L.c / k)}" y1="${Y(L.c)}" y2="186" stroke="#d0247a" stroke-dasharray="4 3"/>` : "") });
      };
      z.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { obj = b.dataset.a === "c" ? "c" : +b.dataset.a; ecran(); q("#dL").value = L[obj] !== undefined ? fr(L[obj], 1) : ""; ctx.son("clic"); });
      q("#dOk").onclick = () => { const x = ctx.lireNombre(q("#dL").value); if (isNaN(x) || x <= 0) { ctx.msg("Écris la largeur L lue sur la règle, en mm.", "ko"); return; } L[obj] = x; tab(); ctx.son("clic"); ctx.msg(`L = ${fr(x, 1)} mm pour ${obj === "c" ? "le cheveu" : "le fil de " + obj + " µm"}.`, ""); };
      q("#dNote").onclick = () => {
        const ac = ctx.lireNombre(q("#dAc").value), nf = d.fils.filter(a => L[a] !== undefined).length;
        if (nf < 3) { ctx.msg("Mesure au moins 3 fils calibrés pour tracer la courbe d'étalonnage.", "ko"); return; }
        if (L.c === undefined) { ctx.msg("Mesure aussi la tache du cheveu.", "ko"); return; }
        if (isNaN(ac)) { ctx.msg("Écris le diamètre du cheveu que tu trouves.", "ko"); return; }
        ctx.noter({ L: Object.assign({}, L), ac, nf }, [`${nf} fils calibrés mesurés`, `Cheveu : L = ${fr(L.c, 1)} mm`, `Diamètre du cheveu : a = ${fr(ac, 0)} µm`]);
        ctx.msg("Résultat noté : appelle le prof !", "ok");
      };
      ecran(); tab();
    },
    verifier(r, d) {
      const vrai = a => 2 * d.lam * d.D / (a * 1e-6) * 1000;
      for (const a of d.fils) if (r.L[a] !== undefined && Math.abs(r.L[a] - vrai(a)) / vrai(a) > .09) return { ok: false, msg: `Pour le fil de ${a} µm, la largeur ${fr(r.L[a], 1)} mm ne correspond pas à la tache centrale : mesure d'une extinction (zone sombre) à l'autre, autour du centre.` };
      if (Math.abs(r.L.c - vrai(d.ac)) / vrai(d.ac) > .09) return { ok: false, msg: "Ta mesure de la tache du cheveu est imprécise : remesure d'une extinction à l'autre." };
      if (Math.abs(r.ac - d.ac) / d.ac > .1) return { ok: false, msg: `Un diamètre de ${fr(r.ac, 0)} µm n'est pas cohérent avec ta mesure de L : utilise ta droite d'étalonnage (ou a = 2λD / L).` };
      return { ok: true, msg: "Mesures cohérentes avec la courbe d'étalonnage." };
    },
    questions(r, d) {
      const a = 2 * d.lam * d.D / (r.L.c / 1000) * 1e6;
      return [
        { q: "Quelle relation donne l'écart angulaire θ de la tache centrale ?", opts: ["θ = λ / a", "θ = a / λ", "θ = λ × a", "θ = L × D"], ok: 0, expl: "θ = λ / a (θ en rad, λ et a en m) : plus l'objet est fin, plus la diffraction est importante." },
        { q: `Avec ta mesure (L = ${fr(r.L.c, 1)} mm), calcule le diamètre du cheveu à partir de a = 2λD / L.`, num: a, unite: "µm", tol: .03, affiche: fr(a, 0), expl: `a = 2 × 650 × 10⁻⁹ × 2,00 / (${fr(r.L.c, 1)} × 10⁻³) = ${fr(a, 0)} × 10⁻⁶ m = ${fr(a, 0)} µm.` },
        { q: "Si on éloigne l'écran (D plus grand), la tache centrale…", opts: ["s'élargit (L est proportionnelle à D)", "rétrécit", "ne change pas", "disparaît"], ok: 0, expl: "L = 2 D θ = 2 λ D / a : L est proportionnelle à D. Éloigner l'écran rend la mesure plus précise." },
        { q: "Pourquoi utilise-t-on un laser plutôt qu'une lampe ordinaire ?", opts: ["Sa lumière est monochromatique et très directive", "Il chauffe le fil", "Il éclaire plus de couleurs", "Il ne présente aucun danger"], ok: 0, expl: "La figure de diffraction n'est nette qu'avec une lumière monochromatique et un faisceau étroit. Le laser reste dangereux pour les yeux !" }
      ];
    }
  };

  return [prelevement, titrage, dilution, spectro, ultrasons, lentille, titragePH, titrageCond, cinetique, rc, diffraction];
})();
