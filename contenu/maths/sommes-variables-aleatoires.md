titre: Sommes de variables aléatoires
niveau: Terminale
résumé: Linéarité de l'espérance, variance d'une somme de variables indépendantes, échantillons et moyenne d'un échantillon.
---
## Cours

### 1. Rappels

Pour une variable aléatoire $X$ qui prend les valeurs $x_1, \ldots, x_n$ avec les probabilités $p_1, \ldots, p_n$ :

- **Espérance** (moyenne à long terme) : $E(X) = \sum x_i p_i$.
- **Variance** (dispersion) : $V(X) = E\big((X - E(X))^2\big) = E(X^2) - E(X)^2$.
- **Écart type** : $\sigma(X) = \sqrt{V(X)}$.

### 2. Transformation affine

Pour des réels $a$ et $b$ :

$$E(aX + b) = aE(X) + b \qquad V(aX + b) = a^2 V(X)$$

> 💡 Ajouter une constante $b$ décale tout, mais **ne change pas la dispersion**. Multiplier par $a$ multiplie la variance par $a^2$ (et l'écart type par $\lvert a \rvert$).

### 3. Somme de deux variables aléatoires

**Linéarité de l'espérance** (toujours vraie) :

$$E(X + Y) = E(X) + E(Y)$$

**Variance d'une somme** (seulement si $X$ et $Y$ sont **indépendantes**) :

$$V(X + Y) = V(X) + V(Y)$$

> 💡 Attention : les variances s'additionnent, **pas les écarts types**. Et même pour $X - Y$ (indépendantes) : $V(X - Y) = V(X) + V(Y)$.

### 4. Application : la loi binomiale

Si $X$ suit $\mathcal{B}(n ; p)$, alors $X = X_1 + X_2 + \cdots + X_n$ où les $X_i$ sont des variables de Bernoulli de paramètre $p$, indépendantes. Donc :

- $E(X) = p + p + \cdots + p = np$ ;
- $V(X) = p(1-p) + \cdots + p(1-p) = np(1-p)$.

C'est la **démonstration** des formules de la loi binomiale.

### 5. Échantillons

Un **échantillon de taille $n$** de la loi de $X$ est une liste $(X_1, \ldots, X_n)$ de variables **indépendantes** qui suivent toutes la même loi que $X$.

- **Somme** : $S_n = X_1 + \cdots + X_n$ avec $E(S_n) = nE(X)$ et $V(S_n) = nV(X)$.
- **Moyenne** : $M_n = \frac{S_n}{n}$ avec :

$$E(M_n) = E(X) \qquad V(M_n) = \frac{V(X)}{n} \qquad \sigma(M_n) = \frac{\sigma(X)}{\sqrt{n}}$$

> 💡 La moyenne d'un grand échantillon a la **même espérance** que $X$ mais elle est **beaucoup moins dispersée** : plus $n$ est grand, plus $M_n$ est proche de $E(X)$.

### Sujets de bac

- « Calculer $E(X + Y)$ et $V(X + Y)$ en justifiant l'indépendance. »
- « Un joueur joue $n$ parties indépendantes ; calculer l'espérance et la variance du gain total. »
- « Calculer l'espérance et la variance de la moyenne $M_n$ d'un échantillon. »

## Exercices

### Exercice 1 — Transformation affine

Durée : 10 min

$X$ a pour espérance 4 et pour variance 9. On pose $Y = 2X - 3$.

1. Calcule $E(Y)$.
2. Calcule $V(Y)$ et $\sigma(Y)$.

Correction :

1. $E(Y) = 2 \times 4 - 3 = 5$.
2. $V(Y) = 2^2 \times 9 = 36$ et $\sigma(Y) = 6$.

### Exercice 2 — Deux dés

Durée : 15 min

On lance deux dés équilibrés indépendants, de résultats $X$ et $Y$. On admet que $E(X) = 3{,}5$ et $V(X) = \frac{35}{12}$.

1. Calcule l'espérance de la somme $S = X + Y$.
2. Calcule la variance de $S$.

Correction :

1. Par linéarité : $E(S) = 3{,}5 + 3{,}5 = 7$.
2. $X$ et $Y$ sont indépendantes : $V(S) = \frac{35}{12} + \frac{35}{12} = \frac{35}{6} \approx 5{,}83$.

### Exercice 3 — Un jeu répété

Durée : 15 min

À un jeu, le gain $G$ (en €) d'une partie vaut $-2$ avec probabilité $0{,}7$ et $5$ avec probabilité $0{,}3$.

1. Calcule $E(G)$ et $V(G)$.
2. On joue 100 parties indépendantes. Calcule l'espérance et l'écart type du gain total $S$.

Indice : $V(G) = E(G^2) - E(G)^2$.

Correction :

1. $E(G) = -2 \times 0{,}7 + 5 \times 0{,}3 = 0{,}1$. $E(G^2) = 4 \times 0{,}7 + 25 \times 0{,}3 = 10{,}3$, donc $V(G) = 10{,}3 - 0{,}01 = 10{,}29$.
2. $E(S) = 100 \times 0{,}1 = 10$ €. $V(S) = 100 \times 10{,}29 = 1029$, donc $\sigma(S) = \sqrt{1029} \approx 32{,}1$ €.

### Exercice 4 — Moyenne d'un échantillon

Durée : 10 min

La masse $X$ d'un paquet de pâtes (en g) a pour espérance 500 et pour écart type 8. On prélève un échantillon de 64 paquets et on note $M$ leur masse moyenne.

1. Calcule $E(M)$.
2. Calcule $\sigma(M)$.

Correction :

1. $E(M) = 500$ g.
2. $\sigma(M) = \frac{8}{\sqrt{64}} = 1$ g. La moyenne de 64 paquets varie beaucoup moins qu'un paquet seul.

### Exercice 5 — Démontrer $E = np$ ⭐

Durée : 10 min

On lance 30 fois une pièce truquée qui tombe sur pile avec probabilité $0{,}6$. On note $X_i = 1$ si le $i$-ème lancer donne pile, $0$ sinon, et $X = X_1 + \cdots + X_{30}$.

1. Quelle est la loi de chaque $X_i$ ? Son espérance ? Sa variance ?
2. Déduis-en $E(X)$ et $V(X)$, en justifiant.

Correction :

1. $X_i$ suit la loi de Bernoulli de paramètre $0{,}6$ : $E(X_i) = 0{,}6$ et $V(X_i) = 0{,}6 \times 0{,}4 = 0{,}24$.
2. Par linéarité de l'espérance, $E(X) = 30 \times 0{,}6 = 18$. Les lancers sont indépendants, donc les variances s'additionnent : $V(X) = 30 \times 0{,}24 = 7{,}2$.

## QCM

? $E(X + Y)$ est égal à $E(X) + E(Y)$ :
+ toujours
- seulement si $X$ et $Y$ sont indépendantes
- jamais
> La linéarité de l'espérance est toujours vraie.

? $V(X + Y) = V(X) + V(Y)$ :
- toujours
+ si $X$ et $Y$ sont indépendantes
- jamais
> Pour la variance, il faut l'indépendance.

? $V(3X)$ est égal à :
- $3V(X)$
+ $9V(X)$
- $V(X)$
> $V(aX) = a^2V(X)$.

? $V(X + 5)$ est égal à :
+ $V(X)$
- $V(X) + 5$
- $V(X) + 25$
> Une constante ajoutée ne change pas la dispersion.

? $E(2X - 1)$ avec $E(X) = 3$ vaut :
+ $5$
- $6$
- $3$
> $2 \times 3 - 1 = 5$.

? Si $X$ et $Y$ sont indépendantes, $V(X - Y)$ est égal à :
- $V(X) - V(Y)$
+ $V(X) + V(Y)$
- $0$
> $V(-Y) = (-1)^2V(Y) = V(Y)$, et on additionne.

? La moyenne $M_n$ d'un échantillon de taille $n$ de la loi de $X$ a pour variance :
- $V(X)$
- $nV(X)$
+ $\frac{V(X)}{n}$
> La moyenne est moins dispersée quand $n$ grandit.

? L'écart type de $M_n$ est :
+ $\frac{\sigma(X)}{\sqrt{n}}$
- $\frac{\sigma(X)}{n}$
- $n\sigma(X)$
> On prend la racine de $\frac{V(X)}{n}$.

? La somme $S_n$ d'un échantillon de taille $n$ a pour espérance :
+ $nE(X)$
- $E(X)$
- $\frac{E(X)}{n}$
> Par linéarité de l'espérance.

? Un échantillon de taille $n$ est formé de variables :
+ indépendantes et de même loi
- dépendantes et de même loi
- de lois différentes
> C'est la définition.

## Flashcards

Linéarité de l'espérance :: $E(X + Y) = E(X) + E(Y)$, toujours
Variance d'une somme :: $V(X + Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes
$E(aX + b)$ :: $aE(X) + b$
$V(aX + b)$ :: $a^2V(X)$
Formule de König-Huygens :: $V(X) = E(X^2) - E(X)^2$
Échantillon de taille $n$ :: $n$ variables indépendantes de même loi
Somme $S_n$ d'un échantillon :: $E(S_n) = nE(X)$, $V(S_n) = nV(X)$
Moyenne $M_n$ d'un échantillon :: $E(M_n) = E(X)$, $V(M_n) = \frac{V(X)}{n}$
Démonstration de $E = np$ :: Somme de $n$ variables de Bernoulli d'espérance $p$

## Textes à trous

### Espérance

L'espérance est [[linéaire]] : $E(X + Y) = E(X) + E(Y)$, même si les variables ne sont pas indépendantes. De plus, $E(aX + b) = aE(X) + $ [[b]].

### Variance

Si $X$ et $Y$ sont [[indépendantes]], $V(X + Y) = V(X) + V(Y)$. On additionne les [[variances]], jamais les écarts types.

### Affine

$V(aX + b) = a^2V(X)$ : ajouter une [[constante]] ne change pas la variance.

### Échantillon

La moyenne d'un [[échantillon]] de taille $n$ a la même [[espérance]] que $X$, mais sa variance est divisée par [[n]].

## Feynman

### La moyenne d'un échantillon
Mots : espérance identique / même espérance ; variance divisée par n ; indépendantes ; moins dispersée ; racine de n
Aide : Explique pourquoi la moyenne de 100 lancers de dé est presque toujours proche de 3,5.
