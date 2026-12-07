titre: Orthogonalité et distances dans l'espace
niveau: Terminale
résumé: Produit scalaire dans l'espace, bases orthonormées, norme, vecteur normal à un plan, projeté orthogonal.
---
## Cours

### 1. Produit scalaire dans l'espace

Deux vecteurs de l'espace sont toujours dans un même plan : on définit donc leur **produit scalaire** comme dans le plan.

$$\vec{u} \cdot \vec{v} = \lVert\vec{u}\rVert \times \lVert\vec{v}\rVert \times \cos(\theta)$$

où $\theta$ est l'angle entre les deux vecteurs. Autres formules utiles :

- $\vec{u} \cdot \vec{v} = \frac{1}{2}\left(\lVert\vec{u}+\vec{v}\rVert^2 - \lVert\vec{u}\rVert^2 - \lVert\vec{v}\rVert^2\right)$
- $\vec{u} \cdot \vec{u} = \lVert\vec{u}\rVert^2$

Propriétés : il est **symétrique** ($\vec{u}\cdot\vec{v} = \vec{v}\cdot\vec{u}$) et **bilinéaire** ($\vec{u}\cdot(a\vec{v}+b\vec{w}) = a\,\vec{u}\cdot\vec{v} + b\,\vec{u}\cdot\vec{w}$).

### 2. Dans une base orthonormée

Une base $(\vec{i}, \vec{j}, \vec{k})$ est **orthonormée** si les trois vecteurs sont deux à deux orthogonaux et de norme 1. Alors, pour $\vec{u}(x ; y ; z)$ et $\vec{v}(x' ; y' ; z')$ :

$$\vec{u} \cdot \vec{v} = xx' + yy' + zz'$$

$$\lVert\vec{u}\rVert = \sqrt{x^2 + y^2 + z^2} \qquad AB = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$$

### 3. Orthogonalité

$$\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$$

- Deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux (elles ne se coupent pas forcément !). Elles sont **perpendiculaires** si en plus elles sont sécantes.
- Une droite est **orthogonale à un plan** si elle est orthogonale à **deux droites sécantes** de ce plan.

> 💡 Pour montrer qu'une droite est orthogonale à un plan, il suffit de vérifier **deux** produits scalaires nuls avec deux vecteurs non colinéaires du plan.

### 4. Vecteur normal à un plan

Un **vecteur normal** à un plan $\mathcal{P}$ est un vecteur non nul $\vec{n}$ orthogonal à tous les vecteurs du plan. Si $A \in \mathcal{P}$ :

$$M \in \mathcal{P} \iff \overrightarrow{AM} \cdot \vec{n} = 0$$

Image : le plan est une table, $\vec{n}$ est un pied de table bien droit.

### 5. Projeté orthogonal et distance

Le **projeté orthogonal** d'un point $M$ sur un plan $\mathcal{P}$ (ou sur une droite $d$) est le point $H$ de $\mathcal{P}$ (ou de $d$) tel que $(MH)$ est orthogonale à $\mathcal{P}$ (ou à $d$).

- $H$ est le point de $\mathcal{P}$ **le plus proche** de $M$.
- La **distance** de $M$ au plan est $MH$.

> 💡 Pour trouver $H$ sur un plan de vecteur normal $\vec{n}$ : on écrit que $H$ est sur la droite passant par $M$ dirigée par $\vec{n}$, puis on cherche le paramètre qui place $H$ dans le plan.

### Sujets de bac

- « Montrer que le triangle $ABC$ est rectangle en $A$ » : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 0$.
- « Montrer que $\vec{n}$ est normal au plan $(ABC)$ » : $\vec{n}\cdot\overrightarrow{AB} = 0$ et $\vec{n}\cdot\overrightarrow{AC} = 0$.
- « Calculer la distance du point $M$ au plan » : trouver le projeté orthogonal $H$, puis calculer $MH$.
- « Calculer le volume du tétraèdre » : $V = \frac{1}{3} \times \text{aire de la base} \times \text{hauteur}$, la hauteur étant une distance point-plan.

## Exercices

### Exercice 1 — Produit scalaire et norme

Durée : 5 min

Dans une base orthonormée, $\vec{u}(2 ; -1 ; 3)$ et $\vec{v}(1 ; 4 ; 1)$.

1. Calcule $\vec{u} \cdot \vec{v}$.
2. Calcule $\lVert\vec{u}\rVert$.
3. Les vecteurs sont-ils orthogonaux ?

Correction :

1. $\vec{u} \cdot \vec{v} = 2 \times 1 + (-1) \times 4 + 3 \times 1 = 2 - 4 + 3 = 1$.
2. $\lVert\vec{u}\rVert = \sqrt{4 + 1 + 9} = \sqrt{14}$.
3. Non, car $\vec{u} \cdot \vec{v} = 1 \neq 0$.

### Exercice 2 — Triangle rectangle

Durée : 10 min

Soit $A(1 ; 0 ; 2)$, $B(3 ; 1 ; 0)$ et $C(0 ; 2 ; 2)$. Montre que le triangle $ABC$ est rectangle en $A$, puis calcule son aire.

Indice : L'aire d'un triangle rectangle en $A$ est $\frac{AB \times AC}{2}$.

Correction :

$\overrightarrow{AB}(2 ; 1 ; -2)$ et $\overrightarrow{AC}(-1 ; 2 ; 0)$. $\overrightarrow{AB}\cdot\overrightarrow{AC} = -2 + 2 + 0 = 0$, donc $(AB) \perp (AC)$ et $ABC$ est rectangle en $A$.

$AB = \sqrt{4+1+4} = 3$ et $AC = \sqrt{1+4+0} = \sqrt{5}$. Aire $= \frac{3\sqrt{5}}{2}$.

### Exercice 3 — Vecteur normal

Durée : 15 min

Soit $A(1 ; 0 ; 0)$, $B(0 ; 2 ; 0)$, $C(0 ; 0 ; 3)$ et $\vec{n}(6 ; 3 ; 2)$.

1. Montre que $A$, $B$, $C$ définissent un plan.
2. Montre que $\vec{n}$ est normal au plan $(ABC)$.

Indice : Deux produits scalaires nuls avec deux vecteurs non colinéaires du plan suffisent.

Correction :

1. $\overrightarrow{AB}(-1 ; 2 ; 0)$ et $\overrightarrow{AC}(-1 ; 0 ; 3)$ ne sont pas colinéaires (la 3e coordonnée de $\overrightarrow{AB}$ est nulle, pas celle de $\overrightarrow{AC}$), donc $A$, $B$, $C$ ne sont pas alignés et définissent un plan.
2. $\vec{n}\cdot\overrightarrow{AB} = -6 + 6 + 0 = 0$ et $\vec{n}\cdot\overrightarrow{AC} = -6 + 0 + 6 = 0$. $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan, donc il est normal au plan $(ABC)$.

### Exercice 4 — Calculer un angle

Durée : 10 min

Soit $\vec{u}(1 ; 1 ; 0)$ et $\vec{v}(1 ; 0 ; 1)$. Calcule l'angle $\theta$ entre ces vecteurs.

Indice : Calcule le produit scalaire de deux façons : avec les coordonnées et avec le cosinus.

Correction :

$\vec{u}\cdot\vec{v} = 1$ et $\lVert\vec{u}\rVert = \lVert\vec{v}\rVert = \sqrt{2}$. Donc $\cos\theta = \frac{1}{\sqrt{2} \times \sqrt{2}} = \frac{1}{2}$, d'où $\theta = \frac{\pi}{3}$ (soit $60°$).

### Exercice 5 — Projeté orthogonal sur une droite ⭐

Durée : 20 min

Soit la droite $d$ passant par $A(1 ; 0 ; 0)$, de vecteur directeur $\vec{u}(1 ; 1 ; 1)$, et le point $M(3 ; 2 ; -2)$.

1. Un point $H$ de $d$ s'écrit $H(1+t ; t ; t)$. Exprime $\overrightarrow{MH}$ en fonction de $t$.
2. Trouve $t$ pour que $\overrightarrow{MH} \cdot \vec{u} = 0$.
3. En déduis le projeté orthogonal $H$ de $M$ sur $d$ et la distance de $M$ à $d$.

Correction :

1. $\overrightarrow{MH}(t - 2 ; t - 2 ; t + 2)$.
2. $\overrightarrow{MH}\cdot\vec{u} = (t-2)+(t-2)+(t+2) = 3t - 2 = 0$, donc $t = \frac{2}{3}$.
3. $H\left(\frac{5}{3} ; \frac{2}{3} ; \frac{2}{3}\right)$ et $\overrightarrow{MH}\left(-\frac{4}{3} ; -\frac{4}{3} ; \frac{8}{3}\right)$, donc $MH = \frac{1}{3}\sqrt{16+16+64} = \frac{\sqrt{96}}{3} = \frac{4\sqrt{6}}{3}$.

## QCM

? Dans une base orthonormée, $\vec{u}(1 ; 2 ; 3) \cdot \vec{v}(3 ; 0 ; -1)$ vaut :
- 4
+ 0
- 6
> $1 \times 3 + 2 \times 0 + 3 \times (-1) = 0$.

? Deux vecteurs sont orthogonaux si et seulement si :
+ leur produit scalaire est nul
- leur produit scalaire vaut 1
- ils sont colinéaires
> C'est la caractérisation de l'orthogonalité.

? La norme de $\vec{u}(2 ; -2 ; 1)$ est :
- 5
+ 3
- 9
> $\sqrt{4 + 4 + 1} = \sqrt{9} = 3$.

? Un vecteur normal à un plan est :
- un vecteur du plan
+ un vecteur non nul orthogonal à tous les vecteurs du plan
- un vecteur de norme 1
> Il est « perpendiculaire » au plan, comme un pied de table.

? Pour montrer que $\vec{n}$ est normal au plan $(ABC)$, il suffit de vérifier :
- $\vec{n}\cdot\overrightarrow{AB} = 0$ seulement
+ $\vec{n}\cdot\overrightarrow{AB} = 0$ et $\vec{n}\cdot\overrightarrow{AC} = 0$
- $\lVert\vec{n}\rVert = 1$
> Il faut deux vecteurs non colinéaires du plan.

? Deux droites orthogonales de l'espace :
- se coupent toujours
+ peuvent ne pas se couper
- sont parallèles
> Orthogonales = directions orthogonales. Si en plus elles se coupent, elles sont perpendiculaires.

? $\vec{u} \cdot \vec{u}$ est égal à :
- $0$
- $\lVert\vec{u}\rVert$
+ $\lVert\vec{u}\rVert^2$
> Le produit scalaire d'un vecteur avec lui-même est le carré de sa norme.

? Le projeté orthogonal $H$ de $M$ sur un plan est :
+ le point du plan le plus proche de $M$
- le milieu de $[MO]$
- un point quelconque du plan
> La distance de $M$ au plan est $MH$.

? La distance entre $A(1 ; 2 ; 0)$ et $B(3 ; 2 ; 0)$ est :
+ 2
- 4
- $\sqrt{2}$
> $\sqrt{2^2 + 0^2 + 0^2} = 2$.

? Si $\vec{u}\cdot\vec{v} = \lVert\vec{u}\rVert \times \lVert\vec{v}\rVert$ (avec des vecteurs non nuls), alors l'angle entre eux est :
+ $0$
- $\frac{\pi}{2}$
- $\pi$
> $\cos\theta = 1$ donc $\theta = 0$ : les vecteurs sont colinéaires et de même sens.

## Flashcards

Produit scalaire en base orthonormée :: $xx' + yy' + zz'$
Produit scalaire avec le cosinus :: $\lVert\vec{u}\rVert \times \lVert\vec{v}\rVert \times \cos\theta$
Norme de $\vec{u}(x;y;z)$ :: $\sqrt{x^2+y^2+z^2}$
Vecteurs orthogonaux :: $\vec{u}\cdot\vec{v} = 0$
Base orthonormée :: Trois vecteurs deux à deux orthogonaux et de norme 1
Droite orthogonale à un plan :: Orthogonale à deux droites sécantes du plan
Vecteur normal à un plan :: Vecteur non nul orthogonal à tous les vecteurs du plan
Projeté orthogonal de $M$ sur $\mathcal{P}$ :: Point $H$ de $\mathcal{P}$ avec $(MH)$ orthogonale à $\mathcal{P}$ ; le plus proche de $M$
Volume d'un tétraèdre :: $\frac{1}{3} \times \text{aire de la base} \times \text{hauteur}$

## Textes à trous

### Orthogonalité

Deux vecteurs sont [[orthogonaux]] si et seulement si leur produit scalaire est [[nul]]. Deux droites orthogonales qui se coupent sont dites [[perpendiculaires]].

### Base orthonormée

Dans une base [[orthonormée]], le produit scalaire de $\vec{u}(x;y;z)$ et $\vec{v}(x';y';z')$ vaut $xx'+yy'+zz'$, et la [[norme]] de $\vec{u}$ vaut $\sqrt{x^2+y^2+z^2}$.

### Vecteur normal

Un vecteur [[normal]] à un plan est orthogonal à tous les vecteurs du plan. Pour le vérifier, il suffit de calculer [[deux]] produits scalaires avec deux vecteurs non [[colinéaires]] du plan.

### Projeté orthogonal

Le [[projeté]] orthogonal $H$ de $M$ sur un plan est le point du plan le plus [[proche]] de $M$. La [[distance]] de $M$ au plan est $MH$.

## Feynman

### Le vecteur normal
Mots : orthogonal ; plan ; produit scalaire nul ; deux vecteurs non colinéaires ; pied de table / perpendiculaire
Aide : Explique pourquoi deux produits scalaires suffisent.
