/* ===== Version PDF d'un exercice, avec une grille Seyès (grand carreau) sous chaque question =====
   Ouvre une page prête à imprimer : en-tête (nom, classe, date), énoncé, et une grille après
   chaque question (chaque ligne d'une liste numérotée ; sinon une grande grille sous l'énoncé).
   L'élève choisit « Enregistrer au format PDF » (ou imprime directement). Pas de correction dedans. */
window.PdfExo = (() => {
  const LARG = 182; // largeur utile d'une feuille A4 avec 14 mm de marge de chaque côté (en mm)

  /* Grille Seyès dessinée en traits (s'imprime partout, même sans « graphismes d'arrière-plan ») */
  function seyes(h) {
    h = Math.round(h / 8) * 8;
    let l = "";
    for (let y = 0; y <= h + 0.01; y += 2) {
      const fort = y % 8 === 0;
      l += `<line x1="0" y1="${y}" x2="${LARG}" y2="${y}" stroke="${fort ? "#7f97cf" : "#b8c7ea"}" stroke-width="${fort ? 0.28 : 0.14}"/>`;
    }
    for (let x = 0; x <= LARG + 0.01; x += 8) l += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#a98fd0" stroke-width="0.2"/>`;
    l += `<line x1="24" y1="0" x2="24" y2="${h}" stroke="#e0526a" stroke-width="0.35"/>`;
    return `<svg class="seyes" viewBox="0 0 ${LARG} ${h}" width="${LARG}mm" height="${h}mm" aria-hidden="true">${l}</svg>`;
  }

  /* Ajoute les grilles dans l'énoncé déjà mis en forme */
  function ajouterGrilles(div) {
    const listes = [...div.children].filter(e => e.tagName === "OL" || e.tagName === "UL");
    const items = listes.flatMap(l => [...l.children].filter(e => e.tagName === "LI"));
    if (items.length) {
      const h = items.length >= 5 ? 32 : items.length >= 3 ? 48 : 64;
      items.forEach(li => li.insertAdjacentHTML("beforeend", `<div class="grille">${seyes(h)}</div>`));
      return;
    }
    /* questions écrites en paragraphes « a) … », « 1) … », « Question 2 : … » */
    const qs = [...div.children].filter(e => e.tagName === "P" && /^\s*(\d+\s*[.)]|[a-h]\s*\)|question\s*\d)/i.test(e.textContent));
    if (qs.length) { const h = qs.length >= 3 ? 48 : 64; qs.forEach(p => p.insertAdjacentHTML("afterend", `<div class="grille">${seyes(h)}</div>`)); return; }
    div.insertAdjacentHTML("beforeend", `<div class="grille">${seyes(112)}</div>`);
  }

  function page({ site, matiere, chapitre, num, total, niveau, titre, enonceHtml, base }) {
    const div = document.createElement("div"); div.innerHTML = enonceHtml; ajouterGrilles(div);
    const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><base href="${esc(base)}">
<title>${esc(chapitre)} – Exercice ${num} – ${esc(titre)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="outils/katex/katex.min.css">
<style>
@font-face{font-family:"Fredoka";font-weight:600;src:url(polices/fredoka-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:"Nunito";font-weight:400;src:url(polices/nunito-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Nunito";font-weight:700;src:url(polices/nunito-latin-700-normal.woff2) format("woff2")}
@page{size:A4;margin:14mm 14mm 16mm}
*{box-sizing:border-box}
html{background:#e9edf5}
body{margin:0 auto;max-width:210mm;background:#fff;color:#1b2840;font:11.5pt/1.45 "Nunito",Arial,sans-serif;padding:14mm}
.barre{position:sticky;top:0;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#12306b;color:#fff;padding:10px 14px;margin:-14mm -14mm 10mm;font-size:14px}
.barre button{font:700 15px "Nunito",sans-serif;border:0;border-radius:99px;padding:9px 18px;background:#ffc634;color:#12162e;cursor:pointer}
.tete{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;border-bottom:2px solid #12306b;padding-bottom:5px}
.tete .site{font:600 10pt "Fredoka",sans-serif;color:#3f8a2e;letter-spacing:.04em;text-transform:uppercase}
.tete .chap{font:600 15pt "Fredoka",sans-serif;color:#12306b}
.tete .niv{font-size:9.5pt;color:#4f5f7a;text-align:right;white-space:nowrap}
.eleve{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin:8px 0 12px;font-size:10.5pt}
.eleve span{border-bottom:1px dotted #8090b0;padding-top:6px}
h1{font:600 14pt "Fredoka",sans-serif;color:#12306b;margin:4px 0 8px}
.enonce p{margin:0 0 6px}
.enonce ol,.enonce ul{padding-left:7mm;margin:4px 0}
.enonce li{margin:0 0 4mm}
.grille{margin:2mm 0 5mm;break-inside:avoid;page-break-inside:avoid}
.enonce li > .grille{margin-left:-7mm}
.seyes{display:block;max-width:100%;height:auto}
.enonce img{max-width:100%}
.katex-display{margin:4px 0}
.pied{margin-top:6mm;font-size:8.5pt;color:#8090b0;text-align:center}
@media screen and (max-width:700px){body{padding:16px}.barre{margin:-16px -16px 16px}}
@media print{html{background:#fff}body{padding:0;max-width:none}.barre{display:none}}
</style></head><body>
<div class="barre"><button type="button" onclick="print()">🖨️ Enregistrer en PDF / Imprimer</button><span>Dans la fenêtre d'impression, choisis « Enregistrer au format PDF ».</span></div>
<header class="tete"><div><div class="site">${esc(site)} · ${esc(matiere)}</div><div class="chap">${esc(chapitre)}</div></div><div class="niv">${esc(niveau)} · exercice ${num} / ${total}</div></header>
<div class="eleve"><span>Nom, prénom :</span><span>Classe :</span><span>Date :</span></div>
<h1>Exercice ${num} — ${esc(String(titre || "").replace(/^\s*exercice\s*\d+\s*[—–:.-]?\s*/i, ""))}</h1>
<div class="enonce">${div.innerHTML}</div>
<p class="pied">${esc(site)} — kalex440.github.io/14.03.1879</p>
<script>window.addEventListener("load",()=>{ if(!/[?&]apercu/.test(location.search)) setTimeout(()=>{try{print()}catch(e){}},500); });</script>
</body></html>`;
  }

  /* Ouvre la page dans un nouvel onglet (repli : impression via un cadre caché) */
  function ouvrir(infos) {
    const html = page({ base: location.href.split("#")[0].split("?")[0], ...infos });
    const w = window.open("", "_blank");
    if (w) { w.document.open(); w.document.write(html); w.document.close(); return; }
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
    document.body.appendChild(f); f.contentDocument.open(); f.contentDocument.write(html); f.contentDocument.close();
    setTimeout(() => f.remove(), 60000);
  }
  return { ouvrir, page, seyes };
})();
