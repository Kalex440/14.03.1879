titre: La dérivation
niveau: Première
résumé: Nombre dérivé, tangente, fonctions dérivées usuelles et variations.
---
## Cours

### 1. Le nombre dérivé

Soit $f$ une fonction et $a$ un réel de son ensemble de définition. Le **taux d'accroissement** de $f$ entre $a$ et $a+h$ est :

$$\frac{f(a+h)-f(a)}{h}$$

Si ce quotient tend vers un nombre réel quand $h$ tend vers $0$, on dit que $f$ est **dérivable en $a$**. Ce nombre est le **nombre dérivé** de $f$ en $a$, noté $f'(a)$.

> 💡 $f'(a)$ est le **coefficient directeur de la tangente** à la courbe au point d'abscisse $a$.

### 2. Équation de la tangente

La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation :

$$y = f'(a)(x-a)+f(a)$$

### 3. Dérivées usuelles

| Fonction $f(x)$ | Dérivée $f'(x)$ |
|---|---|
| $k$ (constante) | $0$ |
| $x$ | $1$ |
| $x^2$ | $2x$ |
| $x^n$ | $nx^{n-1}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ |
| $e^x$ | $e^x$ |

### 4. Opérations

- $(u+v)' = u'+v'$
- $(ku)' = ku'$
- $(uv)' = u'v+uv'$
- $\left(\dfrac{u}{v}\right)' = \dfrac{u'v-uv'}{v^2}$
- la dérivée de $x \mapsto g(ax+b)$ est $x \mapsto a\,g'(ax+b)$ ; en particulier, $\left(e^{ax+b}\right)' = a\,e^{ax+b}$

### 5. Dérivée et variations

- Si $f'(x) > 0$ sur un intervalle, $f$ est **croissante** sur cet intervalle.
- Si $f'(x) < 0$, $f$ est **décroissante**.
- Si $f'$ s'annule **en changeant de signe** en $a$, $f$ admet un **extremum** en $a$.

## Exercices

### Exercice 1 — Le drone qui décolle

Durée : 10 min
Piments : 2
Id : drone

Un drone décolle à la verticale. Pendant les 10 premières secondes, son altitude, en mètres, est $h(t) = 0{,}5t^2 + 2t$, où $t$ est le temps en secondes.

1. Soit $k \neq 0$ tel que $3+k \in [0\,;10]$. Montre que la vitesse moyenne entre les instants $3$ et $3+k$ est égale à $5 + 0{,}5k$.
2. Déduis-en la vitesse du drone à l'instant $t = 3$.
3. Calcule $h'(t)$ et retrouve ce résultat. À quel instant la vitesse atteint-elle $9$ m/s ?

Indice : La vitesse moyenne est le taux d'accroissement : $\dfrac{h(3+k)-h(3)}{k}$.
Indice : Développe $(3+k)^2 = 9 + 6k + k^2$, puis simplifie par $k$.
Indice : La vitesse à un instant est la limite de la vitesse moyenne quand $k$ tend vers $0$ : c'est le nombre dérivé.

Correction :

1. $h(3) = 10{,}5$ et $h(3+k) = 0{,}5(9 + 6k + k^2) + 6 + 2k = 10{,}5 + 5k + 0{,}5k^2$. Donc $\dfrac{h(3+k)-h(3)}{k} = 5 + 0{,}5k$.
2. Quand $k$ tend vers $0$, ce quotient tend vers $5$ : la vitesse est de **5 m/s**.
3. $h'(t) = t + 2$ et $h'(3) = 5$. $t + 2 = 9$ donne $t = 7$ : la vitesse atteint $9$ m/s au bout de **7 secondes**.

### Exercice 2 — Corrige la copie

Durée : 10 min
Piments : 2
Id : copie

Un élève a rendu les trois calculs suivants. Chacun contient une erreur : nomme-la, puis donne la bonne dérivée.

1. « $f(x) = (2x+1)\,e^{3x}$ donc $f'(x) = 2 \times 3e^{3x} = 6e^{3x}$. »
2. « $g(x) = \dfrac{1}{x^2+1}$ donc $g'(x) = \dfrac{1}{2x}$. »
3. « $h(x) = (5-x)^3$ donc $h'(x) = 3(5-x)^2$. »

Indice : La dérivée d'un produit n'est pas le produit des dérivées : $(uv)' = u'v + uv'$. Et $\left(e^{3x}\right)' = 3e^{3x}$.
Indice : Pour $g$, utilise la formule du quotient avec $u(x) = 1$ et $v(x) = x^2+1$.
Indice : Pour $h$ : la dérivée de $x \mapsto g(ax+b)$ est $a \times g'(ax+b)$. Ici, combien vaut $a$ ?

Correction :

1. Il a multiplié les deux dérivées. Avec $(uv)' = u'v + uv'$ : $f'(x) = 2e^{3x} + (2x+1) \times 3e^{3x} = (6x+5)\,e^{3x}$.
2. Il a pris l'inverse de la dérivée. Avec la formule du quotient : $g'(x) = \dfrac{0 \times (x^2+1) - 1 \times 2x}{(x^2+1)^2} = -\dfrac{2x}{(x^2+1)^2}$.
3. Il a oublié le coefficient de $x$ dans $5 - x$, qui vaut $-1$. Donc $h'(x) = -3(5-x)^2$.

### Exercice 3 — Sans à-coup

Durée : 15 min
Piments : 2
Id : chariot

Un chariot se déplace sur un rail. Un programme calcule sa position $p(t)$, en mètres, à l'instant $t \in [0\,;4]$, en secondes. Il change de formule à l'instant $2$ :

$$p(t) = \begin{cases} at + b & \text{si } t \leq 2 \\[4pt] \dfrac{1}{4}t^2 - \dfrac{1}{2}t + 2 & \text{si } t > 2 \end{cases}$$

1. Le chariot ne peut pas « sauter » d'un endroit à un autre : à l'instant $2$, les deux formules doivent donner la même position. Quelle relation entre $a$ et $b$ cela impose-t-il ?
2. On veut aussi que la vitesse soit la même juste avant et juste après l'instant $2$. Détermine $a$ et $b$.
3. À quel instant la vitesse vaut-elle $1$ m/s ? Où se trouve alors le chariot ?

Indice : Remplace $t$ par $2$ dans les deux formules.
Indice : La vitesse est la dérivée de la position : dérive chaque formule, puis compare en $t = 2$.

Correction :

1. En $t = 2$, la deuxième formule donne $1 - 1 + 2 = 2$. Il faut donc $2a + b = 2$.
2. La vitesse vaut $a$ avant l'instant $2$, puis $\dfrac{1}{2}t - \dfrac{1}{2}$, soit $\dfrac{1}{2}$ en $t = 2$. Il faut donc $a = \dfrac{1}{2}$, puis $b = 2 - 2a = 1$.
3. Avant l'instant $2$, la vitesse vaut $\dfrac{1}{2}$ m/s. Après, $\dfrac{1}{2}t - \dfrac{1}{2} = 1$ donne $t = 3$ s. Le chariot est alors à $p(3) = \dfrac{9}{4} - \dfrac{3}{2} + 2 = 2{,}75$ m.

### Exercice 4 — Attention, c'est la dérivée !

Durée : 15 min
Piments : 2
Id : lecture-derivee

Cette courbe est celle de la **dérivée** $f'$ d'une fonction $f$ définie sur $[-2\,;5]$. On sait que $f(0) = 1$.

![Courbe de la dérivée de f sur l'intervalle de -2 à 5 : une parabole tournée vers le bas qui part du point (-2 ; -2,5), coupe l'axe des abscisses en -1 et en 3, passe par (0 ; 1,5), a son sommet en (1 ; 2) et finit en (5 ; -6)](images/derivee-lecture.svg)

1. Donne le sens de variation de $f$ sur $[-2\,;5]$.
2. Pour quelles valeurs de $x$ dans $]-2\,;5[$ la fonction $f$ a-t-elle un extremum local ? Est-ce un minimum ou un maximum ?
3. Lis $f'(0)$, puis donne l'équation de la tangente à la courbe de $f$ au point d'abscisse $0$.
4. Range dans l'ordre croissant $f(-1)$, $f(0)$ et $f(3)$.

Indice : Ne regarde pas si la courbe monte ou descend, mais si elle est au-dessus ou au-dessous de l'axe : c'est le **signe** de $f'$ qui compte.
Indice : La tangente a pour équation $y = f'(0)(x-0) + f(0)$.

Correction :

1. $f'$ est négative sur $[-2\,;-1]$, positive sur $[-1\,;3]$, négative sur $[3\,;5]$. Donc $f$ est décroissante sur $[-2\,;-1]$, croissante sur $[-1\,;3]$, décroissante sur $[3\,;5]$.
2. $f'$ s'annule en changeant de signe en $-1$ (de $-$ à $+$ : **minimum** local) et en $3$ (de $+$ à $-$ : **maximum** local).
3. $f'(0) = 1{,}5$ et $f(0) = 1$ : la tangente a pour équation $y = 1{,}5x + 1$.
4. $f$ est strictement croissante sur $[-1\,;3]$, donc $f(-1) < f(0) < f(3)$.

### Exercice 5 — Lisse ou anguleux ?

Durée : 15 min
Piments : 3
Id : anguleux

On considère les fonctions $u$ et $v$ définies sur $\mathbb{R}$ par $u(x) = |x-3|$ et $v(x) = x\,|x|$.

1. Étudie le taux d'accroissement de $u$ en $3$, pour $h < 0$ puis pour $h > 0$. La fonction $u$ est-elle dérivable en $3$ ?
2. Montre que $v$ est dérivable en $0$ et donne $v'(0)$.
3. Que voit-on sur la courbe de $u$ au point d'abscisse $3$ ? Et sur celle de $v$ au point d'abscisse $0$ ?

Indice : $|h| = h$ si $h \geq 0$ et $|h| = -h$ si $h < 0$.
Indice : Pour $u$, le quotient est $\dfrac{|h|}{h}$ : donne sa valeur dans chaque cas.

Correction :

1. $\dfrac{u(3+h)-u(3)}{h} = \dfrac{|h|}{h}$, égal à $-1$ si $h < 0$ et à $1$ si $h > 0$. Le quotient ne tend pas vers un seul nombre : $u$ n'est **pas dérivable** en $3$.
2. $\dfrac{v(h)-v(0)}{h} = \dfrac{h\,|h|}{h} = |h|$, qui tend vers $0$. Donc $v$ est dérivable en $0$ et $v'(0) = 0$.
3. La courbe de $u$ a un « coin » (un point anguleux) en $(3\,;0)$. Celle de $v$ est lisse en $0$ : sa tangente en $(0\,;0)$ est l'axe des abscisses.

### Exercice 6 — Une tangente qui traverse

Durée : 15 min
Piments : 3
Id : tangente-cube

On note $\Gamma$ la courbe de la fonction cube et $T$ sa tangente au point d'abscisse $1$.

1. Détermine l'équation de $T$.
2. Vérifie que $x^3 - 3x + 2 = (x-1)^2(x+2)$.
3. Étudie la position de $\Gamma$ par rapport à $T$. Une tangente peut-elle recouper sa courbe ?

Indice : Pour la position, étudie le signe de la différence $x^3 - (3x-2)$.
Indice : Un carré est toujours positif ou nul : le signe de $(x-1)^2(x+2)$ est celui de $x+2$, sauf en $1$ où le produit est nul.

Correction :

1. La dérivée $3x^2$ vaut $3$ en $1$ : $T$ a pour équation $y = 3(x-1) + 1 = 3x - 2$.
2. $(x-1)^2(x+2) = (x^2-2x+1)(x+2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2$.
3. L'écart $x^3 - (3x-2)$ vaut $(x-1)^2(x+2)$. $\Gamma$ est au-dessous de $T$ sur $]-\infty\,;-2[$ et au-dessus sur $]-2\,;+\infty[$, sauf en $1$ où elle la touche. **Oui**, une tangente peut recouper sa courbe : ici au point $(-2\,;-8)$.

### Exercice 7 — La boîte d'un litre

Durée : 25 min
Piments : 3
Id : boite

Dans une feuille de carton de $30$ cm sur $20$ cm, on découpe à chaque coin un carré de côté $x$ cm, puis on plie pour former une boîte sans couvercle.

![Rectangle de 30 cm sur 20 cm avec un carré de côté x à enlever dans chaque coin ; le rectangle en pointillés au centre est le fond de la boîte](images/boite-patron.svg)

1. À quel intervalle $x$ appartient-il (en acceptant les cas limites où la boîte est plate) ? Montre que le volume, en cm³, est $V(x) = 4x^3 - 100x^2 + 600x$.
2. Étudie les variations de $V$. Quel découpage donne le plus grand volume ? Arrondis au millimètre.
3. Vérifie que $V(x) - 1000 = 4(x-5)(x^2-20x+50)$.
4. Quels découpages donnent une boîte d'exactement un litre ($1000$ cm³) ?

Indice : Le fond mesure $30-2x$ sur $20-2x$, et la hauteur est $x$.
Indice : $V'(x) = 12x^2 - 200x + 600 = 4(3x^2 - 50x + 150)$ : calcule le discriminant de $3x^2 - 50x + 150$.
Indice : Un produit est nul si l'un de ses facteurs est nul. Ne garde que les solutions comprises entre $0$ et $10$.

Correction :

1. On retire deux carrés sur le côté de $20$ cm, donc $0 \leq x \leq 10$. $V(x) = x(30-2x)(20-2x) = x(600 - 100x + 4x^2) = 4x^3 - 100x^2 + 600x$.
2. $V'(x) = 4(3x^2 - 50x + 150)$, avec $\Delta = 2500 - 1800 = 700$. Racines : $\dfrac{25-5\sqrt{7}}{3} \approx 3{,}92$ et $\dfrac{25+5\sqrt{7}}{3} \approx 12{,}74$, qui dépasse $10$. Sur $[0\,;10]$, $V'$ est positive avant la première racine, négative ensuite : $V$ est croissante, puis décroissante. Le volume est maximal pour $x \approx$ **3,9 cm** ; il vaut environ $1056$ cm³.
3. $4(x-5)(x^2-20x+50) = 4(x^3 - 25x^2 + 150x - 250) = 4x^3 - 100x^2 + 600x - 1000$.
4. $x = 5$, ou $x^2 - 20x + 50 = 0$, soit $x = 10 - 5\sqrt{2}$ ou $x = 10 + 5\sqrt{2}$, qui dépasse $10$. Deux découpages conviennent : **5 cm** et $10 - 5\sqrt{2} \approx$ **2,9 cm**.

### Exercice 8 — Polynôme contre exponentielle

Durée : 15 min
Piments : 3
Id : poly-expo

Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (x^2-3)\,e^x$.

1. Montre que $f'(x) = (x-1)(x+3)\,e^x$.
2. Dresse le tableau de variations de $f$, avec les valeurs exactes des extremums locaux.
3. Donne l'équation de la tangente à la courbe de $f$ au point d'abscisse $0$.
4. Montre que, pour tout $x \geq -3$, $f(x) \geq -2e$.

Indice : Utilise $(uv)' = u'v + uv'$ et $(e^x)' = e^x$, puis mets $e^x$ en facteur.
Indice : $e^x$ est toujours strictement positif : $f'(x)$ a le signe de $(x-1)(x+3)$.
Indice : Pour la question 4, lis le minimum de $f$ sur $[-3\,;+\infty[$ dans le tableau.

Correction :

1. $f'(x) = 2x\,e^x + (x^2-3)\,e^x = (x^2+2x-3)\,e^x$, et $(x-1)(x+3) = x^2 + 2x - 3$.
2. Voir le tableau en dessous. Maximum local : $f(-3) = 6e^{-3}$. Minimum local : $f(1) = -2e$.
3. $f(0) = -3$ et $f'(0) = -3$ : $y = -3x - 3$.
4. Sur $[-3\,;+\infty[$, $f$ décroît jusqu'en $1$, puis croît : son minimum est $f(1) = -2e$. Donc $f(x) \geq -2e$.

| $x$ | $-\infty$ | | $-3$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↗ | $6e^{-3}$ | ↘ | $-2e$ | ↗ | |

### Exercice 9 — Le centre caché

Durée : 20 min
Piments : 3
Id : centre

Soit $f$ la fonction définie pour $x \neq 2$ par $f(x) = \dfrac{x^2-3x+6}{x-2}$, et $\mathcal{C}$ sa courbe.

1. Montre que, pour tout $x \neq 2$, $f(x) = x - 1 + \dfrac{4}{x-2}$.
2. Montre que $f'(x) = \dfrac{x(x-4)}{(x-2)^2}$ et donne les variations de $f$.
3. Donne les extremums locaux de $f$. Le maximum local est-il plus grand que le minimum local ?
4. Montre que, pour tout réel $h \neq 0$, $f(2+h) + f(2-h) = 2$. Qu'en déduit-on pour $\mathcal{C}$ ?

Indice : Pour la question 1, pars du membre de droite et mets tout sur $x-2$.
Indice : Le signe de $f'(x)$ est celui de $x(x-4)$. Attention, $f$ n'est pas définie en $2$ : donne les variations de chaque côté.
Indice : Pour la question 4, utilise l'écriture de la question 1. Que dire du milieu des points d'abscisses $2+h$ et $2-h$ ?

Correction :

1. $x - 1 + \dfrac{4}{x-2} = \dfrac{(x-1)(x-2)+4}{x-2} = \dfrac{x^2-3x+6}{x-2} = f(x)$.
2. $f'(x) = \dfrac{(2x-3)(x-2)-(x^2-3x+6)}{(x-2)^2} = \dfrac{x^2-4x}{(x-2)^2} = \dfrac{x(x-4)}{(x-2)^2}$. $f$ est croissante sur $]-\infty\,;0]$, décroissante sur $[0\,;2[$, décroissante sur $]2\,;4]$, croissante sur $[4\,;+\infty[$.
3. Maximum local : $f(0) = -3$. Minimum local : $f(4) = 5$. Le maximum local est **plus petit** que le minimum local ! C'est possible, car la courbe est coupée en deux morceaux.
4. $f(2+h) = 1 + h + \dfrac{4}{h}$ et $f(2-h) = 1 - h - \dfrac{4}{h}$ : la somme vaut $2$. Les points d'abscisses $2+h$ et $2-h$ ont toujours pour milieu le point $(2\,;1)$ : $\mathcal{C}$ est **symétrique par rapport à ce point**.

### Exercice 10 — Le bon paramètre

Durée : 20 min
Piments : 4
Id : parametre

Pour tout réel $m$, on pose $g_m(x) = x^3 + mx^2 + 3x$ sur $\mathbb{R}$.

1. Étudie les variations de $g_0$, puis celles de $g_5$.
2. Pour quelles valeurs de $m$ la fonction $g_m$ est-elle strictement croissante sur $\mathbb{R}$ ?

Indice : $m$ est un nombre fixé : dérive par rapport à $x$. $g_m'(x) = 3x^2 + 2mx + 3$.
Indice : $g_m'$ est un trinôme : calcule son discriminant en fonction de $m$.
Indice : Un trinôme $ax^2+bx+c$ avec $a > 0$ reste positif ou nul sur $\mathbb{R}$ exactement quand $\Delta \leq 0$.

Correction :

1. $g_0'(x) = 3x^2 + 3 > 0$ : $g_0$ est strictement croissante. $g_5'(x) = 3x^2 + 10x + 3 = (3x+1)(x+3)$ : $g_5$ est croissante sur $]-\infty\,;-3]$, décroissante sur $\left[-3\,;-\dfrac{1}{3}\right]$, croissante sur $\left[-\dfrac{1}{3}\,;+\infty\right[$.
2. $\Delta = 4m^2 - 36$. Si $-3 < m < 3$, $\Delta < 0$ et $g_m' > 0$ : $g_m$ est strictement croissante. Si $m = 3$, $g_3'(x) = 3(x+1)^2$ ; si $m = -3$, $g_{-3}'(x) = 3(x-1)^2$ : la dérivée ne s'annule qu'en un point et reste positive de chaque côté, donc $g_m$ est encore strictement croissante. Sinon, $\Delta > 0$ et $g_m'$ est négative entre ses deux racines : $g_m$ n'est pas croissante. Réponse : $m \in [-3\,;3]$.

### Exercice 11 — Au plus près

Durée : 25 min
Piments : 4
Id : distance

Dans un repère orthonormé, $\mathcal{P}$ est la parabole d'équation $y = x^2$ et $A$ le point de coordonnées $(3\,;0)$. Pour tout réel $x$, on note $M$ le point de $\mathcal{P}$ d'abscisse $x$.

1. Exprime $AM^2$ en fonction de $x$. On note $d(x)$ cette expression.
2. Montre que $d'(x) = 2(x-1)(2x^2+2x+3)$.
3. Quel point de la parabole est le plus proche de $A$ ? À quelle distance se trouve-t-il ?
4. Montre qu'en ce point, la tangente à $\mathcal{P}$ est perpendiculaire à la droite $(AM)$.

Indice : $AM^2 = (x_M - x_A)^2 + (y_M - y_A)^2$, avec $M(x\,;x^2)$.
Indice : Pour la question 2, développe l'expression proposée et compare. Le trinôme $2x^2+2x+3$ a un discriminant négatif.
Indice : Un vecteur directeur de la tangente est $\vec{u}(1\,;2)$ : calcule $\vec{u} \cdot \overrightarrow{AM}$.

Correction :

1. $d(x) = (x-3)^2 + (x^2)^2 = x^4 + x^2 - 6x + 9$.
2. $d'(x) = 4x^3 + 2x - 6$, et $2(x-1)(2x^2+2x+3) = 2(2x^3 + x - 3) = 4x^3 + 2x - 6$.
3. $2x^2+2x+3$ a pour discriminant $-20$ et son coefficient de $x^2$ est positif : il est toujours strictement positif. $d'(x)$ a donc le signe de $x-1$, et $d$ a son minimum en $1$. Une distance est positive, donc $AM$ est minimale en même temps que $AM^2$. Le point le plus proche est $M(1\,;1)$, avec $AM = \sqrt{d(1)} = \sqrt{5}$.
4. La tangente en $M$ a pour pente $2 \times 1 = 2$ : $\vec{u}(1\,;2)$ la dirige. $\overrightarrow{AM}(-2\,;1)$. $\vec{u} \cdot \overrightarrow{AM} = 1 \times (-2) + 2 \times 1 = 0$ : les droites sont **perpendiculaires**.

### Exercice 12 — La vidéo qui fait le buzz

Durée : 25 min
Piments : 4
Id : video

Une vidéo est mise en ligne. Son nombre total de vues, en milliers, $t$ jours après la mise en ligne, est modélisé pour $t \geq 0$ par :

$$N(t) = \frac{20}{1 + 19e^{-0{,}5t}}$$

1. Combien de vues la vidéo a-t-elle au départ ?
2. Montre que $N'(t) = \dfrac{190e^{-0{,}5t}}{\left(1+19e^{-0{,}5t}\right)^2}$ et déduis-en les variations de $N$.
3. Explique pourquoi, selon ce modèle, la vidéo n'atteindra jamais $20\,000$ vues.
4. Calcule $N'(2)$, $N'(6)$ et $N'(10)$ à $0{,}1$ près. Un ami affirme : « Ta vidéo gagne des vues de plus en plus vite, tous les jours. » Que lui répondre ?

Indice : $\left(e^{at}\right)' = a\,e^{at}$, donc $\left(e^{-0{,}5t}\right)' = -0{,}5e^{-0{,}5t}$.
Indice : Utilise la formule du quotient avec $u(t) = 20$ et $v(t) = 1 + 19e^{-0{,}5t}$.
Indice : $N'(t)$ est le **rythme** à l'instant $t$, en milliers de vues par jour.

Correction :

1. $N(0) = \dfrac{20}{1+19} = 1$ : **1 000 vues**.
2. $v'(t) = -9{,}5e^{-0{,}5t}$, donc $N'(t) = \dfrac{0 \times v(t) - 20 \times (-9{,}5e^{-0{,}5t})}{v(t)^2} = \dfrac{190e^{-0{,}5t}}{\left(1+19e^{-0{,}5t}\right)^2}$. Une exponentielle est strictement positive : $N'(t) > 0$, donc $N$ est strictement croissante.
3. $19e^{-0{,}5t} > 0$, donc le dénominateur est strictement supérieur à $1$ et $N(t) < 20$ pour tout $t$.
4. $N'(2) \approx 1{,}1$ ; $N'(6) \approx 2{,}5$ ; $N'(10) \approx 1{,}0$. L'ami se trompe : au bout de 2 jours, elle gagne des vues au rythme d'environ $1\,100$ par jour ; au bout de 6 jours, $2\,500$ ; au bout de 10 jours, seulement $1\,000$. Le total augmente toujours, mais **de moins en moins vite** à la fin.

### Exercice 13 — Tangentes passant par un point ⭐

Durée : 20 min
Id : 8

Soit $f(x) = x^2$ et $\mathcal{C}$ sa courbe. On cherche les tangentes à $\mathcal{C}$ qui passent par le point $A(1\,;-3)$.

1. Montre que la tangente au point d'abscisse $a$ a pour équation $y = 2ax - a^2$.
2. Écris la condition « cette tangente passe par $A$ » et résous l'équation obtenue.
3. Donne les équations des tangentes trouvées.

Indice : Applique $y = f'(a)(x-a) + f(a)$ avec $f'(a) = 2a$ et $f(a) = a^2$, puis développe.
Indice : Remplace $x$ par $1$ et $y$ par $-3$ : tu obtiens une équation du second degré en $a$.
Indice : $a^2 - 2a - 3 = 0$ a pour discriminant $\Delta = 16$.

Correction :

1. $y = 2a(x - a) + a^2 = 2ax - 2a^2 + a^2 = 2ax - a^2$.
2. $A$ est sur la tangente si $-3 = 2a \times 1 - a^2$, soit $a^2 - 2a - 3 = 0$. $\Delta = 4 + 12 = 16$, donc $a = \dfrac{2 - 4}{2} = -1$ ou $a = \dfrac{2 + 4}{2} = 3$.
3. Pour $a = -1$ : $y = -2x - 1$. Pour $a = 3$ : $y = 6x - 9$. Il y a **deux tangentes** qui passent par $A$.

### Exercice 14 — Dérivable ou pas en 0 ? ⭐

Durée : 20 min
Id : 9

1. Avec le taux d'accroissement, montre que $g(x) = \sqrt{x}$ n'est **pas** dérivable en $0$.
2. Soit $f(x) = x\sqrt{x}$ sur $[0\,;+\infty[$. Montre que $f$ est dérivable en $0$ et donne $f'(0)$.
3. Pour $x > 0$, calcule $f'(x)$ avec la formule du produit et simplifie.

Indice : Pour $g$ : $\dfrac{\sqrt{h} - 0}{h} = \dfrac{1}{\sqrt{h}}$ ; que se passe-t-il quand $h$ tend vers $0$ ?
Indice : Pour $f$ : $\dfrac{h\sqrt{h} - 0}{h} = \sqrt{h}$.
Indice : Pour la question 3, $\dfrac{x}{2\sqrt{x}} = \dfrac{\sqrt{x}}{2}$.

Correction :

1. Pour $h > 0$, $\dfrac{g(h) - g(0)}{h} = \dfrac{\sqrt{h}}{h} = \dfrac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h$ tend vers $0$ : ce n'est pas un nombre réel, donc $g$ n'est pas dérivable en $0$ (la tangente est verticale).
2. $\dfrac{f(h) - f(0)}{h} = \dfrac{h\sqrt{h}}{h} = \sqrt{h}$, qui tend vers $0$ : $f$ est dérivable en $0$ et $f'(0) = 0$.
3. $f'(x) = 1 \times \sqrt{x} + x \times \dfrac{1}{2\sqrt{x}} = \sqrt{x} + \dfrac{\sqrt{x}}{2} = \dfrac{3}{2}\sqrt{x}$.

## QCM

? La dérivée de $x^2$ est :
- $x$
+ $2x$
- $2x^2$
> On applique $(x^n)' = nx^{n-1}$ avec $n = 2$.

? Le nombre dérivé $f'(a)$ est :
- l'ordonnée du point d'abscisse $a$
+ le coefficient directeur de la tangente en $a$
- l'abscisse du sommet
> C'est la pente de la tangente à la courbe au point d'abscisse $a$.

? Si $f'(x) < 0$ sur un intervalle, alors $f$ est :
- croissante
+ décroissante
- constante
> Une dérivée négative signifie que la fonction descend.

? La dérivée de $\dfrac{1}{x}$ est :
- $\dfrac{1}{x^2}$
+ $-\dfrac{1}{x^2}$
- $\ln x$
> Formule à connaître par cœur : $\left(\frac1x\right)' = -\frac{1}{x^2}$.

? L'équation de la tangente en $a$ est :
+ $y = f'(a)(x-a)+f(a)$
- $y = f(a)(x-a)+f'(a)$
- $y = f'(a)x + a$
> Retiens : « pente × (x − a) + hauteur ».

? La dérivée de $x^3$ est :
- $x^2$
+ $3x^2$
- $3x^3$
> $(x^n)'=nx^{n-1}$ avec $n=3$.

? La dérivée de $\sqrt{x}$ est :
- $\sqrt{x}$
- $\dfrac{1}{\sqrt{x}}$
+ $\dfrac{1}{2\sqrt{x}}$
> Formule à connaître : $(\sqrt x)'=\dfrac{1}{2\sqrt x}$.

? La dérivée de $5x+2$ est :
+ $5$
- $5x$
- $7$
> La dérivée de $ax+b$ est $a$.

? La dérivée d'une fonction constante, par exemple $f(x)=7$, est :
- $7$
- $1$
+ $0$
> Une constante ne varie pas : sa dérivée est nulle.

? La dérivée d'une somme $u+v$ est :
+ $u'+v'$
- $u'v'$
- $u'v+uv'$
> On dérive chaque terme séparément.

? La dérivée d'un produit $uv$ est :
- $u'v'$
+ $u'v+uv'$
- $u'v-uv'$
> À connaître par cœur : $(uv)'=u'v+uv'$.

? La dérivée d'un quotient $\dfrac uv$ est :
- $\dfrac{u'}{v'}$
- $\dfrac{u'v+uv'}{v^2}$
+ $\dfrac{u'v-uv'}{v^2}$
> Attention au signe « moins » et au carré au dénominateur.

? La dérivée de $3x^2-4x+1$ est :
+ $6x-4$
- $6x-4x$
- $3x-4$
> $3\times2x-4+0=6x-4$.

? La dérivée de $(2x+1)^2$ est :
- $2(2x+1)$
+ $4(2x+1)$
- $(2x+1)$
> $\big(g(ax+b)\big)'=a\,g'(ax+b)$ : ici $2\times2(2x+1)$.

? La dérivée de $e^{x}$ est :
+ $e^{x}$
- $x\,e^{x-1}$
- $\dfrac{1}{x}$
> L'exponentielle est égale à sa dérivée.

? La dérivée de $e^{3x}$ est :
- $e^{3x}$
+ $3e^{3x}$
- $3x\,e^{3x}$
> $\big(e^{ax+b}\big)'=a\,e^{ax+b}$.

? La dérivée de $\dfrac{1}{x^2}$ est :
- $\dfrac{1}{2x}$
- $-\dfrac{1}{x^3}$
+ $-\dfrac{2}{x^3}$
> $\dfrac1{x^2}=x^{-2}$, donc la dérivée vaut $-2x^{-3}$.

? La dérivée de $\dfrac{1}{2x+1}$ est :
- $\dfrac{1}{(2x+1)^2}$
+ $-\dfrac{2}{(2x+1)^2}$
- $-\dfrac{1}{(2x+1)^2}$
> $\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}$ avec $v'=2$.

? Le nombre dérivé $f'(a)$ est défini par :
+ $\displaystyle\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$
- $\dfrac{f(a)}{a}$
- $\displaystyle\lim_{h\to0}\big(f(a+h)-f(a)\big)$
> C'est la limite du taux d'accroissement quand $h$ tend vers $0$.

? Le taux d'accroissement de $f$ entre $a$ et $a+h$ est :
- $f(a+h)-f(a)$
+ $\dfrac{f(a+h)-f(a)}{h}$
- $\dfrac{h}{f(a+h)-f(a)}$
> « Variation des images » divisée par « variation des abscisses ».

? Pour $f(x)=x^2$, $f'(3)$ vaut :
- $9$
- $3$
+ $6$
> $f'(x)=2x$, donc $f'(3)=6$.

? La tangente au point d'abscisse $a$ est horizontale si :
- $f(a)=0$
+ $f'(a)=0$
- $a=0$
> Tangente horizontale = pente nulle.

? La tangente à la courbe de $x^2$ au point d'abscisse $1$ a pour équation :
+ $y=2x-1$
- $y=2x+1$
- $y=x+1$
> $f(1)=1$ et $f'(1)=2$ : $y=2(x-1)+1=2x-1$.

? Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est sur $I$ :
- décroissante
+ strictement croissante
- positive
> Le signe de la dérivée donne le sens de variation, pas le signe de $f$.

? Si $f'(a)=0$, alors en $a$ la fonction $f$ admet :
- forcément un maximum
- forcément un minimum
+ pas forcément un extremum
> Contre-exemple : $x^3$ en $0$. Il faut que $f'$ **change de signe**.

? $f$ admet un extremum local en $a$ quand :
- $f(a)=0$
+ $f'$ s'annule en $a$ en changeant de signe
- $f'(a)>0$
> Le changement de signe de $f'$ est indispensable.

? $f(x)=x^2-4x$ atteint son minimum en :
- $x=0$
+ $x=2$
- $x=4$
> $f'(x)=2x-4$ s'annule en $2$ et passe de $-$ à $+$.

? Le minimum de $f(x)=x^2-4x$ vaut :
+ $-4$
- $0$
- $2$
> $f(2)=4-8=-4$.

? Pour $f(x)=x^3-3x$, $f'(x)$ s'annule en :
- $0$ seulement
+ $-1$ et $1$
- $-3$ et $3$
> $f'(x)=3x^2-3=3(x-1)(x+1)$.

? $f(x)=x^3-3x$ est, sur $[-1;1]$ :
- croissante
+ décroissante
- constante
> Entre les racines, $f'(x)=3x^2-3\le0$.

? $\sqrt{x}$ est dérivable sur :
- $[0;+\infty[$
+ $]0;+\infty[$
- $\mathbb{R}$
> En $0$, la tangente est verticale : pas de nombre dérivé.

? Si $d(t)$ est la distance parcourue à l'instant $t$, la vitesse instantanée est :
- $d(t)$
+ $d'(t)$
- $\dfrac{d(t)}{t}$
> La vitesse instantanée est la dérivée de la position.

? La dérivée de $\dfrac{2}{x}$ est :
- $\dfrac{2}{x^2}$
+ $-\dfrac{2}{x^2}$
- $2\ln x$
> $2\times\left(-\dfrac{1}{x^2}\right)$.

? Si $f'(x)=-2x+6$, alors $f$ est croissante sur :
+ $]-\infty;3]$
- $[3;+\infty[$
- $\mathbb{R}$
> $-2x+6\ge0 \iff x\le3$.

? La dérivée de $x\sqrt{x}$ sur $]0;+\infty[$ est :
- $\dfrac{1}{2\sqrt x}$
- $\sqrt{x}$
+ $\dfrac32\sqrt{x}$
> Produit : $\sqrt x+x\times\dfrac{1}{2\sqrt x}=\sqrt x+\dfrac{\sqrt x}{2}$.

## Flashcards

Nombre dérivé $f'(a)$ :: Limite du taux d'accroissement quand $h \to 0$ ; pente de la tangente en $a$.
Équation de la tangente :: $y = f'(a)(x-a)+f(a)$
Dérivée de $x^n$ :: $nx^{n-1}$
Dérivée de $\sqrt{x}$ :: $\dfrac{1}{2\sqrt{x}}$
Dérivée d'un produit $uv$ :: $u'v + uv'$
Dérivée d'un quotient $\dfrac{u}{v}$ :: $\dfrac{u'v-uv'}{v^2}$
$f' > 0$ sur un intervalle :: $f$ est croissante sur cet intervalle

## Textes à trous

### Le nombre dérivé

Le [[taux d'accroissement]] de $f$ entre $a$ et $a+h$ est $\dfrac{f(a+h)-f(a)}{h}$. Si ce quotient tend vers un nombre réel quand $h$ tend vers [[0]], on dit que $f$ est [[dérivable]] en $a$ : ce nombre est le [[nombre dérivé]] de $f$ en $a$, noté $f'(a)$.

### Tangente et coefficient directeur

$f'(a)$ est le [[coefficient directeur]] de la [[tangente]] à la courbe au point d'[[abscisse]] $a$. Cette droite a pour équation $y = f'(a)(x-a)+$ [[f(a)]].

### Dérivées usuelles (1)

La dérivée d'une fonction constante $k$ est [[0]]. La dérivée de $x$ est [[1]]. La dérivée de $x^2$ est [[2x]].

### Dérivées usuelles (2)

La dérivée de $x^n$ est [[nx^(n-1)]]. La dérivée de $\dfrac{1}{x}$ est [[-1/x²]]. La dérivée de $\sqrt{x}$ est [[1/(2√x)]].

### Opérations sur les dérivées

La dérivée d'une [[somme]] est la somme des dérivées : $(u+v)'=u'+v'$. Pour un nombre $k$, $(ku)' = $ [[ku']]. Pour un [[produit]], $(uv)' = u'v+uv'$. Pour un [[quotient]], on divise par $v^2$.

### Dérivée et variations

Si $f'(x) > 0$ sur un intervalle, $f$ est [[croissante]] sur cet intervalle. Si $f'(x) < 0$, $f$ est [[décroissante]]. Si $f'$ s'annule en changeant de [[signe]] en $a$, $f$ admet un [[extremum]] en $a$.

### Méthode : étudier les variations

Pour étudier les variations de $f$, on calcule d'abord sa [[dérivée]] $f'(x)$. On cherche les valeurs où $f'$ s'[[annule]], puis on étudie le [[signe]] de $f'$. On résume tout dans un [[tableau de variations]].

## Fiche

### L'essentiel en 5 lignes
- **Taux d'accroissement** entre $a$ et $a+h$ : $\dfrac{f(a+h)-f(a)}{h}$. Sa limite quand $h\to0$ est le **nombre dérivé** $f'(a)$.
- $f'(a)$ = **coefficient directeur de la tangente** au point d'abscisse $a$.
- **Tangente** en $a$ : $y=f'(a)(x-a)+f(a)$.

### Dérivées usuelles
| $f(x)$ | $k$ | $x$ | $x^2$ | $x^n$ | $\dfrac1x$ | $\sqrt x$ | $e^x$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $1$ | $2x$ | $nx^{n-1}$ | $-\dfrac1{x^2}$ | $\dfrac1{2\sqrt x}$ | $e^x$ |

### Opérations
- $(u+v)'=u'+v'$ et $(ku)'=ku'$
- $(uv)'=u'v+uv'$
- $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$
- $\left(g(ax+b)\right)'=a\,g'(ax+b)$ et $\left(e^{ax+b}\right)'=a\,e^{ax+b}$

### Dérivée et variations
- $f'>0$ sur un intervalle : $f$ **croissante** ; $f'<0$ : $f$ **décroissante**.
- $f'$ s'annule **en changeant de signe** en $a$ : **extremum** en $a$.

> ⚠️ Pièges : $(uv)'\neq u'v'$ ; ne pas oublier le $-$ de $\left(\dfrac1x\right)'$ ; étudier le **signe** de $f'$, pas seulement ses zéros.
