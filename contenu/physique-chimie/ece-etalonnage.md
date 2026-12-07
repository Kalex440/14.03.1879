titre: ECE · Dosage par étalonnage et suivi cinétique
niveau: Terminale
résumé: Spectrophotométrie (Beer-Lambert), conductimétrie (Kohlrausch) et suivi de l'avancement d'une réaction dans le temps.
---
## Cours

### 1. Titrage ou étalonnage ?

- Un **titrage** consomme l'espèce par une réaction (il est **destructif**).
- Un **dosage par étalonnage** compare une mesure physique (absorbance, conductivité) de la solution inconnue à celle de **solutions étalons** de concentrations connues. Il est **non destructif**.

### 2. La spectrophotométrie

**Loi de Beer-Lambert** (solutions diluées) :

$$A = \varepsilon \times \ell \times C = k \times C$$

L'absorbance $A$ (sans unité) est **proportionnelle** à la concentration $C$.

**Les étapes :**
1. Préparer une **gamme d'étalons** par dilution d'une solution mère (souvent 5 solutions).
2. Choisir la **longueur d'onde** : celle du **maximum d'absorption** (lue sur le spectre). Une solution absorbe surtout la **couleur complémentaire** de celle qu'on voit.
3. Faire le **blanc** avec le solvant (l'eau) : le spectrophotomètre retire l'absorption de la cuve et du solvant.
4. Mesurer l'absorbance de chaque étalon, **du moins concentré au plus concentré**.
5. Tracer $A = f(C)$ : une **droite passant par l'origine**. Modéliser : $A = k \times C$.
6. Mesurer $A$ de la solution inconnue et calculer $C = A / k$.

> 💡 L'absorbance de l'inconnue doit être **dans la gamme** des étalons. Sinon, on la dilue et on multiplie le résultat par le facteur de dilution.

**Les gestes :** tenir la cuve par les **faces dépolies**, la remplir aux trois quarts, l'orienter dans le bon sens, essuyer les faces lisses.

### 3. La conductimétrie

**Loi de Kohlrausch** : pour une solution diluée d'un seul soluté ionique, $\sigma = k \times C$.

Même méthode : étalonner le conductimètre, mesurer σ pour chaque étalon, tracer $\sigma = f(C)$, lire la concentration de l'inconnue. On rince et on sèche la cellule entre deux solutions, et on mesure du moins concentré au plus concentré.

### 4. Le suivi cinétique

Une réaction **lente** se suit dans le temps grâce à une grandeur qui dépend de la concentration d'une espèce colorée (absorbance) ou ionique (conductivité).

- On relève $A$ (ou σ) à intervalles réguliers et on trace la courbe en fonction du temps.
- **Temps de demi-réaction** $t_{1/2}$ : durée pour que l'avancement atteigne la moitié de sa valeur finale.
- **Vitesse volumique de disparition** d'un réactif : $v = -\frac{d[\text{R}]}{dt}$ (coefficient directeur de la tangente, au signe près). Elle **diminue** au cours du temps, car les réactifs s'épuisent.
- **Facteurs cinétiques** : température, concentration des réactifs, catalyseur.
- Loi de vitesse d'**ordre 1** : $[\text{R}] = [\text{R}]_0 \, e^{-kt}$, donc $\ln[\text{R}]$ est une **droite** en fonction de $t$.

### 5. Les vidéos e-profs

- [Suivi cinétique et dilution, ECE « Transformation lente »](https://www.youtube.com/watch?v=7SAsDqswddc)
- [Titrage conductimétrique, ECE « Terrain de golf »](https://www.youtube.com/watch?v=oFyXQlgtxrA)
- [Playlist : corrections ECE 2025](https://www.youtube.com/playlist?list=PLfhwM6-fGWEHjk1lbCTuK3Zsz_kEXJPLh)

## Exercices

### Exercice 1 — Lire une concentration

La droite d'étalonnage d'une solution de permanganate a pour équation $A = 2{,}24 \times 10^{3} \times C$ (C en mol/L). L'inconnue a une absorbance $A = 0{,}56$. Calcule sa concentration.

Correction :

$C = \frac{A}{k} = \frac{0{,}56}{2{,}24 \times 10^{3}} = 2{,}5 \times 10^{-4}$ mol/L.

### Exercice 2 — Hors gamme

Les étalons vont de 0 à $5{,}0 \times 10^{-4}$ mol/L ; l'inconnue a une absorbance de 2,4, alors que l'étalon le plus concentré donne 1,1. Que faire ?

Correction :

L'inconnue est **hors de la gamme** (et Beer-Lambert n'est plus fiable aux fortes absorbances). On la **dilue** (par exemple 5 fois), on mesure de nouveau, puis on **multiplie** la concentration trouvée par 5.

### Exercice 3 — Temps de demi-réaction

L'absorbance d'un produit coloré passe de 0 à une valeur finale de 0,80. Elle vaut 0,40 à $t = 6$ min. Que vaut $t_{1/2}$ ?

Correction :

L'absorbance est proportionnelle à la concentration du produit, donc à l'avancement. À $t_{1/2}$, l'avancement vaut la moitié de sa valeur finale : $A = 0{,}80/2 = 0{,}40$. Donc $t_{1/2} = 6$ min.

## QCM

? La loi de Beer-Lambert dit que l'absorbance est :
+ proportionnelle à la concentration
- inversement proportionnelle à la concentration
- indépendante de la concentration
- proportionnelle au carré de la concentration
> $A = k \times C$ pour des solutions diluées.

? On règle le spectrophotomètre :
+ à la longueur d'onde du maximum d'absorption
- à la longueur d'onde de la couleur que l'on voit
- sur 400 nm dans tous les cas
- au minimum d'absorption
> Au maximum, la mesure est la plus sensible et la plus précise.

? Une solution apparaît bleue. Elle absorbe surtout :
- le bleu
+ l'orange, couleur complémentaire du bleu
- le violet
- aucune couleur
> On voit la couleur complémentaire de celle qui est absorbée.

? À quoi sert le « blanc » ?
+ À retirer l'absorbance du solvant et de la cuve
- À nettoyer la cuve
- À mesurer la concentration de l'inconnue
- À choisir la longueur d'onde
> Le blanc se fait avec la cuve remplie de solvant.

? La courbe d'étalonnage A = f(C) est :
+ une droite passant par l'origine
- une parabole
- une exponentielle décroissante
- une droite horizontale
> C'est la signature de la proportionnalité.

? Comment tient-on une cuve de spectrophotomètre ?
+ Par les faces dépolies (rugueuses)
- Par les faces lisses
- Par le haut avec les doigts dedans
- Peu importe
> Les traces de doigts sur les faces lisses faussent l'absorbance.

? Un dosage par étalonnage est :
+ non destructif
- destructif, comme un titrage
- impossible sans burette
- toujours colorimétrique
> On mesure seulement une grandeur physique, sans consommer l'espèce.

? Lors d'un suivi cinétique, la vitesse de disparition d'un réactif :
- augmente au cours du temps
+ diminue au cours du temps
- reste constante
- est nulle au début
> Les réactifs s'épuisent, donc la réaction ralentit.

? Quel facteur n'est PAS un facteur cinétique ?
- La température
- La concentration des réactifs
- Un catalyseur
+ La couleur du bécher
> Température, concentration et catalyseur modifient la vitesse.

? Pour une loi de vitesse d'ordre 1, quelle courbe est une droite ?
- [R] en fonction de t
+ ln[R] en fonction de t
- 1/[R] en fonction de t
- [R]² en fonction de t
> $[R] = [R]_0 e^{-kt}$, donc $\ln[R] = \ln[R]_0 - kt$.

## Flashcards

Loi de Beer-Lambert :: $A = \varepsilon \ell C = kC$
Longueur d'onde de travail :: Celle du maximum d'absorption
Couleur absorbée :: La complémentaire de la couleur perçue
Le blanc :: Mesure avec le solvant seul, pour retirer son absorbance
Loi de Kohlrausch (un seul soluté) :: $\sigma = kC$
Temps de demi-réaction :: Durée pour atteindre la moitié de l'avancement final
Facteurs cinétiques :: Température, concentration, catalyseur
Ordre 1 :: $[R] = [R]_0 e^{-kt}$ ; ln[R] est une droite en fonction de t

## TP

### TP 1 — Dosage spectrophotométrique d'un colorant (type ECE)
Type : ECE
Durée : 45 min
Problème : Quelle est la concentration en colorant bleu (E133) d'une boisson ?
Objectif : Préparer une gamme d'étalons, tracer la droite d'étalonnage, en déduire la concentration de la boisson.

#### Matériel
- Solution mère de colorant E133 de concentration connue
- Pipettes graduées ou jaugées, fioles jaugées de 50 mL, eau distillée
- Spectrophotomètre, cuves, papier absorbant
- La boisson à doser, ordinateur avec tableur ou Python

#### Étapes
1. Calculer les volumes de solution mère pour 5 étalons (par dilution).
2. Préparer les étalons dans des fioles jaugées.
3. Tracer ou lire le spectre : choisir $\lambda_{\text{max}}$ (environ 630 nm pour le bleu E133).
4. Faire le blanc avec une cuve d'eau distillée.
5. **Appeler l'examinateur** pour présenter la gamme et le réglage.
6. Mesurer A pour chaque étalon, du moins au plus concentré, puis pour la boisson.
7. Tracer A = f(C), modéliser par une droite passant par l'origine, calculer la concentration de la boisson.

#### Pièges à éviter
- Oublier le blanc, ou le faire avec la boisson.
- Laisser des bulles ou des traces de doigts sur la cuve.
- Utiliser une absorbance hors de la gamme des étalons.

#### Correction
Les points sont alignés avec l'origine : Beer-Lambert est vérifiée. Avec $A = k \times C$ et l'absorbance de la boisson, on trouve $C = A/k$. On compare ensuite à la dose journalière admissible pour conclure (par exemple : combien de verres faudrait-il boire pour l'atteindre ?).

#### Sujets similaires
##### Sujet A — Deux colorants
La boisson est verte (bleu + jaune). Comment doser le bleu seul ?
Pistes : Se placer à $\lambda_{\text{max}}$ du bleu (≈ 630 nm), où le jaune n'absorbe presque pas.

##### Sujet B — Étalonnage conductimétrique
Doser le chlorure de sodium d'une eau avec une gamme d'étalons et un conductimètre.
Pistes : Étalonner le conductimètre, mesurer σ du moins au plus concentré, tracer σ = f(C), lire C de l'eau (diluer si besoin).

### TP 2 — Suivi cinétique par spectrophotométrie (type ECE)
Type : ECE
Durée : 45 min
Problème : Comment évolue la vitesse d'une réaction au cours du temps ?
Objectif : Suivre l'oxydation des ions iodure par l'eau oxygénée grâce à la couleur du diiode formé.

#### Matériel
- Solutions d'iodure de potassium, d'eau oxygénée et d'acide sulfurique dilué
- Pipettes jaugées, bécher, chronomètre
- Spectrophotomètre réglé vers 470 nm (diiode), cuves
- Tableur ou Python

#### Étapes
1. Faire le blanc avec la solution d'iodure acidifiée.
2. Mélanger rapidement les réactifs, déclencher le chronomètre, remplir la cuve.
3. **Appeler l'examinateur** au début des mesures.
4. Relever A toutes les 30 s pendant une quinzaine de minutes.
5. Tracer A = f(t) ; déterminer $A_{finale}$ puis $t_{1/2}$.
6. Commenter l'évolution de la vitesse (pente de la courbe).

#### Pièges à éviter
- Perdre du temps entre le mélange et la première mesure.
- Faire le blanc avec de l'eau oxygénée déjà mélangée à l'iodure.
- Conclure sur la vitesse sans tracer de tangentes.

#### Correction
La courbe monte vite au début puis tend vers un palier : la vitesse diminue car les réactifs s'épuisent. $t_{1/2}$ se lit à $A = A_{finale}/2$. En chauffant ou en concentrant les réactifs, $t_{1/2}$ diminue.

#### Sujets similaires
##### Sujet A — Influence de la température
Refaire le suivi au bain-marie à 40 °C. Que prévoir ?
Pistes : Réaction plus rapide, palier atteint plus tôt, $t_{1/2}$ plus petit (la température est un facteur cinétique).

##### Sujet B — Vérifier l'ordre 1
Comment montrer, avec les mesures, que la loi de vitesse est d'ordre 1 ?
Pistes : Calculer la concentration du réactif restant, tracer ln[R] = f(t) : si c'est une droite, l'ordre est 1.
