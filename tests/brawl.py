"""Test de Brawl Maths : carte, combats, pouvoirs, victoire, défaite, boss de la semaine, invitations.
Prérequis : pip install playwright
Lancer depuis la racine du site :
  python3 -m http.server 8000 &   python3 tests/brawl.py [dossier_captures]
"""
import sys
from playwright.sync_api import sync_playwright
URL = "http://localhost:8000/"; CAP = sys.argv[1] if len(sys.argv) > 1 else None
errs = []; oks = 0
def ok(c, t):
    global oks; assert c, t; oks += 1; print("OK ", t)
with sync_playwright() as p:
    nav = p.chromium.launch()
    def eleve(mobile=False):
        c = nav.new_context(viewport={"width": 390, "height": 844} if mobile else {"width": 1280, "height": 900}, service_workers="block")
        c.add_init_script("""if(!localStorage.getItem('rs:auth')){localStorage.setItem('rs:auth',JSON.stringify({ok:true,t:Date.now(),rem:true}));localStorage.setItem('rs:pseudo',JSON.stringify('Test'))}
        try{sessionStorage.setItem('rs:kame','0')}catch(e){}""")
        g = c.new_page(); g.on("pageerror", lambda e: errs.append(str(e)))
        g.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        g.goto(URL + "#mentions"); g.wait_for_selector("#nav a", state="attached")
        g.evaluate("localStorage.setItem('rs:avatar',JSON.stringify(Avatar.defaut()));localStorage.setItem('rs:kame',JSON.stringify(new Date().toDateString()))")
        return g
    def cap(g, n):
        if CAP: g.screenshot(path=f"{CAP}/{n}.png", full_page=True)
    def aller(g, h):
        g.evaluate("h=>location.hash=h", h); g.wait_for_timeout(500)
        x = g.locator(".kame-x");  x.count() and x.first.is_visible() and x.first.click()
    def bonne(g):  # clique la bonne réponse (lue dans l'état du module via les données de question)
        txt = g.evaluate("""()=>{const q=document.querySelector('#bwQ').innerText;const B=Brawl.BOSS;
          for(const b of B)for(const x of b.qs){const t=x.q||x.avant;if(q.includes(t))return x.r[0]}return null}""")
        g.locator("#bwR").get_by_role("button", name=txt, exact=True).click()
    def fausse(g):
        txt = g.evaluate("""()=>{const q=document.querySelector('#bwQ').innerText;for(const b of Brawl.BOSS)for(const x of b.qs){const t=x.q||x.avant;if(q.includes(t))return x.r[1]}}""")
        g.locator("#bwR").get_by_role("button", name=txt, exact=True).click()
    def attendre_reps(g):
        g.wait_for_function("()=>{const r=document.querySelector('#bwR');return r&&!r.classList.contains('flou')&&document.querySelectorAll('.bw-rep:not(:disabled)').length>=3}", timeout=8000)

    g = eleve()
    # Page Maths : invitation
    aller(g, "maths"); g.wait_for_selector(".bw-invit")
    ok("Thom'astrophe" in g.inner_text(".bw-invit"), "invitation Brawl sur la page Maths, prochain combat : Thom'astrophe")
    # Carte
    aller(g, "brawl"); g.wait_for_selector(".bw-chemin")
    ok(g.locator(".bw-donjon").count() == 6, "6 donjons sur la carte")
    ok(g.locator(".bw-donjon.ferme").count() == 5, "5 donjons verrouillés au départ")
    ok(g.locator(".bw-carte.vide").count() == 6, "collection vide")
    cap(g, "1-carte")
    aller(g, "brawl/senn"); g.wait_for_selector(".bw-chemin")
    ok(g.locator(".bw-combat").count() == 0, "un donjon verrouillé renvoie à la carte")
    # Combat Thom : victoire sans faute = 3 étoiles
    g.click(".bw-donjon.encours .bw-btn"); g.wait_for_selector(".bw-combat")
    for i in range(5):
        attendre_reps(g); bonne(g); g.wait_for_timeout(200)
        if g.locator(".bw-fin").count(): break
        g.wait_for_timeout(1100)
    g.wait_for_selector(".bw-fin")
    ok("Victoire" in g.inner_text("#bwQ"), "victoire contre Thom'astrophe en 5 bonnes réponses")
    ok(g.evaluate("JSON.parse(localStorage.getItem('rs:brawl')).thom") == 3, "3 étoiles enregistrées")
    cap(g, "2-victoire")
    # Zaki : erreur = vie perdue, les réponses bougent
    g.click("text=Affronter Zaki'atrice"); g.wait_for_selector(".bw-combat")
    attendre_reps(g); fausse(g); g.wait_for_timeout(300)
    ok(g.inner_text("#bwVies").count("♥") == 2, "une erreur fait perdre une vie")
    ok("La bonne réponse était" in g.inner_text("#bwK"), "Ti Kamé donne la bonne réponse")
    g.wait_for_timeout(2300); attendre_reps(g)
    avant = g.inner_text("#bwR"); g.wait_for_timeout(4300)
    ok("mélangé" in g.inner_text("#bwK"), "pouvoir de Zaki'atrice : les réponses changent de place")
    # défaite
    for i in range(2):
        attendre_reps(g); fausse(g); g.wait_for_timeout(2400)
    g.wait_for_selector("#bwRetente")
    ok("t'a eu" in g.inner_text("#bwQ"), "défaite après 3 erreurs, bouton Retenter")
    cap(g, "3-defaite")
    g.click("#bwRetente"); attendre_reps(g)
    ok(g.inner_text("#bwVies") == "♥♥♥", "Retenter remet 3 vies")
    # Sénnigma : donnée cachée (ouvrir en mode prof)
    g.evaluate("localStorage.setItem('rs:prof','true')")
    aller(g, "brawl/senn"); g.wait_for_selector("#bwReveler"); attendre_reps(g)
    ok(g.locator("#bwCache").count() == 1, "Sénnigma cache une donnée")
    g.wait_for_timeout(600); x = g.locator(".kame-x"); x.count() and x.first.is_visible() and x.first.click()
    g.click("#bwReveler")
    ok(g.locator(".bw-vu").count() == 1, "la donnée se révèle")
    cap(g, "4-sennigma")
    # Mayagix : réponses floues au début
    aller(g, "brawl/maya"); g.wait_for_selector(".bw-reps")
    ok(g.evaluate("document.querySelector('#bwR').classList.contains('flou')"), "pouvoir de Mayagix : réponses floues")
    attendre_reps(g); ok(True, "les réponses redeviennent nettes")
    # Maelström : chrono
    aller(g, "brawl/mael"); g.wait_for_selector("#bwT:not([hidden])")
    ok("15 s" in g.inner_text("#bwT"), "pouvoir de Maelström : chrono de 15 s")
    g.wait_for_timeout(16200)
    ok(g.inner_text("#bwVies").count("♥") == 2 and "Trop lent" in g.inner_text("#bwK"), "trop lent = une vie perdue")
    g.evaluate("localStorage.removeItem('rs:prof')")
    # Boss de la semaine
    aller(g, "brawl/semaine"); g.wait_for_selector(".bw-combat")
    ok("BOSS DE LA SEMAINE" in g.inner_text(".bw-titre"), "boss de la semaine ouvert")
    # Classe : carte du boss de la semaine
    aller(g, "classe"); g.wait_for_selector(".bw-invit")
    ok("Boss de la semaine" in g.inner_text(".bw-invit") and "1/6" in g.inner_text(".bw-invit"), "carte Boss de la semaine dans la rubrique Classe, collection 1/6")
    aller(g, "brawl"); g.wait_for_selector(".bw-chemin")
    ok(g.locator(".bw-carte:not(.vide)").count() == 1 and g.locator(".bw-donjon.ferme").count() == 4, "carte gagnée et donjon 2 ouvert")
    # Mobile
    m = eleve(mobile=True)
    aller(m, "brawl"); m.wait_for_selector(".bw-chemin")
    ok(m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"), "carte sans défilement horizontal sur téléphone")
    cap(m, "5-mobile-carte")
    aller(m, "brawl/thom"); m.wait_for_selector(".bw-reps")
    ok(m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"), "combat sans défilement horizontal sur téléphone")
    cap(m, "6-mobile-combat")
    nav.close()
errs = [e for e in errs if "favicon" not in e and "Failed to load resource" not in e]
print(f"\n{oks} vérifications OK" + (f", erreurs : {errs}" if errs else ", aucune erreur"))
sys.exit(1 if errs else 0)
