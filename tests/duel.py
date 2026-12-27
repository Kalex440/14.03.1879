"""Test du duel de spé : deux navigateurs jouent de vraies parties.
Prérequis : pip install playwright ; npm i peer
Serveur de mise en relation local : node -e "require('peer').PeerServer({port:9000,host:'0.0.0.0',path:'/p'})"
Lancer depuis la racine du site :
  python3 -m http.server 8000 &   python3 tests/duel.py [dossier_captures]
"""
import re, sys, time
from playwright.sync_api import sync_playwright, expect
URL = "http://localhost:8000/?peer=local"; CAP = sys.argv[1] if len(sys.argv) > 1 else None
errs = []; oks = 0
def ok(c, t):
    global oks; assert c, t; oks += 1; print("OK ", t)
with sync_playwright() as p:
    nav = p.chromium.launch(channel="chrome", args=["--disable-features=WebRtcHideLocalIpsWithMdns"])
    def eleve(nom, mobile=False):
        c = nav.new_context(viewport={"width": 390, "height": 844} if mobile else {"width": 1280, "height": 850}, service_workers="block")
        c.add_init_script("""if(!localStorage.getItem('rs:auth')){localStorage.setItem('rs:auth',JSON.stringify({ok:true,t:Date.now(),rem:true}));localStorage.setItem('rs:pseudo',JSON.stringify(%r))}
        try{sessionStorage.setItem('rs:kame','0')}catch(e){}""" % nom)
        c.add_init_script("const envoi=RTCDataChannel.prototype.send;RTCDataChannel.prototype.send=function(x){if(!window.coupe)return envoi.call(this,x)}")  # window.coupe = panne de réseau
        g = c.new_page(); g.on("pageerror", lambda e: errs.append(nom + " " + str(e)))
        g.on("console", lambda m: errs.append(nom + " " + m.text) if m.type == "error" and "peer" not in m.text.lower() else None)
        g.goto(URL + "#mentions"); g.wait_for_selector("#nav a", state="attached")
        g.evaluate("localStorage.setItem('rs:avatar',JSON.stringify(Avatar.defaut()));localStorage.setItem('rs:kame',JSON.stringify(new Date().toDateString()))")
        return g
    def cap(g, n):
        if CAP: g.screenshot(path=f"{CAP}/{n}.png")
    def fermer_kame(g):
        g.wait_for_timeout(800); x = g.locator(".kame-x"); x.count() and x.click(); g.wait_for_timeout(300)
    def ouvrir(g, h="classe/duel"):
        g.evaluate("h=>location.hash=h", h); g.wait_for_selector("#duFile"); fermer_kame(g)
    def spe(g, m):
        g.check("#duAge"); g.locator(f"input[name=duSpe][value={m}]").check(force=True)
    def file(g, m): spe(g, m); g.click("#duFile")
    def jouer(a, b, prefixe=None, jusqu=15):
        for i in range(jusqu):
            for g in (a, b): expect(g.locator(".du-infos span").first).to_have_text(f"Question {i+1} / 15", timeout=20000)
            q = [re.sub(r"\s+", " ", g.locator("#duQ").inner_text()) for g in (a, b)]; assert q[0] == q[1], "questions différentes"
            if prefixe and i == 0: cap(a, prefixe + "-question")
            a.locator(".du-reps button").nth(i % 2).click(); expect(b.locator("#duAdv")).to_contain_text("a répondu"); b.locator(".du-reps button").nth(1).click()
            for g in (a, b): g.wait_for_selector("#duSuite")
            if prefixe and i == 2: cap(a, prefixe + "-correction"); cap(b, prefixe + "-correction-mobile")
            for g in (a, b): g.click("#duSuite")
        for g in (a, b): jusqu < 15 or g.wait_for_selector(".du-fin")
    A, B = eleve("Léa T2"), eleve("Noé", True)
    A.evaluate("location.hash='classe'"); A.wait_for_selector(".du-invite"); fermer_kame(A); cap(A, "1-classe")
    B.evaluate("location.hash='classe'"); B.wait_for_selector(".du-invite"); fermer_kame(B); cap(B, "1-classe-mobile")
    A.click(".du-invite"); A.wait_for_selector("#duFile"); cap(A, "2-accueil"); ouvrir(B); cap(B, "2-accueil-mobile")
    A.click("#duFile"); ok("15 ans" in A.inner_text("#duErr"), "case d'âge obligatoire")
    A.check("#duAge"); A.click("#duFile"); ok("spécialité" in A.inner_text("#duErr"), "spé obligatoire")
    A.fill("#duCode", "12"); A.click("#duForm button"); ok("6 chiffres" in A.inner_text("#duErr"), "code trop court refusé")
    file(A, "maths"); expect(A.locator("h1")).to_have_text("Personne pour l'instant", timeout=20000); cap(A, "3-attente")
    C = eleve("Zoé"); ouvrir(C); file(C, "svt"); expect(C.locator("h1")).to_have_text("Personne pour l'instant", timeout=20000)
    ok(True, "une autre spé n'est pas appariée"); C.click("#duAnnule")
    file(B, "maths"); A.wait_for_selector(".du-versus"); cap(A, "4-versus"); jouer(A, B, "5"); ok(True, "15 mêmes questions jouées par les deux")
    cap(A, "6-fin"); cap(B, "6-fin-mobile")
    r = [g.evaluate("JSON.parse(localStorage.getItem('rs:duels')).maths") for g in (A, B)]; print(r)
    ok(r[0]["v"] == r[1]["d"] and r[0]["d"] == r[1]["v"] and sum(r[0][k] for k in "vdn") == 1, "résultats cohérents"); ok(r[0]["cote"] + r[1]["cote"] == 2400, "cotes symétriques")
    A.click("#duRevanche"); expect(B.locator("#duRevInfo")).to_contain_text("revanche"); B.click("#duRevanche"); jouer(A, B); ok(True, "revanche complète")
    A.click("#duRevanche"); B.click("#duRevanche"); A.wait_for_selector(".du-reps"); B.wait_for_selector(".du-reps")
    B.click("#duAbandon"); B.click("#duAbandon"); expect(A.locator(".du-fin")).to_contain_text("forfait", timeout=8000); ok("abandonné" in B.inner_text(".du-msg"), "abandon = forfait")
    # invitation par lien, 3e joueur refusé, temps écoulé, coupure
    A.click("#duRetour"); spe(A, "physique-chimie"); A.click("#duAmi"); A.wait_for_selector(".du-grandcode"); cap(A, "7-invitation")
    code = re.sub(r"\D", "", A.inner_text(".du-grandcode")); ouvrir(B, "classe/duel-" + code); cap(B, "8-defi-mobile"); B.check("#duAge"); B.click("#duAccepte")
    A.wait_for_selector(".du-reps"); ouvrir(C, "classe/duel-" + code); C.check("#duAge"); C.click("#duAccepte"); C.wait_for_selector(".du-msg", timeout=20000); ok(True, "3e joueur : " + C.inner_text(".du-msg"))
    A.wait_for_selector("#duSuite", timeout=50000); B.wait_for_selector("#duSuite"); ok("Temps écoulé" in A.inner_text("#duRev"), "temps écoulé géré")
    expect(A.locator(".du-infos span").first).to_have_text("Question 2 / 15", timeout=16000); ok(True, "passage automatique")
    avant = A.evaluate("localStorage.getItem('rs:duels')")
    B.evaluate("window.coupe=1"); A.evaluate("window.coupe=1")
    for g in (A, B): expect(g.locator(".du-msg")).to_contain_text("pas compté", timeout=30000)
    ok(A.evaluate("localStorage.getItem('rs:duels')") == avant, "coupure réseau : personne ne gagne")
    A.close(); B.close(); A, B = eleve("Léa"), eleve("Noé"); ouvrir(A); ouvrir(B)
    # partir après la 15e correction garde le vrai résultat
    file(A, "maths"); expect(A.locator("h1")).to_have_text("Personne pour l'instant", timeout=20000)
    file(B, "maths"); B.wait_for_selector(".du-reps"); jouer(A, B, jusqu=14)
    for g in (A, B): expect(g.locator(".du-infos span").first).to_have_text("Question 15 / 15", timeout=20000); g.locator(".du-reps button").first.click()
    for g in (A, B): g.wait_for_selector("#duSuite")
    s = [int(re.sub(r"\D", "", g.locator(".du-j strong").first.inner_text())) for g in (A, B)]
    A.click("#duAbandon"); A.click("#duAbandon"); B.wait_for_selector(".du-fin")
    r = [g.evaluate("JSON.parse(localStorage.getItem('rs:duels')).maths") for g in (A, B)]; print(s, r)
    ok("était terminé" in A.inner_text(".du-msg") and all(x["v"] + x["d"] + x["n"] == 1 for x in r) and r[0]["v"] == r[1]["d"] and (s[0] == s[1] or (s[0] > s[1]) == (r[0]["v"] == 1)), "partir après la dernière correction garde le vrai résultat")
    A.on("dialog", lambda d: d.accept())
    # nouvel élève : son invitation survit à la création du personnage
    spe(A, "maths"); A.click("#duAmi"); A.wait_for_selector(".du-grandcode"); code = re.sub(r"\D", "", A.inner_text(".du-grandcode"))
    N = eleve("Neuf"); N.evaluate("localStorage.removeItem('rs:avatar')"); N.evaluate("c=>location.hash='classe/duel-'+c", code); N.click("#pOk"); N.wait_for_selector("#duAccepte"); ok(True, "invitation gardée pour un nouvel élève"); A.click("#duAnnule"); fermer_kame(N); N.close()
    # hôte trafiqué : des messages hors séquence ne créent aucune défaite
    H = eleve("Triche"); ouvrir(H); B.click("#duRetour")
    H.evaluate("""()=>new Promise(ok=>{const s=document.createElement('script');s.src='outils/peerjs/peerjs.min.js';s.onload=()=>{const p=new Peer('c14031879-duel-999999',{host:'localhost',port:9000,path:'/p'});p.on('open',ok);
      p.on('connection',c=>c.on('data',m=>{if(m.t!=='entrer')return;c.send({t:'ok'});for(let k=0;k<5;k++){c.send({t:'q',i:0});c.send({t:'rev',i:0});c.send({t:'fin'});c.send({t:'depart',mid:'maths',refs:[['suites','length',[0]]]})}window.fait=1}))};document.head.appendChild(s)})""")
    avant = B.evaluate("localStorage.getItem('rs:duels')"); B.check("#duAge"); B.fill("#duCode", "999999"); B.click("#duForm button"); H.wait_for_function("window.fait"); B.wait_for_timeout(1500)
    ok(B.evaluate("localStorage.getItem('rs:duels')") == avant, "hôte trafiqué sans effet"); H.close()
    # deux arrivées simultanées dans la file
    spe(A, "svt"); C.evaluate("location.hash='classe'"); ouvrir(C); spe(C, "svt"); A.evaluate("document.querySelector('#duFile').click()"); C.evaluate("document.querySelector('#duFile').click()")
    A.wait_for_selector(".du-reps", timeout=40000); C.wait_for_selector(".du-reps"); ok(True, "arrivées simultanées appariées")
    A.on("dialog", lambda d: d.accept()); A.evaluate("location.hash='maths'"); expect(C.locator(".du-fin")).to_contain_text("forfait", timeout=8000); ok(True, "changer de page = forfait")
    # chaque spé : toutes les questions se dessinent et la page ne déborde pas sur téléphone
    M = eleve("Mob", True); M.evaluate("location.hash='classe/duel'"); M.wait_for_selector("#duFile"); ok(M.evaluate("document.documentElement.scrollWidth<=innerWidth"), "pas de débordement mobile")
    # la classe virtuelle marche toujours
    A.evaluate("location.hash='classe'"); fermer_kame(A); A.wait_for_selector("#cvChap option[value='maths~suites']", state="attached"); fermer_kame(A); A.check("#cvAgeH"); A.click("#cvOuvrir button[type=submit]"); A.wait_for_selector(".cv-salle"); ok(True, "classe virtuelle intacte")
    print("erreurs console:", errs); ok(not errs, "aucune erreur console"); print(oks, "contrôles réussis"); nav.close()
