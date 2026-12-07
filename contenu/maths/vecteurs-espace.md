titre: Vecteurs, droites et plans de l'espace
niveau: Terminale
résumé: Vecteurs de l'espace, combinaisons linéaires, vecteur directeur, direction d'un plan, bases et repères.
---
## Cours

### 1. Les vecteurs de l'espace

Les vecteurs de l'espace se manipulent **exactement comme dans le plan** : relation de Chasles $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$, multiplication par un réel, vecteur nul $\vec{0}$.

> 💡 Un vecteur, c'est un **déplacement** : une direction, un sens et une longueur. Il ne dépend pas du point de départ.

### 2. Combinaisons linéaires et colinéarité

Une **combinaison linéaire** de $\vec{u}$ et $\vec{v}$ est un vecteur de la forme $a\vec{u} + b\vec{v}$ avec $a, b$ réels.

Deux vecteurs $\vec{u}$ et $\vec{v}$ sont **colinéaires** s'il existe un réel $k$ tel que $\vec{v} = k\vec{u}$ (ou si $\vec{u} = \vec{0}$).

- $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- Deux droites sont **parallèles** si et seulement si leurs vecteurs directeurs sont colinéaires.

### 3. Droites de l'espace

Une droite $d$ est définie par un point $A$ et un **vecteur directeur** $\vec{u}$ non nul :

$$M \in d \iff \overrightarrow{AM} = t\,\vec{u} \text{ pour un réel } t$$

### 4. Plans de l'espace et direction

Un plan $\mathcal{P}$ est défini par un point $A$ et deux vecteurs $\vec{u}$, $\vec{v}$ **non colinéaires**. Le couple $(\vec{u}, \vec{v})$ est la **direction** du plan :

$$M \in \mathcal{P} \iff \overrightarrow{AM} = s\,\vec{u} + t\,\vec{v} \text{ pour des réels } s, t$$

Trois vecteurs sont **coplanaires** si l'un est combinaison linéaire des deux autres. Quatre points $A, B, C, D$ sont coplanaires si $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ sont coplanaires.

### 5. Bases et repères

Trois vecteurs $\vec{i}, \vec{j}, \vec{k}$ **non coplanaires** forment une **base** de l'espace : tout vecteur s'écrit de façon unique $\vec{u} = x\vec{i} + y\vec{j} + z\vec{k}$. On note $\vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}$.

Un **repère** $(O ; \vec{i}, \vec{j}, \vec{k})$ est une origine $O$ plus une base. Les coordonnées de $M$ sont celles de $\overrightarrow{OM}$.

- $\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \\ z_B - z_A \end{pmatrix}$
- Milieu de $[AB]$ : $I\left(\frac{x_A + x_B}{2} ; \frac{y_A + y_B}{2} ; \frac{z_A + z_B}{2}\right)$

### 6. Positions relatives

- **Deux droites** : sécantes, parallèles (strictement ou confondues) ou **non coplanaires** (elles ne se croisent pas et ne sont pas parallèles : c'est nouveau dans l'espace !).
- **Une droite et un plan** : la droite est sécante au plan, ou parallèle (contenue dans le plan ou strictement parallèle).
- **Deux plans** : sécants selon une droite, ou parallèles.

> 💡 **Théorème du toit** : si deux plans sécants contiennent deux droites parallèles, leur droite d'intersection est parallèle à ces deux droites.

### Sujets de bac

- « Montrer que les points $A$, $B$, $C$ ne sont pas alignés » (les vecteurs ne sont pas colinéaires : les coordonnées ne sont pas proportionnelles).
- « Montrer que $A, B, C, D$ sont coplanaires » : trouver $a, b$ tels que $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$.
- « Exprimer un vecteur en fonction de $\overrightarrow{AB}$, $\overrightarrow{AD}$, $\overrightarrow{AE}$ dans un cube » : utiliser la relation de Chasles.

## Exercices

### Exercice 1 — Coordonnées de vecteurs

Durée : 5 min

Soit $A(1 ; 2 ; -1)$ et $B(3 ; -2 ; 4)$.

1. Calcule les coordonnées de $\overrightarrow{AB}$.
2. Calcule les coordonnées du milieu $I$ de $[AB]$.

Correction :

1. $\overrightarrow{AB}\begin{pmatrix} 2 \\ -4 \\ 5 \end{pmatrix}$.
2. $I\left(2 ; 0 ; \frac{3}{2}\right)$.

### Exercice 2 — Alignés ou pas ?

Durée : 10 min

Soit $A(1 ; 0 ; 2)$, $B(3 ; 1 ; 0)$, $C(7 ; 3 ; -4)$ et $D(2 ; 1 ; 1)$.

1. Les points $A$, $B$, $C$ sont-ils alignés ?
2. Les points $A$, $B$, $D$ sont-ils alignés ?

Indice : Cherche un réel $k$ tel que $\overrightarrow{AC} = k\overrightarrow{AB}$ : il doit marcher pour les trois coordonnées.

Correction :

1. $\overrightarrow{AB}\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 6 \\ 3 \\ -6 \end{pmatrix}$. On a $\overrightarrow{AC} = 3\overrightarrow{AB}$, donc les vecteurs sont colinéaires et $A$, $B$, $C$ sont alignés.
2. $\overrightarrow{AD}\begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$. Si $\overrightarrow{AD} = k\overrightarrow{AB}$, la 1re coordonnée donne $k = \frac{1}{2}$ et la 2e donne $k=1$ : impossible. Donc $A$, $B$, $D$ ne sont pas alignés.

### Exercice 3 — Dans un cube

Durée : 10 min

$ABCDEFGH$ est un cube ($ABCD$ est la face du bas, $E$ est au-dessus de $A$, $F$ au-dessus de $B$, etc.). Exprime en fonction de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$ :

1. $\overrightarrow{AG}$
2. $\overrightarrow{BH}$

Indice : Avance arête par arête avec la relation de Chasles, et remplace chaque arête par un vecteur égal parmi $\overrightarrow{AB}$, $\overrightarrow{AD}$, $\overrightarrow{AE}$.

Correction :

1. $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.
2. $\overrightarrow{BH} = \overrightarrow{BA} + \overrightarrow{AD} + \overrightarrow{DH} = -\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.

### Exercice 4 — Coplanaires ?

Durée : 15 min

Soit $A(0 ; 0 ; 1)$, $B(1 ; 2 ; 1)$, $C(2 ; 0 ; 3)$, $D(4 ; 4 ; 3)$ et $E(4 ; 4 ; 5)$.

1. Montre que $A$, $B$, $C$, $D$ sont coplanaires.
2. Les points $A$, $B$, $C$, $E$ sont-ils coplanaires ?

Indice : Cherche $a$ et $b$ tels que $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$ : écris le système à 3 équations.
Indice : Deux équations suffisent à trouver $a$ et $b$ ; la troisième sert à **vérifier**.

Correction :

$\overrightarrow{AB}\begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix}$ ne sont pas colinéaires (la 2e coordonnée de $\overrightarrow{AC}$ est nulle, pas celle de $\overrightarrow{AB}$).

1. $\overrightarrow{AD}\begin{pmatrix} 4 \\ 4 \\ 2 \end{pmatrix}$. On cherche $a, b$ avec $a + 2b = 4$, $2a = 4$, $2b = 2$. Donc $a = 2$, $b = 1$, et on vérifie : $2 + 2 \times 1 = 4$ ✓. Ainsi $\overrightarrow{AD} = 2\overrightarrow{AB} + \overrightarrow{AC}$, donc $A$, $B$, $C$, $D$ sont coplanaires.
2. $\overrightarrow{AE}\begin{pmatrix} 4 \\ 4 \\ 4 \end{pmatrix}$. Les équations $2a = 4$ et $2b = 4$ donnent $a = 2$, $b = 2$, mais alors $a + 2b = 6 \neq 4$. Il n'existe pas de tels réels, donc $A$, $B$, $C$, $E$ ne sont pas coplanaires.

> 💡 On vérifie **toujours** la dernière équation : c'est elle qui décide.

### Exercice 5 — Représenter une droite

Durée : 10 min

Soit $A(2 ; -1 ; 0)$ et $\vec{u}\begin{pmatrix} 1 \\ 3 \\ -2 \end{pmatrix}$. La droite $d$ passe par $A$ et a pour vecteur directeur $\vec{u}$.

1. Le point $M(4 ; 5 ; -4)$ appartient-il à $d$ ?
2. Le point $N(3 ; 2 ; 1)$ appartient-il à $d$ ?

Indice : $M \in d$ si et seulement si $\overrightarrow{AM}$ est colinéaire à $\vec{u}$.

Correction :

1. $\overrightarrow{AM}\begin{pmatrix} 2 \\ 6 \\ -4 \end{pmatrix} = 2\vec{u}$, donc $M \in d$.
2. $\overrightarrow{AN}\begin{pmatrix} 1 \\ 3 \\ 1 \end{pmatrix}$ : la 1re coordonnée donne $t = 1$ mais la 3e donne $t = -\frac{1}{2}$. Donc $N \notin d$.

### Exercice 6 — Droites non coplanaires ⭐

Durée : 10 min

Dans le cube $ABCDEFGH$ de l'exercice 3, quelle est la position relative des droites $(AB)$ et $(CG)$ ? Et de $(AB)$ et $(HG)$ ?

Correction :

- $(AB)$ et $(CG)$ ne sont pas parallèles ($\overrightarrow{CG} = \overrightarrow{AE}$ n'est pas colinéaire à $\overrightarrow{AB}$) et ne se coupent pas : elles sont **non coplanaires**.
- $\overrightarrow{HG} = \overrightarrow{AB}$, donc $(AB)$ et $(HG)$ sont **parallèles** (strictement, car $H \notin (AB)$).

## QCM

? Deux vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires si :
+ il existe un réel $k$ tel que $\vec{v} = k\vec{u}$ (ou $\vec{u} = \vec{0}$)
- ils ont la même longueur
- ils sont orthogonaux
> Colinéaire = « même direction » : l'un est un multiple de l'autre.

? Si $A(1 ; 2 ; 3)$ et $B(4 ; 0 ; 5)$, alors $\overrightarrow{AB}$ a pour coordonnées :
+ $(3 ; -2 ; 2)$
- $(-3 ; 2 ; -2)$
- $(5 ; 2 ; 8)$
> On calcule « arrivée moins départ » : $x_B - x_A$, etc.

? Dans l'espace, deux droites qui ne se coupent pas sont :
- forcément parallèles
+ parallèles ou non coplanaires
- forcément confondues
> Dans l'espace, deux droites peuvent ne pas se croiser sans être parallèles : elles sont non coplanaires.

? Pour définir un plan, il suffit :
- d'un point et d'un vecteur
+ d'un point et de deux vecteurs non colinéaires
- de deux points
> Un point et un vecteur définissent une droite. Pour un plan, il faut deux directions différentes.

? Une base de l'espace est formée de :
- deux vecteurs non colinéaires
+ trois vecteurs non coplanaires
- trois vecteurs quelconques
> Il faut trois directions qui ne sont pas dans un même plan.

? $A$, $B$, $C$ sont alignés si et seulement si :
+ $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires
- $AB = AC$
- $\overrightarrow{AB} + \overrightarrow{AC} = \vec{0}$
> C'est la caractérisation de l'alignement.

? Le milieu de $[AB]$ avec $A(2 ; 0 ; -4)$ et $B(0 ; 6 ; 2)$ est :
- $(2 ; 6 ; -2)$
+ $(1 ; 3 ; -1)$
- $(-1 ; 3 ; 3)$
> On fait la moyenne des coordonnées.

? $\vec{u}\begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -6 \\ 3 \\ -12 \end{pmatrix}$ sont :
+ colinéaires
- non colinéaires
- orthogonaux
> $\vec{v} = -3\vec{u}$.

? Dans un cube $ABCDEFGH$, $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$ est égal à :
- $\overrightarrow{AC}$
+ $\overrightarrow{AG}$
- $\overrightarrow{AH}$
> On va de $A$ au sommet opposé $G$ en suivant trois arêtes.

? Une droite et un plan de l'espace peuvent être :
+ sécants ou parallèles
- seulement sécants
- non coplanaires
> « Non coplanaires » concerne deux droites, pas une droite et un plan.

? Deux plans distincts non parallèles se coupent selon :
- un point
+ une droite
- deux droites
> L'intersection de deux plans sécants est une droite.

## Flashcards

Vecteurs colinéaires :: $\vec{v} = k\vec{u}$ : même direction
Points alignés :: $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires
Droite de l'espace :: Un point + un vecteur directeur non nul
Plan de l'espace :: Un point + deux vecteurs non colinéaires (sa direction)
Vecteurs coplanaires :: L'un est combinaison linéaire des deux autres
Base de l'espace :: Trois vecteurs non coplanaires
Coordonnées de $\overrightarrow{AB}$ :: $(x_B - x_A ; y_B - y_A ; z_B - z_A)$
Deux droites non coplanaires :: Ni sécantes, ni parallèles (n'existe que dans l'espace)
Théorème du toit :: Deux plans sécants contenant deux droites parallèles : leur intersection est parallèle à ces droites

## Textes à trous

### Colinéarité

Deux vecteurs sont [[colinéaires]] si l'un est un multiple de l'autre. Trois points $A$, $B$, $C$ sont [[alignés]] si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.

### Droites et plans

Une droite est définie par un point et un vecteur [[directeur]]. Un plan est défini par un point et deux vecteurs non [[colinéaires]], qui forment sa [[direction]].

### Bases

Trois vecteurs non [[coplanaires]] forment une [[base]] de l'espace. Avec une origine $O$, on obtient un [[repère]].

### Positions relatives

Deux droites de l'espace peuvent être sécantes, [[parallèles]] ou non [[coplanaires]]. Deux plans distincts sont soit parallèles, soit sécants selon une [[droite]].

## Feynman

### Coplanaires
Mots : plan ; combinaison linéaire ; deux vecteurs non colinéaires ; système ; trois équations / vérifier
Aide : Explique comment on montre que quatre points sont dans un même plan.
