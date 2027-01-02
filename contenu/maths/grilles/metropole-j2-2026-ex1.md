titre: Métropole 2026 (jour 2) · Exercice 1 : géométrie dans l'espace, distances et volume
consigne: Exercice 1 (5 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
contexte: Dans un repère orthonormé $(O;\vec i,\vec j,\vec k)$, on donne les points A(2 ; 1 ; 1), B(3 ; −2 ; 0), C(0 ; −1 ; 1) et D(0 ; 0 ; 2).
---
### Questions 1 et 2 · Le plan (ABC) (1,5 pts)
Q : 1. Montrer que A, B et C définissent un plan.
Q : 2. a. Montrer que le vecteur $\vec n$ de coordonnées (1 ; −1 ; 4) est normal au plan (ABC).
Q : 2. b. En déduire que $x-y+4z-5=0$ est une équation de (ABC).
Repère : « définissent un plan » = les trois points ne sont **pas alignés** ; « normal » = **orthogonal à deux vecteurs non colinéaires** du plan.
1. Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis compare leurs coordonnées : pas proportionnelles = pas colinéaires.
2. Calcule les **deux** produits scalaires $\vec n\cdot\overrightarrow{AB}$ et $\vec n\cdot\overrightarrow{AC}$ : ils doivent être nuls.
3. Les coordonnées de $\vec n$ donnent $x-y+4z+d=0$. Un point du plan, par exemple A, donne $d$.
- $\overrightarrow{AB}$ (1 ; −3 ; −1) et $\overrightarrow{AC}$ (−2 ; −2 ; 0) ne sont pas colinéaires : A, B, C ne sont pas alignés, ils définissent un plan
- $\vec n\cdot\overrightarrow{AB}=1+3-4=0$ et $\vec n\cdot\overrightarrow{AC}=-2+2+0=0$
- $\vec n$ est orthogonal à deux vecteurs non colinéaires du plan, donc il est normal à (ABC)
- A est dans le plan : $2-1+4+d=0$, donc $d=-5$ et (ABC) : $x-y+4z-5=0$
> Un seul produit scalaire nul ne suffit jamais pour dire « normal au plan ».

### Questions 3 et 4 · Droite et projeté orthogonal (1 pt)
Q : 3. Vérifier que la droite $\Delta$ passant par D et orthogonale à (ABC) a pour représentation $x=t$, $y=-t$, $z=2+4t$.
Q : 4. Montrer que le projeté orthogonal de D sur (ABC) est $H\left(-\frac16;\frac16;\frac43\right)$.
Repère : « **projeté orthogonal** » d'un point sur un plan = point où la perpendiculaire au plan passant par ce point **coupe** le plan.
1. Une droite orthogonale au plan est dirigée par le vecteur normal $\vec n$.
2. Remplace $x$, $y$ et $z$ par leurs expressions en $t$ dans l'équation du plan.
3. Résous en $t$, puis reporte la valeur dans la représentation paramétrique.
- $\Delta$ est dirigée par $\vec n$ (1 ; −1 ; 4) et passe par D(0 ; 0 ; 2) : on retrouve la représentation donnée
- H est l'intersection de $\Delta$ et de (ABC) : $t+t+4(2+4t)-5=0$
- $18t=-3$, donc $t=-\frac16$ et $H\left(-\frac16;\frac16;\frac43\right)$
> Autre méthode : vérifier que H est dans le plan **et** que $\overrightarrow{DH}$ est colinéaire à $\vec n$. Il faut les deux.

### Question 5 · Triangle ABC (1 pt)
Q : a. Montrer que ABC est isocèle en B.
Q : b. Montrer que son aire vaut $3\sqrt2$.
Repère : « isocèle » = **deux longueurs égales** ; l'aire demande une **base** et une **hauteur**.
1. Dans un repère orthonormé, la longueur est $\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.
2. Dans un triangle isocèle en B, la hauteur issue de B passe par le **milieu** I de [AC].
3. Calcule AC et BI, puis l'aire $\frac{AC\times BI}2$.
- $BA=\sqrt{1+9+1}=\sqrt{11}$ et $BC=\sqrt{9+1+1}=\sqrt{11}$ : ABC est isocèle en B
- Milieu de [AC] : I(1 ; 0 ; 1) ; comme ABC est isocèle en B, (BI) est la hauteur issue de B
- $AC=\sqrt8=2\sqrt2$ et $BI=\sqrt{4+4+1}=3$, donc l'aire vaut $\frac{2\sqrt2\times3}2=3\sqrt2$
> Justifie pourquoi (BI) est une hauteur : c'est le point que le correcteur cherche.

### Question 6 · Volume et aire (1 pt)
Q : a. En déduire que le volume du tétraèdre ABCD est égal à 1 (rappel : $V=\frac13\mathcal Bh$).
Q : b. La distance de A au plan (BCD) est $\sqrt2$. En déduire l'aire du triangle BCD.
Repère : « **en déduire** » l'aire d'une face : on écrit le **même volume de deux façons**.
1. Avec la base ABC, la hauteur est la distance de D au plan (ABC), donc DH.
2. Avec la base BCD, la hauteur est la distance de A au plan (BCD), donnée par l'énoncé.
3. Le volume est le même : tu obtiens une équation dont l'inconnue est l'aire.
- $DH=\sqrt{\frac1{36}+\frac1{36}+\frac{16}{36}}=\sqrt{\frac12}=\frac{\sqrt2}2$
- $V=\frac13\times3\sqrt2\times\frac{\sqrt2}2=1$
- $1=\frac13\times\mathcal A_{BCD}\times\sqrt2$, donc $\mathcal A_{BCD}=\frac3{\sqrt2}=\frac{3\sqrt2}2$
> Pour un tétraèdre, n'importe quelle face peut servir de base.

### Question 7 · Un point qui bouge (0,5 pt)
Q : On note $D_k$ le point de coordonnées (0 ; 0 ; $k$), avec $k$ réel.
Q : a. Trouver $k$ pour que A, B, C et $D_k$ soient coplanaires. Quel est alors le projeté orthogonal de $D_k$ sur (ABC) ?
Q : b. Le point A peut-il être le projeté orthogonal de $D_k$ sur (ABC) ?
Repère : un **paramètre** $k$ : on écrit la condition, puis on regarde si une valeur de $k$ convient.
1. « Coplanaires » veut dire ici : $D_k$ vérifie l'équation du plan (ABC).
2. A est le projeté de $D_k$ seulement si $\overrightarrow{AD_k}$ est **colinéaire à** $\vec n$.
3. Compare d'abord les coordonnées qui ne dépendent pas de $k$.
- $0-0+4k-5=0$, donc $k=\frac54$ ; $D_k$ est alors dans le plan, il est son propre projeté
- $\overrightarrow{AD_k}$ (−2 ; −1 ; $k-1$) et $\vec n$ (1 ; −1 ; 4) : il faudrait $-2=\lambda$ et $-1=-\lambda$, impossible
- Conclusion : non, aucune valeur de $k$ ne convient
> Deux coordonnées incompatibles suffisent : inutile de chercher $k$.
