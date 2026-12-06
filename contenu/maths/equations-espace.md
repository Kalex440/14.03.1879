titre: Représentations paramétriques et équations cartésiennes
niveau: Terminale
résumé: Représentation paramétrique d'une droite, équation cartésienne d'un plan, intersections et projeté orthogonal.
---
## Cours

### 1. Représentation paramétrique d'une droite

La droite $d$ passant par $A(x_A ; y_A ; z_A)$ et de vecteur directeur $\vec{u}(a ; b ; c)$ admet la **représentation paramétrique** :

$$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases} \quad t \in \mathbb{R}$$

Image : $t$ est le **temps**. À $t = 0$, on est en $A$ ; à chaque seconde, on avance de $\vec{u}$.

> 💡 On lit directement un point (les constantes) et un vecteur directeur (les coefficients de $t$). Une même droite a une infinité de représentations paramétriques.

### 2. Équation cartésienne d'un plan

Un plan de vecteur normal $\vec{n}(a ; b ; c)$ a une équation de la forme :

$$ax + by + cz + d = 0$$

Réciproquement, l'ensemble des points vérifiant $ax + by + cz + d = 0$ (avec $a, b, c$ non tous nuls) est un plan de vecteur normal $\vec{n}(a ; b ; c)$.

**Méthode** pour trouver l'équation du plan passant par $A$ et de vecteur normal $\vec{n}(a ; b ; c)$ : on écrit $ax + by + cz + d = 0$, puis on remplace par les coordonnées de $A$ pour trouver $d$.

### 3. Positions relatives avec les équations

- **Deux plans** de vecteurs normaux $\vec{n}$ et $\vec{n'}$ : parallèles si $\vec{n}$ et $\vec{n'}$ sont colinéaires, **perpendiculaires** si $\vec{n}\cdot\vec{n'} = 0$.
- **Une droite** de vecteur directeur $\vec{u}$ et **un plan** de vecteur normal $\vec{n}$ :
  - si $\vec{u}\cdot\vec{n} \neq 0$, la droite coupe le plan en un point ;
  - si $\vec{u}\cdot\vec{n} = 0$, la droite est parallèle au plan (incluse ou strictement parallèle) ;
  - si $\vec{u}$ et $\vec{n}$ sont colinéaires, la droite est **orthogonale** au plan.

### 4. Intersection d'une droite et d'un plan

On **remplace** $x$, $y$, $z$ de la représentation paramétrique dans l'équation du plan : on obtient une équation en $t$. On la résout, puis on remplace $t$ pour avoir le point d'intersection.

### 5. Projeté orthogonal d'un point sur un plan

Pour projeter $M$ sur le plan $\mathcal{P}$ de vecteur normal $\vec{n}$ :

1. on écrit la droite passant par $M$ dirigée par $\vec{n}$ ;
2. on cherche son intersection $H$ avec $\mathcal{P}$ ;
3. la distance de $M$ au plan est $MH$.

### Sujets de bac

- « Donner une représentation paramétrique de la droite $(AB)$ » : point $A$ et vecteur $\overrightarrow{AB}$.
- « Déterminer une équation cartésienne du plan $(ABC)$ » : trouver un vecteur normal (deux produits scalaires nuls), puis $d$.
- « Montrer que la droite $d$ coupe le plan $\mathcal{P}$ et donner les coordonnées du point d'intersection. »
- « Le point $M$ appartient-il à la droite ? » : chercher **un même** $t$ pour les trois équations.

## Exercices

### Exercice 1 — Lire une représentation paramétrique

Durée : 5 min

La droite $d$ a pour représentation paramétrique $\begin{cases} x = 2 - t \\ y = 1 + 3t \\ z = 4t \end{cases}$, $t \in \mathbb{R}$.

1. Donne un point et un vecteur directeur de $d$.
2. Le point $M(0 ; 7 ; 8)$ est-il sur $d$ ?

Correction :

1. $A(2 ; 1 ; 0)$ (pour $t = 0$) et $\vec{u}(-1 ; 3 ; 4)$.
2. $x = 0$ donne $t = 2$ ; alors $y = 1 + 6 = 7$ ✓ et $z = 8$ ✓. Donc $M \in d$.

### Exercice 2 — Écrire une droite

Durée : 5 min

Donne une représentation paramétrique de la droite $(AB)$ avec $A(1 ; -2 ; 3)$ et $B(4 ; 0 ; 1)$.

Correction :

$\overrightarrow{AB}(3 ; 2 ; -2)$, donc $(AB) : \begin{cases} x = 1 + 3t \\ y = -2 + 2t \\ z = 3 - 2t \end{cases}$, $t \in \mathbb{R}$.

### Exercice 3 — Équation d'un plan

Durée : 10 min

Détermine une équation cartésienne du plan $\mathcal{P}$ passant par $A(1 ; 2 ; -1)$ et de vecteur normal $\vec{n}(2 ; -1 ; 3)$.

Indice : Écris $2x - y + 3z + d = 0$ et remplace par les coordonnées de $A$.

Correction :

$\mathcal{P} : 2x - y + 3z + d = 0$. Comme $A \in \mathcal{P}$ : $2 - 2 - 3 + d = 0$, donc $d = 3$.

$\mathcal{P} : 2x - y + 3z + 3 = 0$.

### Exercice 4 — Intersection droite-plan

Durée : 15 min

Soit $\mathcal{P} : x + 2y - z - 4 = 0$ et $d : \begin{cases} x = 1 + t \\ y = 2t \\ z = 3 - t \end{cases}$, $t \in \mathbb{R}$.

1. Montre que $d$ coupe $\mathcal{P}$.
2. Détermine le point d'intersection.

Correction :

1. $\vec{u}(1 ; 2 ; -1)$ et $\vec{n}(1 ; 2 ; -1)$ sont égaux, donc colinéaires : $d$ est orthogonale à $\mathcal{P}$, donc elle le coupe.
2. On remplace : $(1 + t) + 2(2t) - (3 - t) - 4 = 0$, soit $6t - 6 = 0$, donc $t = 1$. Le point d'intersection est $I(2 ; 2 ; 2)$.

### Exercice 5 — Équation du plan (ABC) ⭐

Durée : 20 min

Soit $A(1 ; 0 ; 0)$, $B(0 ; 2 ; 0)$ et $C(0 ; 0 ; 3)$.

1. Cherche un vecteur normal $\vec{n}(a ; b ; c)$ au plan $(ABC)$ en prenant $a = 6$.
2. Déduis-en une équation cartésienne de $(ABC)$.

Indice : Écris $\vec{n}\cdot\overrightarrow{AB} = 0$ et $\vec{n}\cdot\overrightarrow{AC} = 0$.

Correction :

1. $\overrightarrow{AB}(-1 ; 2 ; 0)$ et $\overrightarrow{AC}(-1 ; 0 ; 3)$. On veut $-a + 2b = 0$ et $-a + 3c = 0$. Avec $a = 6$ : $b = 3$ et $c = 2$. Donc $\vec{n}(6 ; 3 ; 2)$.
2. $6x + 3y + 2z + d = 0$ et $A \in (ABC)$ : $6 + d = 0$, donc $d = -6$. $(ABC) : 6x + 3y + 2z - 6 = 0$. (Vérification avec $B$ : $6 - 6 = 0$ ✓, avec $C$ : $6 - 6 = 0$ ✓.)

### Exercice 6 — Distance d'un point à un plan ⭐

Durée : 20 min

Soit $\mathcal{P} : x + y + z - 3 = 0$ et $M(3 ; 3 ; 3)$.

1. Donne une représentation paramétrique de la droite $\Delta$ passant par $M$ et orthogonale à $\mathcal{P}$.
2. Déduis-en le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$, puis la distance de $M$ à $\mathcal{P}$.

Correction :

1. $\vec{n}(1 ; 1 ; 1)$ dirige $\Delta$ : $\begin{cases} x = 3 + t \\ y = 3 + t \\ z = 3 + t \end{cases}$, $t \in \mathbb{R}$.
2. $3(3 + t) - 3 = 0$ donne $t = -2$, donc $H(1 ; 1 ; 1)$. $\overrightarrow{MH}(-2 ; -2 ; -2)$ et $MH = \sqrt{12} = 2\sqrt{3}$.

## QCM

? La droite $\begin{cases} x = 1 + 2t \\ y = -t \\ z = 3 \end{cases}$ a pour vecteur directeur :
+ $(2 ; -1 ; 0)$
- $(1 ; 0 ; 3)$
- $(2 ; -1 ; 3)$
> Ce sont les coefficients de $t$. Pour $z$, le coefficient de $t$ est $0$.

? Le plan $3x - y + 2z - 5 = 0$ a pour vecteur normal :
- $(3 ; -1 ; -5)$
+ $(3 ; -1 ; 2)$
- $(-1 ; 2 ; -5)$
> Les coefficients de $x$, $y$, $z$ donnent un vecteur normal.

? Le point $A(1 ; 1 ; 1)$ appartient-il au plan $x + y - 2z = 0$ ?
+ oui
- non
> $1 + 1 - 2 = 0$ ✓.

? Une droite de vecteur directeur $\vec{u}$ est parallèle au plan de vecteur normal $\vec{n}$ si :
+ $\vec{u}\cdot\vec{n} = 0$
- $\vec{u}$ et $\vec{n}$ sont colinéaires
- $\vec{u}\cdot\vec{n} = 1$
> Si $\vec{u}$ est orthogonal au vecteur normal, la droite « glisse » parallèlement au plan.

? Deux plans de vecteurs normaux $\vec{n}(1 ; 2 ; 3)$ et $\vec{n'}(2 ; 4 ; 6)$ sont :
+ parallèles
- perpendiculaires
- sécants non perpendiculaires
> $\vec{n'} = 2\vec{n}$ : les vecteurs normaux sont colinéaires.

? Deux plans de vecteurs normaux $\vec{n}(1 ; 1 ; 0)$ et $\vec{n'}(1 ; -1 ; 5)$ sont :
- parallèles
+ perpendiculaires
- confondus
> $\vec{n}\cdot\vec{n'} = 1 - 1 + 0 = 0$.

? Pour trouver l'intersection d'une droite et d'un plan, on :
+ remplace $x$, $y$, $z$ de la droite dans l'équation du plan
- additionne les équations
- calcule un produit scalaire
> On obtient une équation d'inconnue $t$.

? Pour savoir si $M$ est sur une droite donnée par une représentation paramétrique, il faut :
- qu'une seule équation donne un $t$
+ trouver le même $t$ dans les trois équations
- que $t = 0$
> Un même instant $t$ doit donner les trois coordonnées.

? Une équation cartésienne du plan de vecteur normal $\vec{n}(1 ; 0 ; 0)$ passant par $A(5 ; 2 ; 7)$ est :
+ $x - 5 = 0$
- $x + y + z = 14$
- $y = 2$
> $x + d = 0$ et $5 + d = 0$ donc $d = -5$.

? Une droite de l'espace admet :
- une seule représentation paramétrique
+ une infinité de représentations paramétriques
- deux représentations paramétriques
> On peut changer de point de départ et de vecteur directeur (multiplié par un réel non nul).

## Flashcards

Représentation paramétrique de la droite par $A$, de vecteur $\vec{u}(a;b;c)$ :: $x = x_A + at$, $y = y_A + bt$, $z = z_A + ct$, $t \in \mathbb{R}$
Équation cartésienne d'un plan de vecteur normal $\vec{n}(a;b;c)$ :: $ax + by + cz + d = 0$
Trouver $d$ dans l'équation d'un plan :: Remplacer par les coordonnées d'un point du plan
Plans parallèles :: Vecteurs normaux colinéaires
Plans perpendiculaires :: Vecteurs normaux orthogonaux
Droite parallèle à un plan :: $\vec{u}\cdot\vec{n} = 0$
Droite orthogonale à un plan :: $\vec{u}$ et $\vec{n}$ colinéaires
Intersection droite-plan :: On remplace la paramétrique dans l'équation, on trouve $t$
Distance d'un point $M$ à un plan :: $MH$ avec $H$ projeté orthogonal (droite par $M$ dirigée par $\vec{n}$)

## Textes à trous

### Droite

Dans une représentation [[paramétrique]] de droite, les constantes donnent un [[point]] et les coefficients de $t$ donnent un vecteur [[directeur]].

### Plan

Dans l'équation [[cartésienne]] $ax + by + cz + d = 0$, le vecteur de coordonnées $(a ; b ; c)$ est un vecteur [[normal]] au plan. Pour trouver $d$, on remplace par les coordonnées d'un [[point]] du plan.

### Intersection

Pour trouver l'intersection d'une droite et d'un plan, on [[remplace]] $x$, $y$ et $z$ dans l'équation du plan. On obtient une équation en [[t]], qu'on résout.

### Projeté orthogonal

Pour projeter $M$ sur un plan, on trace la droite passant par $M$ et dirigée par le vecteur [[normal]]. Son intersection avec le plan est le [[projeté]] orthogonal $H$. La [[distance]] de $M$ au plan vaut $MH$.

## Feynman

### Équation d'un plan
Mots : vecteur normal ; produit scalaire nul ; ax+by+cz+d / équation cartésienne ; remplacer un point ; trouver d
Aide : Explique d'où vient l'équation $ax+by+cz+d=0$ à partir de $\overrightarrow{AM}\cdot\vec{n} = 0$.
