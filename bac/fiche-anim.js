/* Fiche méthode : exemples animés pour chaque type de question de bac.
   Fait maison, en SVG, sans bibliothèque. Repère les questions de la fiche par mots-clés
   (variations, limites/asymptotes, solution unique, convexité, tangente) et ajoute sous chacune
   un lecteur « 🎬 Voir les cas » avec les différents cas possibles.
   Accessibilité : bouton pause, rien ne bouge si « réduire les animations » est demandé,
   texte alternatif (title/desc) et explication écrite pour chaque cas. */
window.FicheAnim = (() => {
  const W = 360, HT = 230, M = { g: 30, d: 12, h: 12, b: 24 };
  const calme = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const der = (f, x) => (f(x + 1e-3) - f(x - 1e-3)) / 2e-3;
  const der2 = (f, x) => (f(x + 1e-2) - 2 * f(x) + f(x - 1e-2)) / 1e-4;
  const COUL = { vert: "#2a7d34", rouge: "#c2410c", bleu: "#1f63d6", encre: "#3d2e22", doux: "#b9a27f", or: "#9a6800" };
  const num = x => String(Math.round(x * 100) / 100).replace(".", ",").replace("-", "−");

  /* ---------- les cas, par type de question ---------- */
  const TYPES = {
    variations: {
      titre: "Variations : le signe de f′ donne le sens",
      cas: [
        { nom: "f croissante", f: x => x ** 3 / 10 + x / 2, X: [-3, 3], Y: [-4.5, 4.5], tab: [["−3 → 3", "+", "↗"]], ints: [[-3, 3]],
          alt: "Courbe qui monte de gauche à droite ; la pente de la tangente reste positive.",
          txt: "$f'(x)>0$ sur l'intervalle, donc $f$ est **strictement croissante** : la courbe monte de gauche à droite." },
        { nom: "f décroissante", f: x => -(x ** 3 / 10 + x / 2), X: [-3, 3], Y: [-4.5, 4.5], tab: [["−3 → 3", "−", "↘"]], ints: [[-3, 3]],
          alt: "Courbe qui descend de gauche à droite ; la pente de la tangente reste négative.",
          txt: "$f'(x)<0$ sur l'intervalle, donc $f$ est **strictement décroissante** : la courbe descend." },
        { nom: "maximum", f: x => 2 - x * x / 2, X: [-3, 3], Y: [-3, 3], tab: [["−3 → 0", "+", "↗"], ["0 → 3", "−", "↘"]], ints: [[-3, 0], [0, 3]], ext: [0, "max"],
          alt: "Courbe qui monte jusqu'au point d'abscisse 0 puis redescend : la tangente y est horizontale, c'est un maximum.",
          txt: "$f'$ s'annule en $0$ **en changeant de signe** (+ puis −) : $f$ admet un **maximum** $f(0)=2$. La tangente y est horizontale." },
        { nom: "minimum", f: x => x * x / 2 - 2, X: [-3, 3], Y: [-3, 3], tab: [["−3 → 0", "−", "↘"], ["0 → 3", "+", "↗"]], ints: [[-3, 0], [0, 3]], ext: [0, "min"],
          alt: "Courbe qui descend jusqu'au point d'abscisse 0 puis remonte : c'est un minimum.",
          txt: "$f'$ s'annule en $0$ en changeant de signe (− puis +) : $f$ admet un **minimum** $f(0)=-2$." },
      ],
    },
    asymptotes: {
      titre: "Limites et asymptotes : quel type de droite ?",
      cas: [
        { nom: "horizontale", f: x => 2 - 3 / (x + 1), X: [0, 12], Y: [-1.5, 3], dom: [0, 12], asy: ["h", 2], lab: "y = 2",
          alt: "La courbe se rapproche de la droite horizontale y = 2 quand x devient très grand.",
          txt: "$\\lim\\limits_{x\\to+\\infty} f(x)=2$ (un **nombre**) : la droite $y=2$ est **asymptote horizontale** en $+\\infty$." },
        { nom: "verticale", f: x => 1 / (x - 1) + 0.5, X: [-0.5, 5], Y: [-1, 8], dom: [5, 1.06], asy: ["v", 1], lab: "x = 1",
          alt: "Quand x se rapproche de 1, la courbe monte à l'infini le long de la droite verticale x = 1.",
          txt: "$\\lim\\limits_{x\\to1^+} f(x)=+\\infty$ (limite **infinie en un nombre**) : la droite $x=1$ est **asymptote verticale**." },
        { nom: "oblique", f: x => x / 2 + 1 + 2 / x, X: [0, 10], Y: [0, 8], dom: [0.35, 10], asy: ["o", 0.5, 1], lab: "y = ½x + 1",
          alt: "La courbe se rapproche d'une droite penchée d'équation y = x/2 + 1.",
          txt: "$\\lim\\limits_{x\\to+\\infty}\\big[f(x)-(\\tfrac12x+1)\\big]=0$ : la droite $y=\\tfrac12x+1$ est **asymptote oblique**. Au bac, l'énoncé te donne la droite et te guide." },
        { nom: "pas d'asymptote", f: x => 0.07 * x * x, X: [0, 10], Y: [-1, 8], dom: [0, 10], asy: null,
          alt: "La courbe monte de plus en plus vite sans se rapprocher d'aucune droite.",
          txt: "$\\lim\\limits_{x\\to+\\infty} f(x)=+\\infty$ : **pas d'asymptote horizontale**. Une limite infinie en $\\pm\\infty$ ne donne pas de droite $y=\\dots$" },
      ],
    },
    tvi: {
      titre: "Solution unique : TVI + stricte monotonie",
      cas: [
        { nom: "croissante", f: x => x ** 3 / 10 + x / 2, X: [-3, 3], Y: [-5.5, 6.5], k: 1,
          alt: "Courbe croissante qui coupe une seule fois la droite horizontale y = k : une seule solution alpha.",
          txt: "$f$ continue et **strictement croissante** sur $[a;b]$, et $f(a)<k<f(b)$ : la courbe coupe la droite $y=k$ **une seule fois**, en $\\alpha$." },
        { nom: "décroissante", f: x => -(x ** 3 / 10 + x / 2), X: [-3, 3], Y: [-5.5, 6.5], k: 1,
          alt: "Courbe décroissante qui coupe une seule fois la droite y = k.",
          txt: "$f$ continue et **strictement décroissante**, $f(b)<k<f(a)$ : **une seule** solution $\\alpha$ aussi." },
        { nom: "pas monotone", f: x => x ** 3 / 3 - x, X: [-2.5, 2.5], Y: [-3.5, 3.5], k: 0.3,
          alt: "Courbe qui monte, descend puis remonte : elle coupe la droite y = k trois fois.",
          txt: "Continue mais **pas monotone** : le TVI donne *au moins* une solution, ici il y en a **3**. Sans « strictement monotone », pas d'unicité !" },
        { nom: "k hors de [f(a) ; f(b)]", f: x => x ** 3 / 10 + x / 2, X: [-3, 3], Y: [-5, 6], k: 5,
          alt: "Courbe croissante qui reste sous la droite y = k : aucune solution.",
          txt: "$k>f(b)$ : $k$ n'est **pas compris** entre $f(a)$ et $f(b)$, la courbe ne touche jamais $y=k$ : **aucune** solution sur $[a;b]$." },
      ],
    },
    convexite: {
      titre: "Convexité : le signe de f″ donne la forme",
      cas: [
        { nom: "convexe", f: x => x * x / 3 - 1.5, X: [-3, 3], Y: [-2.5, 2.5],
          alt: "Courbe en forme de bol ; la tangente qui glisse reste toujours sous la courbe.",
          txt: "$f''(x)>0$ (ou $f'$ croissante) : $f$ est **convexe**, la courbe est **au-dessus** de toutes ses tangentes (forme de « bol »)." },
        { nom: "concave", f: x => 1.5 - x * x / 3, X: [-3, 3], Y: [-2.5, 2.5],
          alt: "Courbe en forme de dôme ; la tangente qui glisse reste toujours au-dessus de la courbe.",
          txt: "$f''(x)<0$ (ou $f'$ décroissante) : $f$ est **concave**, la courbe est **en dessous** de ses tangentes (forme de « dôme »)." },
        { nom: "point d'inflexion", f: x => x ** 3 / 8, X: [-3, 3], Y: [-3.6, 3.6], infl: 0,
          alt: "Courbe d'abord en dôme puis en bol ; au point d'abscisse 0 la tangente traverse la courbe.",
          txt: "$f''$ s'annule en $0$ **en changeant de signe** : point d'**inflexion**. La courbe passe de concave à convexe et la tangente **traverse** la courbe." },
        { nom: "piège : f″ = 0 sans inflexion", f: x => x ** 4 / 30, X: [-3, 3], Y: [-1, 3.2],
          alt: "Courbe en bol très aplatie au milieu : f seconde vaut 0 en 0 mais la courbe reste un bol.",
          txt: "$f''(0)=0$ mais $f''$ **ne change pas de signe** ($f''(x)=\\tfrac25x^2\\ge0$) : **pas** de point d'inflexion. Il faut toujours vérifier le changement de signe." },
      ],
    },
    tangente: {
      titre: "Tangente en a et position de la courbe",
      cas: [
        { nom: "courbe au-dessus", f: x => x * x / 4 + 1, a: 1, X: [-3, 3], Y: [-1.5, 4.5],
          alt: "La tangente au point d'abscisse 1 reste sous la courbe : l'écart f(x) − T(x) est toujours positif.",
          txt: "$T : y=f'(a)(x-a)+f(a)$, ici $y=0{,}5x+0{,}75$. On étudie le signe de $f(x)-T(x)=\\frac{(x-1)^2}{4}\\ge0$ : la courbe est **au-dessus** de la tangente." },
        { nom: "courbe en dessous", f: x => 3 - x * x / 4, a: 1, X: [-3, 3], Y: [-1.5, 5],
          alt: "La tangente au point d'abscisse 1 reste au-dessus de la courbe : l'écart f(x) − T(x) est toujours négatif.",
          txt: "Ici $T : y=-0{,}5x+3{,}25$ et $f(x)-T(x)=-\\frac{(x-1)^2}{4}\\le0$ : la courbe est **en dessous** de la tangente." },
        { nom: "la tangente traverse", f: x => x ** 3 / 6 + 1, a: 0, X: [-3, 3], Y: [-3.6, 5.6],
          alt: "La tangente horizontale en 0 est au-dessus de la courbe à gauche et en dessous à droite : elle traverse la courbe.",
          txt: "Ici $T : y=1$ et $f(x)-T(x)=\\frac{x^3}{6}$ change de signe en $0$ : courbe **en dessous** à gauche, **au-dessus** à droite (point d'inflexion)." },
      ],
    },
  };
  const DETECT = [["tangente", /tangente/], ["convexite", /convexit|inflexion|concav/], ["tvi", /unique solution|valeurs intermediaires|une seule solution/], ["asymptotes", /asymptote|limite/], ["variations", /variation/]];
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------- dessin ---------- */
  function repere(c) {
    const sx = x => M.g + (x - c.X[0]) / (c.X[1] - c.X[0]) * (W - M.g - M.d);
    const sy = y => M.h + (c.Y[1] - y) / (c.Y[1] - c.Y[0]) * (HT - M.h - M.b);
    return { sx, sy };
  }
  function chemin(r, f, a, b, n = 140) {
    let d = "", lev = true;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (!isFinite(y) || Math.abs(y) > 1e3) { lev = true; continue; }
      d += (lev ? "M" : "L") + r.sx(x).toFixed(1) + " " + r.sy(y).toFixed(1); lev = false;
    }
    return d;
  }
  /* courbe coloriée par morceaux selon un critère (signe de f′ ou de f″) */
  function morceaux(r, f, a, b, crit, coul, ep = 3.2) {
    const n = 140; let out = "", d = "", cur = null, last = null;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x), k = crit(x), p = r.sx(x).toFixed(1) + " " + r.sy(y).toFixed(1);
      if (k !== cur && cur !== null) { out += `<path d="${d} L${p}" stroke="${coul[cur]}" stroke-width="${ep}" fill="none" stroke-linecap="round"/>`; d = "M" + last; }
      d += (d ? "L" : "M") + p; cur = k; last = p;
    }
    return out + (d.includes("L") ? `<path d="${d}" stroke="${coul[cur]}" stroke-width="${ep}" fill="none" stroke-linecap="round"/>` : "");
  }
  const txt = (x, y, s, o = {}) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${o.c || COUL.encre}" font-size="${o.t || 12}" font-weight="${o.g ? 800 : 600}" text-anchor="${o.a || "middle"}" paint-order="stroke" stroke="#fffdf6" stroke-width="3.5">${s}</text>`;
  const seg = (x1, y1, x2, y2, c, o = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" ${o}/>`;
  const pt = (x, y, c, r = 5) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`;
  function axes(r, c) {
    let s = `<rect x="${M.g}" y="${M.h}" width="${W - M.g - M.d}" height="${HT - M.h - M.b}" rx="8" fill="#fffdf6" stroke="#ead9bd"/>`;
    const pas = v => (v[1] - v[0]) > 9 ? 2 : 1;
    for (let x = Math.ceil(c.X[0]); x <= c.X[1]; x += pas(c.X)) s += seg(r.sx(x), M.h, r.sx(x), HT - M.b, "#f1e6d2");
    for (let y = Math.ceil(c.Y[0]); y <= c.Y[1]; y += pas(c.Y)) s += seg(M.g, r.sy(y), W - M.d, r.sy(y), "#f1e6d2");
    if (c.Y[0] < 0 && c.Y[1] > 0) s += seg(M.g, r.sy(0), W - M.d, r.sy(0), COUL.doux, 'stroke-width="1.6"');
    if (c.X[0] < 0 && c.X[1] > 0) s += seg(r.sx(0), M.h, r.sx(0), HT - M.b, COUL.doux, 'stroke-width="1.6"');
    s += txt(W - M.d - 4, (c.Y[0] < 0 && c.Y[1] > 0 ? r.sy(0) : HT - M.b) - 5, "x", { a: "end", c: "#8a6f4e" });
    s += txt(M.g - 6, HT - 8, num(c.X[0]), { t: 10, c: "#8a6f4e" }) + txt(W - M.d, HT - 8, num(c.X[1]), { t: 10, c: "#8a6f4e", a: "end" });
    return s;
  }
  const lisse = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

  /* une image de l'animation à l'instant t (0 → 1) */
  function image(type, c, t, id) {
    const r = repere(c), f = c.f; let s = axes(r, c) + `<g clip-path="url(#${id}-clip)">`;
    const P = (x, y) => [r.sx(x), r.sy(y)];
    if (type === "variations") {
      const xt = c.X[0] + (c.X[1] - c.X[0]) * lisse(t), d = der(f, xt);
      s += `<path d="${chemin(r, f, c.X[0], c.X[1])}" stroke="#e7dcc7" stroke-width="3" fill="none"/>`;
      s += morceaux(r, f, c.X[0], Math.max(c.X[0] + 1e-3, xt), x => der(f, x) >= 0 ? 1 : 0, { 1: COUL.vert, 0: COUL.rouge });
      const h = 0.9, [x1, y1] = P(xt - h, f(xt) - d * h), [x2, y2] = P(xt + h, f(xt) + d * h), col = Math.abs(d) < 0.08 ? COUL.or : d > 0 ? COUL.vert : COUL.rouge;
      s += seg(x1, y1, x2, y2, col, 'stroke-width="2" stroke-dasharray="5 4"');
      if (c.ext && xt >= c.ext[0]) { const [ex, ey] = P(c.ext[0], f(c.ext[0])); s += pt(ex, ey, COUL.or, 4) + txt(ex, ey + (c.ext[1] === "max" ? -10 : 18), c.ext[1] === "max" ? "maximum" : "minimum", { c: "#8a5a00", g: 1 }); }
      const [px, py] = P(xt, f(xt));
      s += pt(px, py, col) + txt(px, py + (d >= 0 ? 22 : -12), Math.abs(d) < 0.08 ? "f′(x) = 0" : d > 0 ? "f′(x) > 0 ↗" : "f′(x) < 0 ↘", { c: col, g: 1 });
    } else if (type === "asymptotes") {
      const [a, b] = c.dom, xt = a + (b - a) * lisse(t);
      if (c.asy) {
        const op = Math.min(1, t * 2.5).toFixed(2), da = 'stroke-width="2" stroke-dasharray="7 5" opacity="' + op + '"';
        if (c.asy[0] === "h") s += seg(M.g, r.sy(c.asy[1]), W - M.d, r.sy(c.asy[1]), COUL.bleu, da) + `<g opacity="${op}">${txt(M.g + 26, r.sy(c.asy[1]) - 7, c.lab, { c: COUL.bleu, g: 1 })}</g>`;
        if (c.asy[0] === "v") s += seg(r.sx(c.asy[1]), M.h, r.sx(c.asy[1]), HT - M.b, COUL.bleu, da) + `<g opacity="${op}">${txt(r.sx(c.asy[1]) - 6, M.h + 14, c.lab, { c: COUL.bleu, g: 1, a: "end" })}</g>`;
        if (c.asy[0] === "o") { const g = x => c.asy[1] * x + c.asy[2]; s += `<path d="${chemin(r, g, c.X[0], c.X[1], 2)}" stroke="${COUL.bleu}" ${da} fill="none"/><g opacity="${op}">${txt(r.sx(1.6), r.sy(g(1.6)) + 18, c.lab, { c: COUL.bleu, g: 1 })}</g>`; }
      }
      s += `<path d="${chemin(r, f, a, xt)}" stroke="${COUL.vert}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
      const [px, py] = P(xt, f(xt));
      if (c.asy && t > 0.05) {
        let q = null;
        if (c.asy[0] === "h") q = P(xt, c.asy[1]); if (c.asy[0] === "o") q = P(xt, c.asy[1] * xt + c.asy[2]); if (c.asy[0] === "v") q = P(c.asy[1], f(xt));
        if (q) s += seg(px, py, q[0], q[1], COUL.rouge, 'stroke-width="2.4"') + txt((px + q[0]) / 2 + (c.asy[0] === "v" ? 0 : -8), (py + q[1]) / 2 + (c.asy[0] === "v" ? -6 : 4), "écart → 0", { c: COUL.rouge, a: c.asy[0] === "v" ? "middle" : "end", t: 11, g: 1 });
      }
      s += pt(px, py, COUL.vert);
      if (!c.asy) s += txt(px - 8, Math.max(py, M.h + 14) + 4, "→ +∞", { c: COUL.rouge, a: "end", g: 1 });
    } else if (type === "tvi") {
      const a = c.X[0], b = c.X[1], xt = a + (b - a) * lisse(t), yk = r.sy(c.k);
      s += seg(M.g, yk, W - M.d, yk, COUL.bleu, 'stroke-width="2" stroke-dasharray="7 5"') + txt(W - M.d - 4, yk - 6, "y = k", { c: COUL.bleu, a: "end", g: 1 });
      s += `<path d="${chemin(r, f, a, xt)}" stroke="${COUL.vert}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
      let n = 0; const pas = (b - a) / 400;
      for (let x = a; x < xt - pas; x += pas) if ((f(x) - c.k) * (f(x + pas) - c.k) <= 0) {
        n++; const al = x + pas / 2; s += seg(r.sx(al), yk, r.sx(al), r.sy(c.Y[0]), COUL.or, 'stroke-width="1.6" stroke-dasharray="3 3"') + pt(r.sx(al), yk, COUL.or, 5) + txt(r.sx(al), HT - M.b - 5, "α" + (n > 1 || c.nom === "pas monotone" ? "<tspan font-size='9' dy='3'>" + n + "</tspan>" : ""), { c: "#8a5a00", g: 1, t: 14 });
      }
      const borne = y => Math.max(M.h + 34, Math.min(HT - M.b - 6, y));
      const [pa, qa] = P(a, f(a)); s += pt(pa, qa, COUL.encre, 3.5) + txt(pa + 8, borne(qa + 4), "f(a)", { a: "start", t: 11, g: 1 });
      if (t >= 1) { const [pb, qb] = P(b, f(b)); s += pt(pb, qb, COUL.encre, 3.5) + txt(pb - 8, borne(qb + 4), "f(b)", { a: "end", t: 11, g: 1 }); }
      const [px, py] = P(xt, f(xt)); s += pt(px, py, COUL.vert);
      s += txt(M.g + 8, M.h + 16, `solution${n > 1 ? "s" : ""} : ${n}`, { a: "start", g: 1, c: n === 1 ? COUL.vert : COUL.rouge });
    } else if (type === "convexite") {
      const xt = c.X[0] + 0.25 + (c.X[1] - c.X[0] - 0.5) * lisse(t), d = der(f, xt), k2 = der2(f, xt);
      s += morceaux(r, f, c.X[0], c.X[1], x => der2(f, x) > 1e-3 ? 1 : der2(f, x) < -1e-3 ? 0 : 2, { 1: COUL.vert, 0: COUL.rouge, 2: COUL.vert });
      const h = 2.2, [x1, y1] = P(xt - h, f(xt) - d * h), [x2, y2] = P(xt + h, f(xt) + d * h);
      s += seg(x1, y1, x2, y2, COUL.bleu, 'stroke-width="2.2"');
      if (c.infl !== undefined) { const [ix, iy] = P(c.infl, f(c.infl)); s += pt(ix, iy, COUL.or, 4.5) + txt(ix + 8, iy + 18, "inflexion", { a: "start", c: "#8a5a00", g: 1 }); }
      const [px, py] = P(xt, f(xt)); s += pt(px, py, COUL.bleu);
      s += txt(M.g + 8, M.h + 16, Math.abs(k2) < 1e-2 ? "f″(x) = 0" : k2 > 0 ? "f″(x) > 0 : convexe ∪" : "f″(x) < 0 : concave ∩", { a: "start", g: 1, c: Math.abs(k2) < 1e-2 ? COUL.or : k2 > 0 ? COUL.vert : COUL.rouge });
    } else if (type === "tangente") {
      const a = c.a, fa = f(a), fp = der(f, a), T = x => fp * (x - a) + fa, apparait = lisse(t / 0.25);
      const L = (c.X[1] - c.X[0]) / 2 * apparait;
      s += `<path d="${chemin(r, f, c.X[0], c.X[1])}" stroke="${COUL.vert}" stroke-width="3.2" fill="none"/>`;
      if (L > 0) { const [x1, y1] = P(a - L, T(a - L)), [x2, y2] = P(a + L, T(a + L)); s += seg(x1, y1, x2, y2, COUL.bleu, 'stroke-width="2.2"'); }
      const [ax, ay] = P(a, fa); s += pt(ax, ay, COUL.bleu, 4.5) + txt(ax, Math.min(HT - M.b - 4, r.sy(c.Y[0]) - 4), "a", { c: COUL.bleu, g: 1 }) + seg(ax, ay, ax, HT - M.b, COUL.bleu, 'stroke-dasharray="2 3"');
      if (t > 0.25) {
        const xt = c.X[0] + 0.15 + (c.X[1] - c.X[0] - 0.3) * lisse((t - 0.25) / 0.75), e = f(xt) - T(xt);
        const [px, py] = P(xt, f(xt)), [, qy] = P(xt, T(xt)), col = Math.abs(e) < 0.02 ? COUL.or : e > 0 ? COUL.vert : COUL.rouge;
        s += seg(px, py, px, qy, col, 'stroke-width="3"') + pt(px, py, col);
        s += txt(M.g + 8, M.h + 16, Math.abs(e) < 0.02 ? "f(x) − T(x) = 0" : e > 0 ? "f(x) − T(x) > 0 : au-dessus" : "f(x) − T(x) < 0 : en dessous", { a: "start", g: 1, c: col });
      }
    }
    return s + "</g>";
  }

  /* ---------- lecteur ---------- */
  const actifs = new Set(); let boucle = 0;
  const DUREE = 5200, PAUSE = 1800;
  function tic(now) {
    let encore = false;
    actifs.forEach(L => {
      if (!L.box.isConnected) { actifs.delete(L); return; }
      if (L.pause || !L.det.open) return;
      encore = true; L.ecoule = now - L.t0;
      if (L.ecoule > DUREE + PAUSE) {
        if (L.uneFois) { L.pause = true; L.maj(); L.dessine(1); return; }
        L.t0 = now; L.ecoule = 0;
      }
      L.dessine(Math.min(1, L.ecoule / DUREE));
    });
    boucle = encore ? requestAnimationFrame(tic) : 0;
  }
  const lance = () => { if (!boucle) boucle = requestAnimationFrame(tic); };

  function lecteur(li, type, H, n) {
    const T = TYPES[type], id = `fa${n}`;
    const det = document.createElement("details"); det.className = "fa";
    det.innerHTML = `<summary><span aria-hidden="true">🎬</span> Voir les cas en animation <small>${T.cas.length} cas</small></summary>
      <div class="fa-box"><p class="fa-titre">${H.esc(T.titre)}</p>
        <div class="fa-cas" role="group" aria-label="Cas possibles">${T.cas.map((c, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${H.esc(c.nom)}</button>`).join("")}</div>
        <figure class="fa-fig"><svg viewBox="0 0 ${W} ${HT}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t"></title><desc id="${id}-d"></desc>
          <defs><clipPath id="${id}-clip"><rect x="${M.g}" y="${M.h}" width="${W - M.g - M.d}" height="${HT - M.h - M.b}" rx="8"/></clipPath></defs><g class="fa-g"></g></svg>
          <figcaption class="fa-txt" aria-live="polite"></figcaption></figure>
        <div class="fa-tab"></div>
        <div class="fa-ctl"><button type="button" class="fa-pp"></button><button type="button" class="fa-re">↻ Rejouer</button><span class="fa-leg" aria-hidden="true"></span></div>
      </div>`;
    li.appendChild(det);
    const g = det.querySelector(".fa-g"), pp = det.querySelector(".fa-pp");
    const L = { box: det.querySelector(".fa-box"), det, i: 0, t0: performance.now(), ecoule: 0, pause: calme(), uneFois: calme() };
    L.dessine = t => { g.innerHTML = image(type, T.cas[L.i], t, id); L.t = t; };
    L.maj = () => { pp.textContent = L.pause ? "▶ Lecture" : "❚❚ Pause"; pp.setAttribute("aria-label", L.pause ? "Lancer l'animation" : "Mettre l'animation en pause"); };
    const choisir = i => {
      L.i = i; const c = T.cas[i];
      det.querySelectorAll(".fa-cas button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
      det.querySelector(`#${id}-t`).textContent = `${T.titre} : cas « ${c.nom} »`;
      det.querySelector(`#${id}-d`).textContent = c.alt;
      det.querySelector(".fa-txt").innerHTML = H.md(c.txt, true);
      det.querySelector(".fa-tab").innerHTML = c.tab ? `<table><caption class="sr">Tableau de variations du cas « ${H.esc(c.nom)} »</caption><tr><th scope="row">x</th>${c.tab.map(x => `<td>${x[0]}</td>`).join("")}</tr><tr><th scope="row">signe de f′(x)</th>${c.tab.map(x => `<td class="${x[1] === "+" ? "p" : "m"}">${x[1]}</td>`).join("")}</tr><tr><th scope="row">variations de f</th>${c.tab.map(x => `<td class="fl">${x[2]}</td>`).join("")}</tr></table>` : "";
      det.querySelector(".fa-leg").innerHTML = { variations: "<i style='--l:#2a7d34'></i>monte <i style='--l:#c2410c'></i>descend", convexite: "<i style='--l:#2a7d34'></i>convexe <i style='--l:#c2410c'></i>concave <i style='--l:#1f63d6'></i>tangente", asymptotes: "<i style='--l:#1f63d6'></i>asymptote", tvi: "<i style='--l:#1f63d6'></i>y = k <i style='--l:#9a6800'></i>solution", tangente: "<i style='--l:#1f63d6'></i>tangente <i style='--l:#2a7d34'></i>au-dessus <i style='--l:#c2410c'></i>en dessous" }[type];
      L.t0 = performance.now(); L.ecoule = 0;
      L.dessine(L.pause ? 1 : 0); lance();
    };
    det.querySelectorAll(".fa-cas button").forEach(b => b.onclick = () => choisir(+b.dataset.i));
    pp.onclick = () => { L.pause = !L.pause; if (!L.pause && L.t >= 1) L.ecoule = 0; L.t0 = performance.now() - L.ecoule; L.maj(); lance(); };
    det.querySelector(".fa-re").onclick = () => { L.pause = false; L.t0 = performance.now(); L.ecoule = 0; L.maj(); lance(); };
    det.addEventListener("toggle", () => { if (det.open) { L.t0 = performance.now() - L.ecoule; lance(); } });
    L.maj(); choisir(0); actifs.add(L);
  }

  /* appelée par bac.js après l'affichage de la fiche */
  return function (zone, H) {
    let n = 0;
    zone.querySelectorAll("li").forEach(li => {
      const t = norm(li.textContent), type = (DETECT.find(([, re]) => re.test(t)) || [])[0];
      if (type) lecteur(li, type, H, ++n);
    });
    if (n) { const p = document.createElement("p"); p.className = "fa-aide"; p.innerHTML = `<span aria-hidden="true">🎬</span> Sous chaque type de question, ouvre <b>« Voir les cas en animation »</b> pour voir tous les cas possibles.`; zone.querySelector(".cours")?.prepend(p); }
  };
})();
