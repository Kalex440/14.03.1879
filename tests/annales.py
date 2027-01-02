"""Sujets de bac (annales APMEP) : format du fichier, puis affichage de chaque année sur ordinateur et téléphone.
  python3 -m http.server 8000 &   python3 tests/annales.py [dossier_captures]"""
import sys, re
from playwright.sync_api import sync_playwright
CAP = sys.argv[1] if len(sys.argv) > 1 else None; n = 0
def ok(c, t):
    global n; assert c, t; n += 1
L = [[x.strip() for x in l.split("|")] for l in open("contenu/maths/annales.txt") if l.strip() and not l.startswith("#")]
for x in L:
    ok(len(x) in (5, 6), x); ok(x[2].endswith(x[0]), f"date et année {x}"); ok(re.fullmatch(r"[\w-]+\.pdf(#page=\d+)?", x[3]), x[3]); ok(x[4] == "-" or re.fullmatch(r"[\w-]+\.pdf", x[4]), x[4])
pdfs = [f for x in L for f in x[3:5] if f != "-"]; ok(len(pdfs) == len(set(pdfs)), "un PDF est utilisé deux fois")
an = lambda a: [x for x in L if x[0] == a]
ok(len(an("2026")) == 18 and len(an("2025")) == 19, "18 sujets 2026, 19 sujets 2025")
import os
GR = [g.strip() for x in L if len(x) == 6 for g in x[5].split(",")]
for g in GR:
    t = open(f"contenu/maths/grilles/{g}.md").read(); bar = re.search(r"\((\d+) points\)", t)
    if bar: ok(abs(sum(float(v.replace(",", ".")) for v in re.findall(r"^### .*\(([\d,]+) pts?\)", t, re.M)) - int(bar[1])) < 1e-9, "barème " + g)
with sync_playwright() as pw:
    nav = pw.chromium.launch(channel="chrome")
    for tel in (False, True):
        c = nav.new_context(viewport={"width": 390, "height": 844} if tel else {"width": 1280, "height": 900}, service_workers="block"); p = c.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
        c.add_init_script("localStorage.setItem('rs:auth',JSON.stringify({ok:true,t:Date.now(),rem:true}));localStorage.setItem('rs:pseudo','\"Test\"');localStorage.setItem('rs:kame',JSON.stringify(new Date().toDateString()));try{sessionStorage.setItem('rs:kame','0')}catch(e){}")
        U = "http://localhost:8000/"; p.goto(U + "#mentions"); p.wait_for_selector("#nav a", state="attached"); p.evaluate("localStorage.setItem('rs:avatar',JSON.stringify(Avatar.defaut()))")
        p.goto(U + "?a#maths/limites-fonctions/bac/sujets"); p.wait_for_selector("#bxListe .sj", timeout=20000); p.wait_for_timeout(800)
        if p.locator(".kame-x").count(): p.locator(".kame-x").click(); p.wait_for_timeout(400)  # bonjour de Ti Kamé, une fois par jour
        ok(p.locator(".chips button[aria-pressed=true]").inner_text() == "2026", "2026 ouverte par défaut")
        for a in ("2026", "2025"):
            p.locator(f".chips button[data-a='{a}']").click(); att = an(a)
            ok(p.locator("#bxListe .sj").count() == len(att), a)
            h = p.evaluate("[...document.querySelectorAll('#bxListe .sj a[target=_blank]')].map(x=>x.getAttribute('href'))")
            ok(h == ["https://www.apmep.fr/IMG/pdf/" + f for x in att for f in x[3:5] if f != "-"], "liens " + a)
            ok(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), "largeur")
            if CAP:
                p.locator("#bxListe").scroll_into_view_if_needed(); p.screenshot(path=f"{CAP}/{a}-{'tel' if tel else 'ordi'}.png")
                p.evaluate("(r=>r.scrollTop=r.scrollHeight)(document.querySelector('.sj-roll'))"); p.wait_for_timeout(200); p.screenshot(path=f"{CAP}/{a}-fin-{'tel' if tel else 'ordi'}.png")
        p.locator(".chips button[data-a='2024']").click(); ok("apmep.fr/Annee-2024" in p.inner_html("#bxListe"), "année non remplie")
        for mode, bloc in (("methode", ".mt"), ("copie", "#cpGrille fieldset")):
            for g in GR:
                p.evaluate("g=>localStorage.setItem('rs:bac:grille',JSON.stringify(g))", g); p.goto(U + f"?{mode}{GR.index(g)}#maths/limites-fonctions/bac/{mode}"); p.wait_for_selector(bloc, timeout=20000); p.wait_for_timeout(400)
                ok(p.input_value("#mtG,#cpG") == g, g); ok(p.locator(".katex-error").count() == 0, "formules " + g); ok(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), f"largeur {g} {mode} {tel}")
                ok("$" not in p.inner_text("main"), "formule non convertie " + g)
                p.evaluate("document.querySelectorAll('.mt-sol').forEach(d=>d.open=true)")
                if CAP and "2026" in g: p.add_style_tag(content='#bxZone,main *{max-height:none!important;-webkit-mask:none!important;mask:none!important}'); p.locator("main .card").last.screenshot(path=f"{CAP}/{g}-{mode}-{'tel' if tel else 'ordi'}.png")
                if mode == "copie":  # tout coché = note maximale
                    p.evaluate("document.querySelectorAll('#cpGrille input').forEach(c=>c.checked||c.click())"); p.locator("#cpOk").click(); p.wait_for_timeout(200); CAP and print(g, p.inner_text("#cpRes")[:90].replace("\n", " "))
        ok(not err, err)
print(n, "contrôles réussis")
