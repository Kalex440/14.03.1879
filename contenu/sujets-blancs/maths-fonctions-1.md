titre: Fonctions et dérivation (n°1)
matiere: maths
duree: 90
niveau: Terminale
consignes: Calculatrice autorisée. Toutes les réponses doivent être justifiées. Barème sur 20 points.
---
## Exercice 1 — Une fonction polynôme (5 points)

On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+2$.

1. Calculer $f'(x)$.
2. Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ (on admet que $\lim_{x\to-\infty}f(x)=-\infty$ et $\lim_{x\to+\infty}f(x)=+\infty$).
3. Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse $1$.
4. Combien de solutions l'équation $f(x)=0$ admet-elle sur $\mathbb{R}$ ? Justifier.

Correction :

1. $f'(x)=3x^2-6x=3x(x-2)$.
2. $3x(x-2)$ est un trinôme de racines $0$ et $2$, positif à l'extérieur des racines : $f'(x)>0$ sur $]-\infty\,;0[$ et sur $]2\,;+\infty[$, $f'(x)<0$ sur $]0\,;2[$. Donc $f$ est **croissante** sur $]-\infty\,;0]$, **décroissante** sur $[0\,;2]$, **croissante** sur $[2\,;+\infty[$. Maximum local $f(0)=2$, minimum local $f(2)=8-12+2=-2$.
3. $f(1)=1-3+2=0$ et $f'(1)=3-6=-3$. Tangente : $y=-3(x-1)+0$, soit $y=-3x+3$.
4. Sur $]-\infty\,;0]$, $f$ est continue et strictement croissante de $-\infty$ à $2$ : $0$ est atteint **une fois**. Sur $[0\,;2]$, $f$ est continue et strictement décroissante de $2$ à $-2$ : **une** solution (c'est $x=1$). Sur $[2\,;+\infty[$, $f$ est continue et strictement croissante de $-2$ à $+\infty$ : **une** solution. D'après le théorème des valeurs intermédiaires, l'équation admet **3 solutions**.

Barème :
- 1 | $f'(x)=3x^2-6x$ juste
- 1,5 | Signe de $f'$ et tableau de variations complet avec $f(0)=2$ et $f(2)=-2$
- 1 | Équation de la tangente $y=-3x+3$
- 1,5 | 3 solutions, justifiées par le théorème des valeurs intermédiaires sur les 3 intervalles

## Exercice 2 — Une étude complète (8 points)

On considère la fonction $g$ définie sur $\mathbb{R}$ par $g(x)=(2x-1)\,e^{x}$.

1. Déterminer les limites de $g$ en $-\infty$ et en $+\infty$. Interpréter graphiquement l'une d'elles.
2. Montrer que $g'(x)=(2x+1)\,e^{x}$, puis dresser le tableau de variations de $g$.
3. Montrer que $g''(x)=(2x+3)\,e^{x}$. Étudier la convexité de $g$ et donner l'abscisse du point d'inflexion.
4. Déterminer une équation de la tangente $T$ à la courbe au point d'abscisse $0$, puis préciser la position de la courbe par rapport à $T$ sur $\left[-\tfrac32\,;+\infty\right[$.
5. Résoudre l'équation $g(x)=0$.

Correction :

1. En $+\infty$ : $2x-1\to+\infty$ et $e^x\to+\infty$, donc $\lim g=+\infty$. En $-\infty$ : $g(x)=2x\,e^x-e^x$ ; par croissances comparées $\lim_{x\to-\infty}x\,e^x=0$ et $\lim_{x\to-\infty}e^x=0$, donc $\lim g=0$. La droite $y=0$ est **asymptote horizontale** en $-\infty$.
2. $g=uv$ avec $u=2x-1$, $u'=2$, $v=e^x$, $v'=e^x$ : $g'(x)=2e^x+(2x-1)e^x=(2x+1)e^x$. Comme $e^x>0$, $g'(x)$ a le signe de $2x+1$ : $g$ est **décroissante** sur $\left]-\infty\,;-\tfrac12\right]$ et **croissante** sur $\left[-\tfrac12\,;+\infty\right[$. Minimum : $g\!\left(-\tfrac12\right)=-2e^{-1/2}\approx-1{,}21$.
3. $g''(x)=2e^x+(2x+1)e^x=(2x+3)e^x$, du signe de $2x+3$ : $g$ est **concave** sur $\left]-\infty\,;-\tfrac32\right]$ et **convexe** sur $\left[-\tfrac32\,;+\infty\right[$. $g''$ s'annule en changeant de signe en $-\tfrac32$ : point d'**inflexion** d'abscisse $-\tfrac32$.
4. $g(0)=-1$ et $g'(0)=1$, donc $T : y=x-1$. Sur $\left[-\tfrac32\,;+\infty\right[$, $g$ est convexe, donc sa courbe est **au-dessus** de ses tangentes, en particulier de $T$.
5. $e^x>0$, donc $g(x)=0 \iff 2x-1=0 \iff x=\tfrac12$.

Barème :
- 1,5 | Les deux limites justifiées et l'asymptote $y=0$ en $-\infty$
- 1,5 | Calcul de $g'(x)$ avec la formule $(uv)'$
- 1,5 | Tableau de variations avec le minimum en $-\tfrac12$
- 1,5 | $g''(x)$, convexité et point d'inflexion en $-\tfrac32$
- 1 | Tangente $y=x-1$
- 0,5 | Position : courbe au-dessus de $T$ (convexité)
- 0,5 | Solution $x=\tfrac12$

## Exercice 3 — Le bénéfice d'une entreprise (7 points)

Une entreprise fabrique entre 0 et 1 000 objets par jour. Pour $x$ centaines d'objets ($x\in[0\,;10]$), son bénéfice, en milliers d'euros, est :

$$B(x)=-2x^3+15x^2-24x-10$$

1. Montrer que $B'(x)=-6(x-1)(x-4)$.
2. Dresser le tableau de variations de $B$ sur $[0\,;10]$.
3. Pour quelle production le bénéfice est-il maximal ? Que vaut-il ?
4. Montrer que l'équation $B(x)=0$ admet une unique solution $\alpha$ sur $[1\,;4]$, puis donner un encadrement de $\alpha$ d'amplitude $0{,}1$.
5. On admet que $B(x)=0$ admet aussi une unique solution $\beta\approx4{,}75$ sur $[4\,;10]$. Pour quelles productions l'entreprise fait-elle un bénéfice ?

Correction :

1. $B'(x)=-6x^2+30x-24=-6(x^2-5x+4)$, et $x^2-5x+4=(x-1)(x-4)$ (on développe pour vérifier). Donc $B'(x)=-6(x-1)(x-4)$.
2. $-6<0$, donc $B'(x)<0$ à l'extérieur des racines et $B'(x)>0$ entre elles : $B$ est **décroissante** sur $[0\,;1]$, **croissante** sur $[1\,;4]$, **décroissante** sur $[4\,;10]$. Valeurs : $B(0)=-10$, $B(1)=-21$, $B(4)=6$, $B(10)=-750$.
3. Le maximum est $B(4)=6$ : pour **400 objets**, le bénéfice maximal est de **6 000 €**.
4. Sur $[1\,;4]$, $B$ est continue et strictement croissante, $B(1)=-21<0$ et $B(4)=6>0$ : d'après le théorème des valeurs intermédiaires, $B(x)=0$ a une **unique** solution $\alpha$. À la calculatrice : $B(3)=-1<0$ et $B(3{,}1)\approx0{,}17>0$, donc $3<\alpha<3{,}1$.
5. D'après le tableau, $B(x)>0$ seulement pour $x\in]\alpha\,;\beta[$ : l'entreprise fait un bénéfice pour une production entre **environ 310 et 475 objets**.

Barème :
- 1,5 | Développement ou factorisation de $B'(x)$ justifié
- 1,5 | Tableau de variations avec les 4 valeurs
- 1 | Maximum : 400 objets, 6 000 €
- 1,5 | Existence et unicité de $\alpha$ (TVI rédigé)
- 1 | Encadrement $3<\alpha<3{,}1$
- 0,5 | Interprétation : entre environ 310 et 475 objets
