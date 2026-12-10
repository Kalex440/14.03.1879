"""Vérificateur du dossier contenu/ (lancé par GitHub à chaque modification).

Il lit les fichiers exactement comme le site (app.js) et signale :
  ERREUR  -> quelque chose que les élèves verront cassé (le contrôle échoue, tu reçois un e-mail) ;
  ATTENTION -> à corriger quand tu peux, le site marche quand même.
Lancer à la main : python .github/scripts/verifier_contenu.py
"""
import re
import sys
import unicodedata
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
CONTENU = RACINE / "contenu"
erreurs, alertes = [], []


def err(fichier, ligne, msg):
    erreurs.append(f"{fichier}:{ligne}: {msg}" if ligne else f"{fichier}: {msg}")


def att(fichier, ligne, msg):
    alertes.append(f"{fichier}:{ligne}: {msg}" if ligne else f"{fichier}: {msg}")


def rel(p):
    return p.relative_to(RACINE).as_posix()


def norm(t):
    t = unicodedata.normalize("NFD", t.strip().lower())
    return "".join(c for c in t if unicodedata.category(c) != "Mn")


def lire(p):
    return p.read_text(encoding="utf-8").replace("\r\n", "\n")


def entete(txt):
    lignes = txt.split("\n")
    fin = next((i for i, l in enumerate(lignes) if l.strip() == "---"), -1)
    if fin < 0:
        return None, txt, 0
    infos = {}
    for l in lignes[:fin]:
        m = re.match(r"^\s*([^:#]+?)\s*:\s*(.*)$", l)
        if m:
            infos[norm(m.group(1))] = m.group(2).strip()
    return infos, "\n".join(lignes[fin + 1:]), fin + 1


def verifier_images(p, txt, decalage=0):
    for n, l in enumerate(txt.split("\n"), 1 + decalage):
        for m in re.finditer(r"!\[[^\]]*\]\(([^)\s]+)", l):
            cible = m.group(1)
            if re.match(r"^(https?:|data:|//)", cible):
                continue
            chemin = CONTENU / cible if cible.startswith("images/") else RACINE / cible
            if not chemin.exists():
                err(rel(p), n, f"image introuvable : {cible} (vérifie le nom, majuscules comprises)")


def verifier_qcm(p, corps, decalage):
    lignes = corps.split("\n")
    dans_qcm, q = False, None

    def fermer(q):
        if q is None:
            return
        n, texte, opts = q
        if len(opts) < 2:
            err(rel(p), n, f"QCM « {texte[:50]} » : il faut au moins 2 réponses (lignes + et -), sinon la question n'apparaît pas")
        elif "+" not in opts:
            err(rel(p), n, f"QCM « {texte[:50]} » : aucune bonne réponse (ligne qui commence par +), la question n'apparaît pas")

    for i, l in enumerate(lignes):
        num = i + 1 + decalage
        if l.startswith("## "):
            if dans_qcm:
                fermer(q)
                q = None
            dans_qcm = norm(l[3:]) in ("qcm", "quiz")
            continue
        if not dans_qcm:
            continue
        s = l.strip()
        if s.startswith("?"):
            fermer(q)
            q = (num, s[1:].strip(), [])
        elif q and s[:1] in ("+", "-"):
            q[2].append(s[0])
    if dans_qcm:
        fermer(q)


def verifier_chapitre(p):
    txt = lire(p)
    infos, corps, decalage = entete(txt)
    if infos is None:
        err(rel(p), 1, "pas de ligne --- après l'en-tête (titre:, niveau:, résumé:)")
        return
    if not infos.get("titre"):
        att(rel(p), 1, "pas de « titre: » dans l'en-tête, le nom du fichier sera affiché")
    verifier_qcm(p, corps, decalage)
    verifier_images(p, corps, decalage)
    if corps.count("$$") % 2:
        att(rel(p), None, "nombre impair de $$ : une formule centrée n'est pas fermée")


def main():
    matieres_txt = CONTENU / "matieres.txt"
    if not matieres_txt.exists():
        err("contenu/matieres.txt", None, "fichier introuvable : le site ne peut rien afficher")
        return
    for n, l in enumerate(lire(matieres_txt).split("\n"), 1):
        if not l.strip() or l.strip().startswith("#"):
            continue
        champs = [c.strip() for c in l.split("|")]
        mid = champs[0]
        if len(champs) < 3:
            att("contenu/matieres.txt", n, f"ligne « {l.strip()} » : format attendu dossier | nom | icône | couleur | description")
        if len(champs) > 3 and champs[3] and not re.fullmatch(r"#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?", champs[3]):
            att("contenu/matieres.txt", n, f"couleur « {champs[3]} » invalide (exemple : #1f63d6)")
        dossier = CONTENU / mid
        liste = dossier / "chapitres.txt"
        if not dossier.is_dir():
            err("contenu/matieres.txt", n, f"le dossier contenu/{mid}/ n'existe pas")
            continue
        if not liste.exists():
            err(rel(liste), None, "fichier introuvable : la matière s'affichera vide")
            continue
        vus = set()
        for k, c in enumerate(lire(liste).split("\n"), 1):
            c = c.strip()
            if not c or c.startswith("#"):
                continue
            if c.startswith("=="):
                if len([x for x in c[2:].split("|")]) < 2:
                    att(rel(liste), k, "ligne de module : format attendu == id | nom | icône | description")
                continue
            cid = re.sub(r"\.md$", "", c, flags=re.I)
            if cid in vus:
                att(rel(liste), k, f"« {cid} » est listé deux fois")
            vus.add(cid)
            if re.search(r"[A-Z\s]|[^\x00-\x7f]", cid):
                att(rel(liste), k, f"« {cid} » : utilise des minuscules, sans espace ni accent")
            fichier = dossier / f"{cid}.md"
            if not fichier.exists():
                err(rel(liste), k, f"« {cid} » : le fichier contenu/{mid}/{cid}.md n'existe pas (faute de frappe ?)")
            else:
                verifier_chapitre(fichier)
        for md in sorted(dossier.glob("*.md")):
            if md.stem not in vus and md.stem not in ("presentation",):
                att(rel(md), None, f"ce chapitre n'est pas dans {rel(liste)}, les élèves ne le voient pas")
    for nom in ("accueil.md", "mentions-legales.md"):
        p = CONTENU / nom
        if p.exists():
            verifier_images(p, lire(p))


main()
for a in alertes:
    print(f"::warning::{a}" if "--github" in sys.argv else f"ATTENTION  {a}")
for e in erreurs:
    print(f"::error::{e}" if "--github" in sys.argv else f"ERREUR     {e}")
print(f"\n{len(erreurs)} erreur(s), {len(alertes)} point(s) d'attention.")
sys.exit(1 if erreurs else 0)
