# Guide : alimenter et modifier le site

Tout le contenu du site est dans le dossier **`contenu/`**. Ce sont de simples fichiers texte : tu n'as jamais besoin de toucher au code (`app.js`, `style.css`, `index.html`).

```
contenu/
├── accueil.md            ← titre du site et texte d'accueil
├── matieres.txt          ← les 4 matières (nom, icône, couleur)
├── mentions-legales.md   ← mentions légales et confidentialité
├── MODELE-chapitre.md    ← modèle à copier pour un nouveau chapitre
├── images/               ← tes images et schémas
├── maths/
│   ├── chapitres.txt     ← la liste des chapitres, dans l'ordre
│   └── derivation.md     ← un chapitre
├── physique-chimie/
├── philosophie/
└── svt/
```

---

## 1. Modifier un fichier directement sur GitHub (le plus simple)

1. Va sur ton dépôt GitHub, ouvre le dossier `contenu/`, puis le fichier.
2. Clique sur le **crayon ✏️** en haut à droite du fichier.
3. Modifie le texte.
4. Clique sur **Commit changes…** puis encore **Commit changes**.
5. Attends 1 à 2 minutes, puis recharge le site : c'est en ligne.

Pour **créer** un fichier : dans le dossier voulu, clique sur **Add file → Create new file**, et tape son nom (par exemple `suites.md`).

---

## 2. Ajouter un chapitre

### Le plus simple : le bouton « Ajouter un chapitre »

1. Une seule fois, sur ton téléphone ou ton ordinateur : ouvre le site avec **#prof** à la fin de l'adresse (`https://kalex440.github.io/14.03.1879/#prof`). Ça active le mode prof **sur cet appareil seulement** (pour l'enlever : `#prof-off`).
2. Va dans une matière : une carte en pointillés **＋ Ajouter un chapitre** apparaît. Les élèves ne la voient pas.
3. Remplis le titre, le niveau et le résumé, puis suis les 2 boutons : GitHub s'ouvre avec le modèle déjà rempli, et ensuite la liste des chapitres.

### À la main (en 3 étapes)

**Étape 1 : crée le fichier du chapitre.**
Dans le dossier de la matière (par exemple `contenu/maths/`), crée un fichier `suites.md`. Copie dedans tout le contenu de `contenu/MODELE-chapitre.md`, puis remplace le texte par le tien.

Règles pour le nom du fichier : en minuscules, sans espace ni accent, avec des tirets. Exemple : `suites-numeriques.md`, pas `Suites Numériques.md`.

**Étape 2 : ajoute-le à la liste.**
Ouvre `contenu/maths/chapitres.txt` et ajoute une ligne avec le nom du fichier, **sans** `.md` :

```
derivation
suites-numeriques
```

L'ordre des lignes est l'ordre d'affichage sur le site.

**Étape 3 : enregistre (Commit changes).** C'est tout !

---

## 3. Écrire un chapitre

Un chapitre commence par 3 lignes d'informations, puis une ligne `---` :

```
titre: Les suites numériques
niveau: Première
résumé: Suites arithmétiques et géométriques.
---
```

Ensuite, il a jusqu'à 4 parties, chacune annoncée par `## ` (deux dièses et un espace). Elles deviennent les onglets du chapitre. Tu n'es pas obligé de les mettre toutes : une partie absente n'apparaît pas.

### 📖 `## Cours`

Du texte normal, avec ces raccourcis :

| Tu écris | Ça donne |
|---|---|
| `### Mon titre` | un sous-titre |
| `**important**` | **important** |
| `*italique*` | *italique* |
| `- un point` | une liste à puces |
| `1. un point` | une liste numérotée |
| `> 💡 À retenir` | un encadré jaune |
| `[le texte](https://...)` | un lien |
| `![description](images/schema.png)` | une image |

Laisse une **ligne vide** entre deux paragraphes.

**Formules (maths, physique, chimie)** : entoure-les de `$` pour une formule dans la phrase, de `$$` pour une formule centrée.

| Tu écris | Ça donne |
|---|---|
| `$x^2$` | x au carré |
| `$x_n$` | x indice n |
| `$\frac{a}{b}$` | a sur b (fraction) |
| `$\sqrt{x}$` | racine de x |
| `$\times$` | × |
| `$\text{H}_2\text{O}$` | H₂O |
| `$6{,}02 \times 10^{23}$` | 6,02 × 10²³ (la virgule française s'écrit `{,}`) |
| `$\Delta$`, `$\alpha$`, `$\pi$` | lettres grecques |

**Tableaux** :

```
| Fonction | Dérivée |
|---|---|
| $x^2$ | $2x$ |
```

### ✏️ `## Exercices`

Chaque exercice commence par `### ` suivi de son titre. Écris l'énoncé, puis une ligne `Correction :` toute seule, puis la correction. Les élèves cliquent sur « Voir la correction » pour la faire apparaître.

```
### Exercice 1 — Calculer une dérivée

Calcule la dérivée de $f(x) = 3x^2$.

Correction :

$f'(x) = 6x$.
```

### ✅ `## QCM`

- `?` au début de la ligne : la question
- `+` : la (ou les) bonne(s) réponse(s)
- `-` : une mauvaise réponse
- `>` : l'explication, affichée après la réponse (facultatif)

Laisse une ligne vide entre deux questions. Les réponses sont mélangées automatiquement sur le site.

```
? Combien vaut $2 + 2$ ?
- 3
+ 4
- 5
> C'est le calcul de base !
```

Le site garde le meilleur score de chaque élève, sur son propre téléphone.

### ✍️ `## Textes à trous`

Chaque texte commence par `### Titre`. Les mots à cacher sont écrits entre doubles crochets `[[mot]]` : le site fabrique la banque de mots et les menus déroulants tout seul.

```
### Hasard
Pour [[Cournot]], le hasard est la rencontre de deux séries [[causales]].
```

### ✍️ `## Réponse libre` (onglet Sujets de bac)

Un `###` par question. Les mots à trouver vont entre `[[ ]]` ; on peut accepter plusieurs réponses avec `|`. Une ligne `Indice :` (facultative) donne un coup de pouce.

```
### Théorème des valeurs intermédiaires
L'équation $f(x)=k$ admet une [[unique|seule]] solution, d'après le théorème des [[valeurs intermédiaires|tvi]].
Indice : le théorème parle des valeurs prises « entre » $f(a)$ et $f(b)$.
```

### 🗣️ `## Feynman` (onglet Sujets de bac)

Un `###` par notion. `Mots :` liste les idées clés séparées par `;`, avec des variantes séparées par `/`. `Aide :` s'affiche si des idées manquent.

```
### La convexité
Mots : dérivée seconde / f'' ; tangentes ; convexe ; concave ; inflexion
Aide : Explique ce que donne le signe de $f''$.
```

### 🎬 Exemples animés (mode « Fiche méthode »)

Rien à écrire : dans la partie `### Sujets de bac` du cours, chaque ligne de liste qui parle de **variations**, de **limites / asymptotes**, d'**unique solution** (TVI), de **convexité / inflexion** ou de **tangente** reçoit automatiquement un bouton « 🎬 Voir les cas en animation » avec tous les cas possibles. Le code est dans `bac/fiche-anim.js` (pour ajouter un type ou un cas, copier un bloc de `TYPES`).

Les limites écrites `\lim_{x\to+\infty}` sont affichées partout avec `x → +∞` **sous** le mot lim, même dans une phrase.

### 🃏 `## Flashcards`

Une carte par ligne : le recto, deux deux-points `::`, puis le verso.

```
Mole :: Paquet de $6{,}02 \times 10^{23}$ entités
Allèle :: Une version d'un gène
```

---

## 3 bis. Les sujets de bac de maths (APMEP)

- `contenu/maths/annales.txt` : une ligne par sujet, `année | lieu | date | PDF du sujet | PDF du corrigé | grilles`. Les noms de PDF sont ceux de l'APMEP (par exemple, sur https://www.apmep.fr/Annee-2025, clic droit sur l'icône PDF > copier l'adresse, et garder seulement la fin après `IMG/pdf/`). On fait un lien, on ne recopie pas les PDF.
- `contenu/maths/grilles/<nom>.md` : une grille d'autocorrection. En-tête `titre:` et `consigne:`, puis `---`, puis un `### Titre (1,5 pts)` par partie, avec une ligne `- …` par point à vérifier et des lignes `> …` de conseils (affichés si un point est oublié). Ajoute le nom de la grille en 6e colonne de `annales.txt`.
- Pour les autres années, le site renvoie vers la page de l'APMEP correspondante.

## 3 ter. La classe virtuelle (menu « 🏫 Classe »)

Un prof animal (6 au choix) présente le cours devant une salle de 10 tables, avec les personnages des élèves.

- **Ouvrir une salle** : choisir le prof, puis le cours : un **chapitre du site** (chaque partie `### …` du cours devient une page du tableau), des **photos du cours** (20 au maximum) ou un **PDF** (40 pages au maximum). Le site donne un **code à 6 chiffres** (ou un lien, en cliquant sur le code).
- **Rejoindre** : menu « 🏫 Classe », entrer le code. Dans l'onglet « Cours » d'un chapitre, le bandeau « Suivre ce cours en classe virtuelle » prépare la salle avec ce chapitre.
- **Ce que dit le prof** : la première phrase de chaque page, lue à voix haute (voix de l'appareil). L'hôte peut écrire une autre phrase (« Faire parler ») ou faire lire toute la page.
- **Questions** : chaque élève peut appuyer sur « ✋ Pause, j'ai une question » : le prof se tait et le cours se met en pause. L'hôte répond dans le chat (case « Répondre en tant que … »), puis reprend le cours. Le prof indique tout seul la page qui parle des mots de la question (recherche simple, sans IA).
- **Fin du cours** : le chat et les fichiers sont effacés pour tout le monde. Rien n'est enregistré, ni sur un serveur ni sur les appareils.
- L'hôte (celui qui ouvre la salle) doit garder la page ouverte : s'il la quitte, le cours se termine.
- Pour ajouter un PDF de façon durable, le plus simple reste de l'ouvrir depuis ton ordinateur au moment du cours.

### Le duel de spé

Menu « 🏫 Classe » → « Duel de spé ». Les questions sont tirées dans les `## QCM` des chapitres listés dans `chapitres.txt` : ajouter un QCM à un chapitre l'ajoute au duel. Réglages en haut de `duel/duel.js` : `NB` (nombre de questions), `DUREE` (secondes par question), `SPES` (matières proposées).

## 3 quater. Modules, fiches TP et animations (SVT)

**Modules (un thème = un module).** Dans `chapitres.txt`, une ligne qui commence par `==` ouvre un module ; les chapitres écrits dessous en font partie :

```
== corps-humain | Thème 1 · Corps humain et santé | 🫀 | Système nerveux, muscle, glycémie, stress
mouvement-systeme-nerveux
glycemie
== terre-vie | Thème 2 · La Terre, la vie… | 🌍 | Le temps et les roches
temps-roches
```

La page de la matière affiche alors une carte par module. Sans ligne `==`, rien ne change (maths, physique, philo).

**Fiches TP.** Une partie `## TP` dans le chapitre, une fiche par `### Titre du TP`, avec des lignes `Type :`, `Durée :`, `Problème :`, `Objectif :`, puis des sous-parties `#### Matériel` (liste à cocher), `#### Étapes` (liste numérotée, mode « une étape à la fois »), `#### Pièges à éviter`, `#### Correction` (cachée), `#### Sujets similaires` (un `##### Sujet` chacun, avec une ligne `Pistes :` cachée). Un bouton imprime la fiche seule.

**Animations.** Une ligne `<div data-anim="nom"></div>` dans le cours ou dans une partie `## Animations`. Noms disponibles : `arc-reflexe`, `potentiel-action`, `synapse`, `sommation`, `sarcomere`, `voies-atp`, `glycemie`, `stress`, `chronologie-relative`, `radioactivite`, `isochrone` (code dans `svt/svt.js`).

## 4. Ajouter une image

1. Dans `contenu/images/`, clique sur **Add file → Upload files** et dépose ton image (nom en minuscules, sans espace : `cellule.png`). Garde-la légère (moins de 300 Ko si possible).
2. Dans ton chapitre, écris : `![Schéma d'une cellule animale](images/cellule.png)`

Le texte entre crochets est **obligatoire** : il est lu aux élèves malvoyants. Décris ce que montre l'image. N'utilise que des images que tu as faites toi-même, ou libres de droits (par exemple sur Wikimedia Commons, en notant l'auteur).

---

## 5. Modifier l'accueil, les matières, les couleurs

- **Titre du site et texte d'accueil** : `contenu/accueil.md`.
- **Image de fond de l'accueil** : dans `contenu/accueil.md`, la ligne `fond: images/fond-accueil.webp`. Pour la changer, dépose une nouvelle image dans `contenu/images/` et mets son nom sur cette ligne. Pour ne plus avoir d'image, supprime la ligne. Choisis une image sombre et légère (moins de 300 Ko).
- **Matières** : `contenu/matieres.txt`, une ligne par matière :

  ```
  maths | Maths | 📐 | #1f63d6 | Fonctions, suites, probabilités, géométrie
  ```
  Dans l'ordre : le nom du dossier, le nom affiché, l'icône (un emoji), la couleur, la description.
  Pour **ajouter une matière** (par exemple l'anglais) : ajoute une ligne `anglais | Anglais | 🇬🇧 | #b02a5b | Grammaire et vocabulaire`, puis crée le dossier `contenu/anglais/` avec un fichier `chapitres.txt`.
- **Couleurs** : choisis des couleurs **foncées** (le texte de la matière s'écrit dans cette couleur sur fond blanc, il doit rester lisible). Tu peux vérifier sur [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/) : il faut au moins 4,5:1.

---

### Le décor de chaque matière

Chaque matière a son fond : tableau noir (maths), labo cosmique (physique-chimie), parchemin antique (philo), nature et ADN (SVT). Les motifs sont dans le dossier `themes/`. Pour une nouvelle matière, demande-moi un décor.

### Une affiche en haut d'une matière

Crée un fichier `presentation.md` dans le dossier de la matière (par exemple `contenu/maths/presentation.md`). Son contenu s'affiche dans un cadre, en haut de la page de la matière. Le texte entre `~~` est barré, celui entre `**` est en couleur. Supprime le fichier pour enlever l'affiche.

## 6. En cas de problème

- **Le site affiche « Oups »** : un fichier est introuvable. Vérifie l'orthographe dans `chapitres.txt` (sans `.md`, sans espace, sans accent).
- **Un chapitre affiche une alerte ⚠️** : son nom dans `chapitres.txt` ne correspond à aucun fichier.
- **Une formule s'affiche en rouge** : il y a une faute dans la formule (souvent une accolade `{` non fermée).
- **Une question du QCM n'apparaît pas** : il lui manque une bonne réponse `+`, ou elle a moins de 2 réponses.
- **Ma modification n'apparaît pas** : attends 2 minutes et recharge la page (sur téléphone, ferme et rouvre l'onglet).
- **Ouvrir `index.html` en double-cliquant dessus sur ton ordinateur ne marche pas** : c'est normal, le site doit être ouvert depuis son adresse en ligne.

Et tu peux toujours me demander : « ajoute un chapitre sur … en SVT », je te prépare le fichier.

---

## 7. Mentions légales

Elles sont dans `contenu/mentions-legales.md` (éditeur : Kendji, contact au lycée). Si tu veux ajouter une adresse e-mail de contact, utilise plutôt une adresse dédiée au site que ton adresse personnelle.

## 8. Connexion

Le site demande un identifiant et un mot de passe (ceux que tu m'as donnés le 23 novembre 2026). Pour les changer, demande-moi : je calcule la nouvelle « empreinte » et je la remplace dans `app.js` (ligne `LOGIN_HASH`). Attention : c'est un simple cadenas pour éviter les visiteurs de passage. Le dépôt GitHub étant public, les fichiers du dossier `contenu/` restent lisibles par quelqu'un qui les cherche ; n'y mets donc rien de confidentiel (pas de notes ni de noms d'élèves).

## 9. Si les élèves voient une ancienne version

Les navigateurs gardent le site en mémoire jusqu'à 10 minutes. Le contenu (`contenu/`) se met à jour tout seul. Si un jour on modifie `style.css` ou `app.js`, on change le numéro `?v=...` dans `index.html` pour forcer la mise à jour.

## 10. La partie « La nature et la justice » (philo)

Elle reprend tout le site 25.05.1976 dans le dossier `nature-justice/`. Elle garde son propre fonctionnement (ses données sont dans `data.js`, `data2.js`, `data3.js`, `cours.js`…) : pour la modifier, demande-moi. Ta progression et tes notes y sont partagées avec le site 25.05.1976 sur le même appareil. L'envoi du récapitulatif à Kendji se fait seulement si l'élève clique sur « Envoyer à Kendji ».

## Voix de Ti Kamé (« Écouter » et podcasts)

- « Écouter » lit chaque phrase du cours avec un enregistrement de `contenu/voix/` (un fichier par phrase, liste dans `contenu/voix/index.json`).
- Si tu modifies ou ajoutes un cours, les phrases nouvelles sont lues par la voix de l'appareil, en attendant : demande à Claude de « réenregistrer la voix de Ti Kamé » (outils dans le dossier du projet `sites/outils-voix/`).
- Podcast d'un chapitre : `contenu/<matière>/podcasts/<chapitre>.mp3` + `.txt` (texte). La carte 🎧 n'apparaît que si le fichier existe.

---

## Les contrôles automatiques (onglet « Actions » sur GitHub)

Trois robots surveillent le site. Tu n'as rien à lancer.

1. **Vérifier les chapitres** : à chaque modification de `contenu/`, il vérifie que chaque nom dans `chapitres.txt` a bien son fichier `.md`, que chaque question de QCM a au moins 2 réponses dont une bonne (`+`), et que les images existent. Si c'est cassé, une croix rouge ❌ apparaît et GitHub t'envoie un e-mail. Clique sur la croix pour voir **le fichier et la ligne** à corriger.
2. **Version de l'appli hors ligne** : chaque modification change toute seule le numéro de version de `sw.js`, pour que les téléphones des élèves récupèrent les nouveaux cours. Tu verras des enregistrements « Appli hors ligne : version … » faits par `github-actions` : c'est normal.
3. **Liens morts** : chaque lundi à 8 h, un robot teste les liens vers d'autres sites. S'il en trouve de cassés, une fiche « Liens morts sur le site » apparaît dans l'onglet **Issues**, avec la liste. Corrige les liens, puis ferme la fiche.

Pour lancer un contrôle à la main : onglet **Actions** → choisis le contrôle → **Run workflow**.

## 11. Fiches, défis, veille du bac, sujets blancs, nouveautés

- **📝 Fiche condensée** : ajoute à la fin d'un chapitre une section `## Fiche` (l'essentiel en une page). Un onglet « Fiche condensée » apparaît dans « Apprendre », avec un bouton pour l'imprimer.
- **🌶️ Piments** : chaque exercice reçoit de 1 à 5 piments selon sa place (🌱 = 1, 🌿 = 2, 🌳 = 3, ⭐ Prépa = 4 ou 5). Pour choisir toi-même, ajoute une ligne `Piments : 3` dans l'énoncé. Un exercice réussi sans la correction rapporte 10 XP par piment. Si tu remplaces un exercice par un autre, donne au nouveau une ligne `Id : un-nom` (lettres, chiffres, tirets) : sinon, il s'affiche « réussi » chez les élèves qui avaient réussi l'ancien.
- **🏆 Défi de la semaine** : `contenu/defis.md`. Un bloc `### Titre` par défi, avec les lignes `id:`, `debut:` (un lundi, AAAA-MM-JJ), `matiere:`, `piments:`, `format:`, `reponse:`, des lignes `Indice : …`, l'énoncé, puis `Correction :`. Le défi affiché est le dernier dont la date est passée. La réponse est un **nombre**, stockée sous forme d'empreinte pour que les élèves ne la lisent pas dans le fichier : demande à Claude de calculer l'empreinte (ou, dans la console du navigateur sur le site : `crypto.subtle.digest("SHA-256", new TextEncoder().encode("-3")).then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")))`, en écrivant le nombre avec un point et sans zéro inutile : `0.37`, `-3`, `2000`). Plusieurs bonnes réponses : sépare les empreintes par des virgules. Le classement des plus rapides apparaît dans 📊 Bilan quand les élèves envoient leurs résultats.
- **🎒 Spécial veille du bac** : `contenu/veille.md`, une partie `## id | Nom` par onglet ; chaque ligne `- [ ] …` devient une case à cocher.
- **📄 Sujets blancs** : `contenu/sujets-blancs/liste.txt` (un nom par ligne) + un fichier `.md` par sujet : en-tête `titre:`, `matiere:`, `duree:` (en minutes), `niveau:`, `consignes:`, puis `---`, puis une section `## Exercice …` par exercice avec l'énoncé, `Correction :`, puis `Barème :` et des lignes `- 1,5 | ce qui rapporte les points`.
- **🆕 Nouveautés** : `contenu/nouveautes.md`, une ligne `- AAAA-MM-JJ · texte` par nouveauté. Les 4 plus récentes s'affichent sur l'accueil.
- **🔎 Recherche** : rien à faire, elle cherche automatiquement dans tous les chapitres.

## 11 bis. 🧪 Le Labo virtuel ECE (physique-chimie)

Adresse : `#labo` (une carte y mène depuis la page Physique-Chimie et depuis le module ECE). L'élève choisit son prof animal, puis un sujet :

1. Le prof (Pr Bambou, le panda) donne le sujet, le **chrono de 60 minutes** démarre pour tout le TP, comme le jour de l'épreuve (à 0 il passe en rouge sans rien bloquer : l'élève peut finir mais perd 1 point).
2. **Préparer son matériel** : l'élève prend ce qu'il faut dans « Matériel disponible » (toute la liste de la salle de TP, par catégories). Le site signale le matériel piège, ce qui manque et la sécurité.
3. **Réaliser la manipulation** : remettre le protocole dans l'ordre, puis la manip simulée (burette, fiole jaugée, spectrophotomètre, oscilloscope, banc d'optique). Les mesures ont un peu de « bruit », comme en vrai, et changent à chaque essai.
4. **Appeler le prof** : il vérifie que les résultats sont plausibles et donne le feu vert pour les questions.
5. **Questions** calculées avec les mesures de l'élève, puis une note sur 20 (matériel 5 · protocole 3 · manip 4 · questions 8 ; −1 pt si les 60 minutes sont dépassées), des étoiles et de l'XP.

**📚 Banque des sujets** (`#labo/banque`) : les sujets officiels d'ECE de 2023 à 2026 (environ 330), avec filtres par année, domaine et manip, le lien vers le sujet PDF et le corrigé vidéo d'e-profs, et un bouton « 🧪 S'entraîner » vers la manip simulée la plus proche. Les données sont dans `labo/banque.js` (une ligne par sujet : pour ajouter la session 2027, demande à Claude).

**Pr Minou**, le chat du labo, répond aux questions de l'élève (boutons ou mots-clés, sans IA) : 2 coups de main gratuits, puis −0,25 pt chacun.

Les 10 sujets simulés (titrage colorimétrique du vinaigre, dilution, étalonnage au spectrophotomètre, célérité des ultrasons, distance focale d'une lentille, titrage pH-métrique, titrage conductimétrique, suivi cinétique, charge d'un condensateur RC, diffraction par un cheveu) sont dans `labo/sujets.js` ; le fonctionnement est dans `labo/labo.js` et le style dans `labo/labo.css`. Pour un nouveau sujet (pile, chimie organique, RC…), demande à Claude : chaque sujet a sa propre manip simulée. Les meilleures notes restent sur l'appareil de l'élève et comptent dans son XP.

## Appli installable et hors ligne

- Le site s'installe comme une appli (icône de Ti Kamé, plein écran) : guide élèves sur la page `#installer` (lien « 📲 Installer l'appli » en bas de chaque page, visible même sans être connecté).
- Fichiers : `manifest.webmanifest` (nom, couleurs, icônes), `sw.js` (mode hors ligne), `appli/` (icônes, `appli.js`, `appli.css`, `generer-icones.py`).
- Rien à faire quand tu ajoutes un chapitre : l'appli lit `matieres.txt` et chaque `chapitres.txt`, et se met à jour toute seule quand l'élève est connecté (les cours viennent toujours d'Internet en priorité).
- `VERSION` en haut de `sw.js` change toute seule à chaque modification du site (contrôle « Version de l'appli hors ligne »). Pas besoin d'y toucher.
- Les audios (`contenu/voix/`, podcasts) ne sont pas copiés hors ligne (trop lourds).
