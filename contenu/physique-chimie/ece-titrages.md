titre: ECE · Les titrages
niveau: Terminale
résumé: Titrages colorimétrique, pH-métrique et conductimétrique : repérer l'équivalence et calculer une concentration.
---
## Cours

### 1. Le principe

Un **titrage** sert à déterminer la concentration d'une espèce (le **titré**) en la faisant réagir avec une solution de concentration connue (le **titrant**, dans la burette).

La réaction support doit être **rapide**, **totale** et **unique**.

À l'**équivalence**, les réactifs ont été introduits dans les **proportions stœchiométriques** : ils sont tous les deux entièrement consommés.

Pour la réaction $a\,\text{A} + b\,\text{B} \rightarrow \dots$ (A titré, B titrant) :

$$\frac{n_A}{a} = \frac{n_{B,\text{éq}}}{b} \quad\text{soit}\quad \frac{C_A \times V_A}{a} = \frac{C_B \times V_E}{b}$$

> 💡 Si les coefficients valent 1 : $C_A \times V_A = C_B \times V_E$.

### 2. Le montage (commun aux trois titrages)

- **Burette** rincée avec le titrant, remplie, **zéro ajusté** (bas du ménisque), sans bulle sous le robinet.
- **Prise d'essai** $V_A$ prélevée à la **pipette jaugée**, versée dans un bécher.
- **Agitateur magnétique** avec barreau aimanté.
- On ajoute souvent de l'**eau distillée** dans le bécher pour immerger la sonde : ça ne change pas $n_A$, donc pas $V_E$.

### 3. Repérer l'équivalence

| Titrage | Ce qu'on suit | Comment trouver $V_E$ |
|---|---|---|
| **Colorimétrique** | la couleur du mélange | au **changement de couleur persistant** (goutte à goutte près de l'équivalence) |
| **pH-métrique** | le pH | **saut de pH** : méthode des **tangentes parallèles**, ou **maximum de la dérivée** $\frac{d\text{pH}}{dV}$ |
| **Conductimétrique** | la conductivité $\sigma$ | **intersection des deux droites** de la courbe $\sigma = f(V)$ |

**Astuces :**
- Colorimétrique : faire d'abord un **titrage rapide** (mL par mL) pour encadrer $V_E$, puis un **titrage précis** goutte à goutte autour.
- pH-métrique : **étalonner le pH-mètre** avec deux solutions tampons (pH 4 et 7, ou 7 et 10). Resserrer les ajouts (0,2 mL) près du saut.
- Conductimétrique : ajouter beaucoup d'eau dans le bécher pour que la dilution soit négligeable : les portions de courbe restent des **droites**.
- Pour un indicateur coloré, sa **zone de virage** doit contenir le **pH à l'équivalence**.

### 4. Expliquer l'allure d'une courbe de conductimétrie

La conductivité suit la **loi de Kohlrausch** : $\sigma = \sum \lambda_i [X_i]$. On regarde quels ions **disparaissent**, **apparaissent** ou **s'accumulent** avant et après l'équivalence, et leur conductivité molaire ionique $\lambda$ (les ions $\text{H}_3\text{O}^+$ et $\text{HO}^-$ conduisent beaucoup plus que les autres).

Exemple (acide chlorhydrique titré par la soude) : avant l'équivalence, $\text{H}_3\text{O}^+$ (très conducteur) est remplacé par $\text{Na}^+$ (peu conducteur) : $\sigma$ **diminue**. Après, on ajoute $\text{Na}^+$ et $\text{HO}^-$ en excès : $\sigma$ **augmente**.

### 5. Les vidéos e-profs

- [Titrage conductimétrique et dilution, ECE « Ammoniaque »](https://www.youtube.com/watch?v=Yh5BcNMfGxA)
- [Titrage colorimétrique de l'eau de Javel, ECE « Nettoyage des légumes »](https://www.youtube.com/watch?v=dd5ubqxXIvg)
- [Titrages colorimétrique et pH-métrique, ECE « Poissons de rivière »](https://www.youtube.com/watch?v=dBmolrc52go)
- [Titrage pH-métrique : rédiger le protocole, ECE « Atocas »](https://www.youtube.com/watch?v=jDzCHxziR28)
- [Titrage conductimétrique, ECE « Chlorure de magnésium »](https://www.youtube.com/watch?v=rJCEeXTYsoc)
- [Titrage colorimétrique et Python, ECE « Titrage au curcuma »](https://www.youtube.com/watch?v=eszvntG0ScI)

## Exercices

### Exercice 1 — Le vinaigre

On titre $V_A = 10{,}0$ mL de vinaigre dilué 10 fois par de la soude à $C_B = 0{,}100$ mol/L. L'équivalence est obtenue pour $V_E = 13{,}2$ mL. Réaction : $\text{CH}_3\text{COOH} + \text{HO}^- \rightarrow \text{CH}_3\text{COO}^- + \text{H}_2\text{O}$. Calcule la concentration du vinaigre commercial.

Correction :

Coefficients 1 : $C_A = \frac{C_B \times V_E}{V_A} = \frac{0{,}100 \times 13{,}2}{10{,}0} = 0{,}132$ mol/L (solution diluée).

Vinaigre commercial (dilué 10 fois) : $C = 10 \times 0{,}132 = 1{,}32$ mol/L.

### Exercice 2 — Coefficients différents

On titre $V_A = 20{,}0$ mL de diiode $\text{I}_2$ par du thiosulfate $\text{S}_2\text{O}_3^{2-}$ à $C_B = 5{,}0 \times 10^{-2}$ mol/L. Réaction : $\text{I}_2 + 2\,\text{S}_2\text{O}_3^{2-} \rightarrow 2\,\text{I}^- + \text{S}_4\text{O}_6^{2-}$. $V_E = 16{,}0$ mL. Calcule $[\text{I}_2]$.

Correction :

$\frac{n(\text{I}_2)}{1} = \frac{n(\text{S}_2\text{O}_3^{2-})_{\text{éq}}}{2}$, donc $C_A = \frac{C_B \times V_E}{2 \times V_A} = \frac{5{,}0 \times 10^{-2} \times 16{,}0}{2 \times 20{,}0} = 2{,}0 \times 10^{-2}$ mol/L.

### Exercice 3 — Choisir l'indicateur

À l'équivalence du titrage de l'acide éthanoïque par la soude, le pH vaut 8,7. Choisir entre : hélianthine (3,1–4,4), BBT (6,0–7,6), phénolphtaléine (8,2–10,0).

Correction :

La zone de virage doit contenir le pH à l'équivalence : **phénolphtaléine** (8,2–10,0).

## QCM

? À l'équivalence d'un titrage :
- le titré est en excès
+ les réactifs ont été introduits dans les proportions stœchiométriques
- le pH vaut toujours 7
- la conductivité est toujours nulle
> À l'équivalence, titré et titrant sont entièrement consommés.

? La réaction support d'un titrage doit être :
+ rapide
+ totale
+ unique
- lente
> Rapide, totale, unique : les trois conditions.

? Avec quoi rince-t-on la burette avant de la remplir ?
- Eau distillée seulement
+ La solution titrante
- La solution titrée
- Rien
> Comme une pipette : on la rince avec la solution qu'elle va contenir.

? On ajoute 50 mL d'eau dans le bécher avant un titrage pH-métrique. Le volume équivalent :
- augmente
- diminue
+ ne change pas
- devient impossible à mesurer
> L'eau ne change pas la quantité de titré : $V_E$ est le même.

? Dans un titrage pH-métrique, $V_E$ se lit :
+ au maximum de la dérivée dpH/dV
+ avec la méthode des tangentes parallèles
- au début de la courbe
- quand pH = 7 dans tous les cas
> Le saut de pH se repère par les tangentes ou la dérivée.

? Dans un titrage conductimétrique, $V_E$ est :
- le volume où la conductivité est maximale
+ l'abscisse du point d'intersection des deux droites
- le volume où la conductivité est nulle
- toujours 10 mL
> La courbe est formée de deux droites qui se coupent à l'équivalence.

? Pourquoi dilue-t-on fortement le mélange dans un titrage conductimétrique ?
- Pour accélérer la réaction
+ Pour que les portions de courbe soient des droites
- Pour changer la couleur
- Pour économiser le titrant
> Si le volume total varie peu, $\sigma$ varie linéairement avec V.

? Avant un titrage pH-métrique, il faut :
+ étalonner le pH-mètre avec des solutions tampons
- étalonner avec de l'eau du robinet
- chauffer la solution
- rincer la sonde avec la solution titrante
> Étalonnage avec deux tampons (pH 7 puis 4 ou 10).

? $C_B = 0{,}020$ mol/L, $V_E = 15{,}0$ mL, $V_A = 10{,}0$ mL, coefficients 1. $C_A$ vaut :
+ 0,030 mol/L
- 0,013 mol/L
- 0,30 mol/L
- 3,0 mol/L
> $C_A = 0{,}020 \times 15{,}0 / 10{,}0 = 0{,}030$ mol/L.

? Pour un titrage colorimétrique précis, on commence par :
+ un titrage rapide pour encadrer $V_E$
- verser toute la burette d'un coup
- ajouter l'indicateur après l'équivalence
- chauffer
> Le titrage rapide permet ensuite de faire un titrage goutte à goutte autour de $V_E$.

? Les ions qui conduisent le mieux le courant sont :
+ $\text{H}_3\text{O}^+$ et $\text{HO}^-$
- $\text{Na}^+$ et $\text{Cl}^-$
- les molécules d'eau
- tous les ions de la même façon
> Leurs conductivités molaires ioniques sont bien plus grandes.

## Flashcards

Équivalence :: Réactifs introduits dans les proportions stœchiométriques
Relation à l'équivalence (aA + bB) :: $C_A V_A / a = C_B V_E / b$
Repérage colorimétrique :: Changement de couleur persistant
Repérage pH-métrique :: Saut de pH : tangentes parallèles ou maximum de dpH/dV
Repérage conductimétrique :: Intersection des deux droites σ = f(V)
Loi de Kohlrausch :: $\sigma = \sum \lambda_i [X_i]$
Choix d'un indicateur coloré :: Sa zone de virage contient le pH à l'équivalence
Étalonnage du pH-mètre :: Avec deux solutions tampons (pH 7 puis 4 ou 10)

## TP

### TP 1 — Titrage colorimétrique du vinaigre (type ECE)
Type : ECE
Durée : 40 min
Problème : Le vinaigre a-t-il bien le degré d'acidité indiqué sur l'étiquette ?
Objectif : Diluer le vinaigre, le titrer par la soude en présence de phénolphtaléine, puis comparer à l'étiquette.

#### Matériel
- Vinaigre dilué 10 fois (ou à diluer), soude à 0,100 mol/L
- Burette de 25 mL, pipette jaugée de 10 mL, poire
- Bécher, agitateur magnétique et barreau, eau distillée
- Phénolphtaléine, lunettes et gants

#### Étapes
1. Rincer puis remplir la burette avec la soude ; ajuster le zéro.
2. Prélever 10,0 mL de vinaigre dilué à la pipette jaugée, les verser dans le bécher, ajouter 2 gouttes de phénolphtaléine et un peu d'eau.
3. Faire un titrage rapide (mL par mL) pour encadrer $V_E$.
4. **Appeler l'examinateur** pour présenter le montage et l'encadrement.
5. Refaire un titrage précis : goutte à goutte à partir de $V_E - 2$ mL, jusqu'à la teinte rose pâle persistante.
6. Calculer la concentration du vinaigre commercial et son degré d'acidité.
7. Comparer à l'étiquette avec un z-score.

#### Pièges à éviter
- Lire la burette avec l'œil au-dessus ou au-dessous du ménisque.
- Dépasser l'équivalence par manque de goutte à goutte.
- Oublier de multiplier par le facteur de dilution.

#### Correction
Avec $V_E = 13{,}2$ mL : $C = 1{,}32$ mol/L pour le vinaigre commercial. Avec $M(\text{CH}_3\text{COOH}) = 60{,}0$ g/mol, cela fait 79 g d'acide par litre. 100 g de vinaigre occupent environ 99 mL (masse volumique ≈ 1,01 g/mL) et contiennent donc 7,8 g d'acide : un degré d'acidité d'environ 7,8°, proche d'une étiquette à 8°.

#### Sujets similaires
##### Sujet A — Titrage pH-métrique
Même vinaigre, mais titré avec un pH-mètre. Comment obtenir $V_E$ ?
Pistes : Étalonner le pH-mètre, relever le pH tous les 1 mL puis tous les 0,2 mL près du saut, tracer pH = f(V) et utiliser les tangentes ou la dérivée.

##### Sujet B — Titrage conductimétrique
On titre de l'acide chlorhydrique par la soude en suivant σ. Prévoir l'allure de la courbe.
Pistes : σ diminue avant l'équivalence ($\text{H}_3\text{O}^+$ remplacé par $\text{Na}^+$, moins conducteur), puis augmente après (excès de $\text{Na}^+$ et $\text{HO}^-$).

### TP 2 — Titrage conductimétrique d'un sérum physiologique (type ECE)
Type : ECE
Durée : 40 min
Problème : Le sérum physiologique contient-il bien 0,9 % de chlorure de sodium ?
Objectif : Titrer les ions chlorure par les ions argent en suivant la conductivité.

#### Matériel
- Sérum physiologique, nitrate d'argent à $5{,}0 \times 10^{-2}$ mol/L
- Burette de 25 mL, pipette jaugée de 5 mL, poire, grand bécher
- Conductimètre étalonné, agitateur magnétique
- Eau distillée (environ 150 mL), lunettes et gants (le nitrate d'argent tache)

#### Étapes
1. Prélever 5,0 mL de sérum, les verser dans le grand bécher, ajouter environ 150 mL d'eau distillée.
2. Plonger la cellule du conductimètre, mettre l'agitation.
3. **Appeler l'examinateur** pour vérifier le montage.
4. Verser le nitrate d'argent mL par mL, en notant σ à chaque ajout, jusqu'à environ 25 mL.
5. Tracer σ = f(V), modéliser par deux droites, lire $V_E$ à l'intersection.
6. Calculer $[\text{Cl}^-]$, puis le pourcentage massique de NaCl.

#### Pièges à éviter
- Ne pas diluer : les portions de courbe ne sont plus des droites.
- Oublier que le nitrate d'argent est dangereux pour l'environnement : bidon de récupération.
- Mesurer σ avant d'attendre que la valeur se stabilise.

#### Correction
Réaction : $\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}(s)$. Avant l'équivalence, $\text{Cl}^-$ est remplacé par $\text{NO}_3^-$ (un peu moins conducteur) : σ diminue légèrement. Après, $\text{Ag}^+$ et $\text{NO}_3^-$ s'accumulent : σ augmente. Pour 0,9 % ($[\text{Cl}^-] \approx 0{,}154$ mol/L), on attend $V_E = \frac{0{,}154 \times 5{,}0}{5{,}0 \times 10^{-2}} \approx 15{,}4$ mL. Calcul inverse : $[\text{Cl}^-] = \frac{C_{\text{Ag}^+} \times V_E}{V_A}$, puis $C_m(\text{NaCl}) = [\text{Cl}^-] \times 58{,}5$ g/L, soit 9,0 g/L pour 0,9 %.

#### Sujets similaires
##### Sujet A — Le choix de la prise d'essai
Pourquoi le sujet impose-t-il une prise d'essai de 5,0 mL et pas 10,0 mL ?
Pistes : Avec 10,0 mL, $V_E$ vaudrait environ 31 mL : plus que la burette de 25 mL. Avec 5,0 mL, $V_E$ ≈ 15 mL, au milieu de la burette.

##### Sujet B — Le dosage d'un engrais
Titrer les ions sulfate d'un engrais par le chlorure de baryum en suivant σ.
Pistes : Même méthode : forte dilution, σ = f(V), intersection des droites, puis relation à l'équivalence avec les coefficients de $\text{Ba}^{2+} + \text{SO}_4^{2-} \rightarrow \text{BaSO}_4$.
