"""Exercices : chaque chapitre s'affiche sans formule cassée ; réussites gardées quand un exercice change (ligne « Id : »).
  python3 -m http.server 8000 &   python3 tests/exercices.py [dossier_captures]"""
import sys, glob, os, json
from playwright.sync_api import sync_playwright
CAP = sys.argv[1] if len(sys.argv) > 1 else None; U = "http://localhost:8000/"; n = 0
def ok(c, t):
    global n; assert c, t; n += 1
with sync_playwright() as pw:
    nav = pw.chromium.launch(channel="chrome")
    def page(tel=False, avant=""):
        c = nav.new_context(viewport={"width": 390, "height": 844} if tel else {"width": 1280, "height": 850}, service_workers="block"); p = c.new_page(); p.err = []; p.on("pageerror", lambda e: p.err.append(str(e)))
        p.on("response", lambda r: p.err.append(r.url) if r.status >= 400 and "localhost" in r.url else None)
        c.add_init_script("if(!localStorage.getItem('rs:auth')){localStorage.setItem('rs:auth',JSON.stringify({ok:true,t:Date.now(),rem:true}));localStorage.setItem('rs:pseudo','\"Test\"');localStorage.setItem('rs:kame',JSON.stringify(new Date().toDateString()));" + avant + "}try{sessionStorage.setItem('rs:kame','0')}catch(e){}")
        p.goto(U + "#mentions"); p.wait_for_selector("#nav a", state="attached"); p.evaluate("localStorage.setItem('rs:avatar',JSON.stringify(Avatar.defaut()))"); return p
    def ouvrir(p, h):
        p.goto(U + f"?t={n}#" + h); p.wait_for_selector("section.exo", state="attached", timeout=20000); p.wait_for_timeout(700)
    anciens = "localStorage.setItem('rs:piments',JSON.stringify({'maths/derivation/0':1,'maths/derivation/3':2,'maths/derivation/8':4}));"
    for tel in (False, True):
        p = page(tel, anciens); ouvrir(p, "maths/derivation/exercices"); s = "tel" if tel else "ordi"
        ok(p.locator("section.exo").count() == 14, "14 exercices"); ok(p.locator(".katex-error").count() == 0, "formules"); ok("Id :" not in p.inner_text("main") and "Piments :" not in p.inner_text("main"), "réglages cachés")
        etat = p.evaluate("[...document.querySelectorAll('section.exo')].map(s=>!!s.querySelector('.pl-ok'))"); ok(etat == [False] * 12 + [True, False], f"réussites {etat}")
        ok(p.evaluate("[...document.querySelectorAll('section.exo img')].filter(i=>/images/.test(i.src)).every(i=>i.complete&&i.naturalWidth>0)"), "images"); ok(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), "largeur " + s)
        p.evaluate("document.querySelectorAll('section.exo details').forEach(d=>d.open=true)")
        if CAP:
            p.evaluate("[...document.body.querySelectorAll('*')].filter(e=>getComputedStyle(e).position==='fixed').forEach(e=>e.style.display='none')"); p.screenshot(path=f"{CAP}/page-{s}.png", full_page=True)
        p.locator("section.exo").nth(0).locator(".pl-ok-btn").evaluate("b=>b.click()"); ok(json.loads(p.evaluate("localStorage.getItem('rs:piments')")).get("maths/derivation/drone") == 2, "réussite notée"); ok(not p.err, p.err)
    # version PDF : une grille par question, images présentes
    p = page(); ouvrir(p, "maths/derivation/exercices")
    for k, q in ((2, 3), (3, 4), (6, 4)):
        with p.context.expect_page() as w: p.locator("section.exo").nth(k).locator("button,a").filter(has_text="PDF").evaluate("b=>b.click()")
        f = w.value; f.wait_for_selector(".enonce"); f.wait_for_timeout(700); ok(f.locator(".grille").count() == q, f"grilles exercice {k+1}"); ok(f.evaluate("[...document.querySelectorAll('.enonce img')].every(i=>i.naturalWidth>0)"), "image du PDF"); CAP and f.screenshot(path=f"{CAP}/pdf{k+1}.png", full_page=True); f.close()
    for o in ('cours', 'fiche'): p.goto(U + f'?o={o}#maths/derivation/' + o); p.wait_for_selector('#panneau .katex'); ok(p.locator('.katex-error').count() == 0, o)
    for m in ("maths", "physique-chimie", "svt"):
        for ch in [l.strip() for l in open(f"contenu/{m}/chapitres.txt") if l.strip() and not l.startswith(("=", "#"))]:
            if not os.path.exists(f"contenu/{m}/{ch}.md") or "\n## Exercices" not in open(f"contenu/{m}/{ch}.md").read(): continue
            ouvrir(p, f"{m}/{ch}/exercices"); ok(p.locator(".katex-error").count() == 0, "formules " + ch)
    print(n, "contrôles réussis", p.err)
