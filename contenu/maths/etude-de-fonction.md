titre: Étude de fonction
niveau: Terminale
résumé: Domaine, limites, asymptotes, dérivée, variations, convexité et tangente : la méthode complète, avec l'exponentielle (sans logarithme).
---
## Cours

### 1. Le plan d'une étude de fonction

Pour étudier une fonction $f$, on suit presque toujours les mêmes étapes :

1. **Domaine** de définition : où $f(x)$ existe-t-elle ? (dénominateur non nul, racine d'un nombre positif…)
2. **Parité** et périodicité : $f$ est **paire** si $f(-x)=f(x)$ (courbe symétrique par rapport à l'axe des ordonnées), **impaire** si $f(-x)=-f(x)$ (symétrique par rapport à l'origine).
3. **Limites** aux bornes du domaine, et **asymptotes**.
4. **Dérivée** $f'$, son signe, puis le tableau de **variations**.
5. **Convexité** avec la dérivée seconde $f''$ et points d'**inflexion**.
6. **Tangente** en un point, puis tracé de la courbe.

> 💡 Réflexe : écris toujours le domaine en premier. Une étude sur un mauvais domaine est fausse dès la première ligne.

### 2. Limites et asymptotes

Limites à connaître : $\lim_{x\to+\infty}e^{x}=+\infty$ et $\lim_{x\to-\infty}e^{x}=0$.

**Croissances comparées** (l'exponentielle l'emporte sur toute puissance de $x$) :

$$\lim_{x\to+\infty}\frac{e^{x}}{x^{n}}=+\infty \qquad \lim_{x\to+\infty}x^{n}e^{-x}=0$$

Ce que les limites disent de la courbe :

- Si $\lim_{x\to\pm\infty}f(x)=\ell$, la droite $y=\ell$ est une **asymptote** horizontale.
- Si $\lim_{x\to a}f(x)=\pm\infty$, la droite $x=a$ est une asymptote verticale.
- Si $\lim_{x\to+\infty}\big(f(x)-(mx+p)\big)=0$, la droite $y=mx+p$ est une asymptote oblique.

### 3. Dérivée et variations

Formules de dérivation à connaître :

| Fonction | Dérivée |
|---|---|
| $u+v$ | $u'+v'$ |
| $uv$ | $u'v+uv'$ |
| $\dfrac{u}{v}$ | $\dfrac{u'v-uv'}{v^{2}}$ |
| $u^{n}$ | $n\,u'\,u^{n-1}$ |
| $e^{u}$ | $u'\,e^{u}$ |

Le lien entre le signe de $f'$ et les variations de $f$ est **le** résultat central :

- $f'\ge 0$ sur un intervalle $\Rightarrow$ $f$ est **croissante** sur cet intervalle ;
- $f'\le 0$ sur un intervalle $\Rightarrow$ $f$ est **décroissante** ;
- si $f'$ s'annule en changeant de signe en $a$, $f(a)$ est un **extremum** local (un **maximum** si $f'$ passe de $+$ à $-$, un **minimum** si elle passe de $-$ à $+$).

### 4. Convexité

La dérivée seconde $f''$ donne la forme de la courbe :

- $f''\ge 0$ : $f$ est **convexe**, la courbe est au-dessus de ses tangentes ;
- $f''\le 0$ : $f$ est **concave**, la courbe est en dessous de ses tangentes ;
- si $f''$ s'annule en changeant de signe en $a$, le point d'abscisse $a$ est un point d'**inflexion** : la courbe traverse sa tangente.

![Convexe : la courbe est au-dessus de ses tangentes ; concave : en dessous](images/etude-fonction-convexite.svg)

### 5. La tangente

Au point d'abscisse $a$, la **tangente** à la courbe a pour équation :

$$y=f'(a)\,(x-a)+f(a)$$

### 6. Exemple complet : $f(x)=x\,e^{-x}$

1. **Domaine** : $f$ est définie sur $\mathbb{R}$.
2. **Limites** : en $-\infty$, $x\to-\infty$ et $e^{-x}\to+\infty$, donc $\lim f=-\infty$. En $+\infty$, par croissances comparées, $\lim f=0$ : la droite $y=0$ est une **asymptote** horizontale.
3. **Dérivée** : $f'(x)=e^{-x}-x\,e^{-x}=(1-x)\,e^{-x}$. Comme $e^{-x}>0$, $f'(x)$ a le signe de $1-x$.
4. **Variations** : $f$ est croissante sur $]-\infty\,;1]$ et décroissante sur $[1\,;+\infty[$. Elle admet un **maximum** $f(1)=\dfrac{1}{e}$.

![Tableau de variations de f(x) = x e^(-x)](images/etude-fonction-variations.svg)

5. **Convexité** : $f''(x)=(x-2)\,e^{-x}$. Donc $f$ est concave sur $]-\infty\,;2]$, convexe sur $[2\,;+\infty[$, avec un point d'**inflexion** en $x=2$ : $f(2)=\dfrac{2}{e^{2}}$.
6. **Tangente en 0** : $f(0)=0$ et $f'(0)=1$, donc $y=x$.

![Courbe de f(x) = x e^(-x) avec son maximum, son point d'inflexion et sa tangente en 0](images/etude-fonction-courbe.svg)

### Sujets de bac

- « Étudier les variations de $f$ sur $\mathbb{R}$, dresser son tableau de variations. »
- « Déterminer les limites de $f$ aux bornes, en déduire les asymptotes. »
- « Démontrer que l'équation $f(x)=k$ admet une unique solution sur un intervalle » (théorème des valeurs intermédiaires + stricte monotonie).
- « Étudier la convexité de $f$ et déterminer ses points d'inflexion. »
- « Déterminer l'équation de la tangente en $a$ et étudier sa position par rapport à la courbe. »

> 💡 Rédaction type pour une solution unique : « $f$ est continue et strictement croissante sur $I$, $f(a)<k<f(b)$, donc d'après le théorème des valeurs intermédiaires l'équation $f(x)=k$ admet une unique solution sur $I$. »

## Exercices

### Exercice 1 — Paire, impaire ou aucune des deux ?

Durée : 5 min

Pour chaque fonction, dis si elle est paire, impaire ou ni l'une ni l'autre :

1. $f(x) = x^3 - x$ sur $\mathbb{R}$
2. $g(x) = x^2 + \dfrac{1}{x^2}$ sur $\mathbb{R}\setminus\{0\}$
3. $h(x) = x^2 + x$ sur $\mathbb{R}$

Indice : Calcule $f(-x)$ et compare-le à $f(x)$ et à $-f(x)$.
Indice : Pour montrer qu'une fonction n'est ni paire ni impaire, un seul contre-exemple suffit, par exemple avec $x = 1$.

Correction :

1. $f(-x) = -x^3 + x = -f(x)$ : $f$ est **impaire**.
2. $g(-x) = x^2 + \dfrac{1}{x^2} = g(x)$ : $g$ est **paire**.
3. $h(1) = 2$ et $h(-1) = 0$ : $h(-1) \neq h(1)$ et $h(-1) \neq -h(1)$, donc $h$ n'est **ni paire ni impaire**.

### Exercice 2 — Limites avec l'exponentielle

Durée : 10 min

Calcule les limites suivantes :

1. $\lim_{x\to+\infty} \dfrac{e^x}{x^2}$
2. $\lim_{x\to-\infty} x\,e^x$
3. $\lim_{x\to+\infty} (x - e^x)$

Indice : Pense aux croissances comparées : l'exponentielle l'emporte sur toute puissance de $x$.
Indice : Pour la 2, pose $X = -x$ : $x\,e^x = -X\,e^{-X}$ avec $X \to +\infty$.
Indice : Pour la 3, factorise par $e^x$ : $x - e^x = e^x\left(x\,e^{-x} - 1\right)$.

Correction :

1. Par croissances comparées, $\lim_{x\to+\infty} \dfrac{e^x}{x^2} = +\infty$.
2. Avec $X = -x \to +\infty$ : $x\,e^x = -X\,e^{-X} \to 0$. Donc $\lim_{x\to-\infty} x\,e^x = 0$.
3. $x - e^x = e^x\left(x\,e^{-x} - 1\right)$. Or $x\,e^{-x} \to 0$, donc la parenthèse tend vers $-1$, et $e^x \to +\infty$ : la limite est $-\infty$.

### Exercice 3 — Tangente en 0

Durée : 10 min

Soit $f(x) = x\,e^{x}$. Détermine l'équation de la tangente à la courbe au point d'abscisse $0$.

Indice : $f$ est un produit : $(uv)' = u'v + uv'$ avec $u = x$ et $v = e^x$.
Indice : Puis applique $y = f'(0)(x - 0) + f(0)$.

Correction :

$f'(x) = e^x + x\,e^x = (1 + x)\,e^x$. Donc $f(0) = 0$ et $f'(0) = 1$.
Tangente : $y = 1 \times (x - 0) + 0$, soit $y = x$.

### Exercice 4 — Variations d'un polynôme

Durée : 15 min

Soit $f(x)=x^{3}-3x+1$ sur $\mathbb{R}$.

1. Calculer $f'(x)$ et étudier son signe.
2. Dresser le tableau de variations de $f$.
3. Combien l'équation $f(x)=0$ a-t-elle de solutions ?

Indice : $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.
Indice : Pour la question 3, applique le théorème des valeurs intermédiaires sur chacun des trois intervalles de monotonie.

Correction :

1. $f'(x)=3x^{2}-3=3(x-1)(x+1)$. Cette expression est positive pour $x<-1$ ou $x>1$, négative pour $-1<x<1$.
2. $f$ est croissante sur $]-\infty\,;-1]$, décroissante sur $[-1\,;1]$, croissante sur $[1\,;+\infty[$. On a $f(-1)=3$ (maximum local) et $f(1)=-1$ (minimum local). Les limites sont $-\infty$ en $-\infty$ et $+\infty$ en $+\infty$.
3. Sur $]-\infty\,;-1]$, $f$ va de $-\infty$ à $3$ : une solution. Sur $[-1\,;1]$, $f$ décroît de $3$ à $-1$ : une solution. Sur $[1\,;+\infty[$, $f$ croît de $-1$ à $+\infty$ : une solution. **L'équation a 3 solutions** (théorème des valeurs intermédiaires sur chaque intervalle, $f$ étant continue et strictement monotone).

### Exercice 5 — Fonction rationnelle et asymptotes

Durée : 15 min

Soit $g(x)=\dfrac{2x+1}{x-1}$.

1. Donner le domaine de définition de $g$.
2. Calculer les limites de $g$ en $+\infty$, en $-\infty$ et en $1$. Quelles asymptotes ?
3. Calculer $g'(x)$ et en déduire le sens de variation.

Indice : Le dénominateur ne doit pas s'annuler.
Indice : En $\pm\infty$, divise le numérateur et le dénominateur par $x$. En $1$, regarde le signe du dénominateur à gauche et à droite.
Indice : Formule du quotient : $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

Correction :

1. $g$ est définie pour $x\neq 1$ : $\mathbb{R}\setminus\{1\}$.
2. En $\pm\infty$, $g(x)=\dfrac{2+1/x}{1-1/x}\to 2$ : asymptote horizontale $y=2$. En $1^{-}$, le numérateur tend vers $3$ et le dénominateur vers $0^{-}$ : $\lim g=-\infty$. En $1^{+}$ : $\lim g=+\infty$. Asymptote verticale $x=1$.
3. $g'(x)=\dfrac{2(x-1)-(2x+1)}{(x-1)^{2}}=\dfrac{-3}{(x-1)^{2}}<0$. $g$ est strictement décroissante sur $]-\infty\,;1[$ et sur $]1\,;+\infty[$.

### Exercice 6 — Avec l'exponentielle

Durée : 15 min

Soit $h(x)=(x+1)\,e^{-x}$ sur $\mathbb{R}$.

1. Montrer que $h'(x)=-x\,e^{-x}$.
2. En déduire les variations de $h$ et son extremum.
3. Étudier la limite de $h$ en $+\infty$.

Indice : $(e^{-x})' = -e^{-x}$ (formule $(e^u)' = u'e^u$ avec $u = -x$).
Indice : $e^{-x} > 0$ toujours : le signe de $h'$ est celui de $-x$.

Correction :

1. $h'(x)=e^{-x}+(x+1)(-e^{-x})=e^{-x}(1-x-1)=-x\,e^{-x}$.
2. Comme $e^{-x}>0$, $h'(x)$ a le signe de $-x$ : $h$ est croissante sur $]-\infty\,;0]$, décroissante sur $[0\,;+\infty[$. **Maximum** : $h(0)=1$.
3. $h(x)=x\,e^{-x}+e^{-x}$. Par croissances comparées, $x\,e^{-x}\to 0$, et $e^{-x}\to 0$. Donc $\lim_{x\to+\infty}h(x)=0$ : asymptote $y=0$.

### Exercice 7 — Convexité

Durée : 15 min

Soit $k(x)=x^{4}-2x^{2}$.

1. Calculer $k''(x)$.
2. Étudier la convexité de $k$ et donner ses points d'inflexion.

Indice : Dérive deux fois : $k'(x) = 4x^3 - 4x$.
Indice : $k''(x) = 12x^2 - 4$ s'annule quand $x^2 = \dfrac{1}{3}$.

Correction :

1. $k'(x)=4x^{3}-4x$ et $k''(x)=12x^{2}-4$.
2. $k''(x)=0\iff x^{2}=\dfrac13\iff x=\pm\dfrac{1}{\sqrt3}$. $k''>0$ pour $|x|>\dfrac1{\sqrt3}$ : $k$ est convexe sur $]-\infty\,;-\tfrac1{\sqrt3}]$ et sur $[\tfrac1{\sqrt3}\,;+\infty[$, concave entre les deux. $k''$ change de signe en $\pm\dfrac1{\sqrt3}$ : **deux points d'inflexion**.

### Exercice 8 — Une unique solution

Durée : 15 min

Soit $f(x) = x^3 + x - 1$ sur $[0\,;1]$.

1. Montre que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $[0\,;1]$.
2. Donne un encadrement de $\alpha$ d'amplitude $0{,}1$.

Indice : Calcule $f'(x)$ : est-elle toujours positive ?
Indice : Calcule $f(0)$ et $f(1)$, puis utilise la rédaction type du théorème des valeurs intermédiaires.
Indice : Pour l'encadrement, calcule $f(0{,}6)$ et $f(0{,}7)$.

Correction :

1. $f'(x) = 3x^2 + 1 > 0$ : $f$ est continue et strictement croissante sur $[0\,;1]$. $f(0) = -1 < 0$ et $f(1) = 1 > 0$. D'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ admet une **unique** solution $\alpha$ dans $[0\,;1]$.
2. $f(0{,}6) = 0{,}216 + 0{,}6 - 1 = -0{,}184 < 0$ et $f(0{,}7) = 0{,}343 + 0{,}7 - 1 = 0{,}043 > 0$. Donc $0{,}6 < \alpha < 0{,}7$.

### Exercice 9 — Asymptote oblique ⭐

Durée : 20 min

Soit $f(x) = \dfrac{x^2 + 1}{x}$ sur $]0\,;+\infty[$.

1. Montre que $f(x) = x + \dfrac{1}{x}$.
2. Montre que la droite $\Delta : y = x$ est asymptote à la courbe en $+\infty$, et donne la position de la courbe par rapport à $\Delta$.
3. Étudie les variations de $f$ et donne son minimum.

Indice : Sépare la fraction : $\dfrac{x^2}{x} + \dfrac{1}{x}$.
Indice : Calcule $f(x) - x$ : sa limite et son signe répondent à la question 2.
Indice : $f'(x) = 1 - \dfrac{1}{x^2} = \dfrac{x^2 - 1}{x^2}$.

Correction :

1. $f(x) = \dfrac{x^2}{x} + \dfrac{1}{x} = x + \dfrac{1}{x}$.
2. $f(x) - x = \dfrac{1}{x} \to 0$ en $+\infty$ : la droite $y = x$ est une **asymptote oblique**. Comme $\dfrac{1}{x} > 0$ sur $]0\,;+\infty[$, la courbe est **au-dessus** de $\Delta$.
3. $f'(x) = \dfrac{x^2 - 1}{x^2} = \dfrac{(x-1)(x+1)}{x^2}$, du signe de $x - 1$ sur $]0\,;+\infty[$. $f$ est décroissante sur $]0\,;1]$, croissante sur $[1\,;+\infty[$. **Minimum** : $f(1) = 2$.

### Exercice 10 — L'inégalité $e^x \geq 1 + x$ ⭐

Durée : 25 min

Soit $f(x) = e^x - x$ sur $\mathbb{R}$.

1. Étudie les variations de $f$ et montre que $f(x) \geq 1$ pour tout réel $x$.
2. En déduire que pour tout réel $x$, $e^x \geq 1 + x$.
3. Interprète ce résultat avec la tangente à la courbe de l'exponentielle en $0$, puis relie-le à la convexité.

Indice : $f'(x) = e^x - 1$ est positive quand $x \geq 0$.
Indice : Le minimum de $f$ est atteint en $0$ : calcule $f(0)$.
Indice : La tangente à la courbe de $e^x$ en $0$ a pour équation $y = x + 1$, et $(e^x)'' = e^x > 0$.

Correction :

1. $f'(x) = e^x - 1$. $f'(x) \geq 0 \iff e^x \geq 1 \iff x \geq 0$. $f$ est décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$ : son minimum est $f(0) = 1$. Donc $f(x) \geq 1$ pour tout $x$.
2. $e^x - x \geq 1$, donc $e^x \geq 1 + x$ pour tout réel $x$.
3. La tangente en $0$ à la courbe de l'exponentielle a pour équation $y = e^0(x - 0) + e^0 = x + 1$. L'inégalité dit que la courbe est **au-dessus de cette tangente**. C'est logique : $(e^x)'' = e^x > 0$, donc l'exponentielle est **convexe**, et une courbe convexe est au-dessus de toutes ses tangentes.

## Textes à trous

### Le plan d'étude

Pour étudier une fonction, on commence par son [[domaine]] de définition, puis on calcule les [[limites]] aux bornes. On dérive ensuite : si $f'\ge 0$, la fonction est [[croissante]] ; si $f'\le 0$, elle est [[décroissante]]. Quand $f'$ s'annule en changeant de signe, on obtient un [[extremum]].

### Convexité et tangente

La dérivée seconde $f''$ donne la convexité : si $f''\ge 0$ la fonction est [[convexe]] et la courbe est au-dessus de ses [[tangentes]]. Quand $f''$ change de signe, on a un point d'[[inflexion]]. Si $\lim_{x\to+\infty}f(x)=\ell$, la droite $y=\ell$ est une [[asymptote]] horizontale.

### Parité

$f$ est [[paire]] si $f(-x)=f(x)$ : sa courbe est symétrique par rapport à l'axe des [[ordonnées]]. $f$ est [[impaire]] si $f(-x)=-f(x)$ : sa courbe est symétrique par rapport à l'[[origine]].

### Limites de l'exponentielle

$\lim_{x\to+\infty}e^{x}=$ [[+∞]] et $\lim_{x\to-\infty}e^{x}=$ [[0]]. Par [[croissances comparées]], l'exponentielle l'emporte sur toute [[puissance]] de $x$ : $\lim_{x\to+\infty}x^{n}e^{-x}=0$.

### Les trois asymptotes

Si $\lim_{x\to a}f(x)=\pm\infty$, la droite $x=a$ est une asymptote [[verticale]]. Si $\lim_{x\to\pm\infty}f(x)=\ell$, la droite $y=\ell$ est une asymptote [[horizontale]]. Si $f(x)-(mx+p)$ tend vers $0$ en $+\infty$, la droite $y=mx+p$ est une asymptote [[oblique]].

### Maximum, minimum, concavité

Si $f'$ passe de $+$ à $-$ en $a$, $f(a)$ est un [[maximum]] local ; si elle passe de $-$ à $+$, c'est un [[minimum]] local. Si $f''\le 0$, $f$ est [[concave]] : la courbe est en [[dessous]] de ses tangentes.

### Une unique solution

Pour montrer que $f(x)=k$ a une unique solution sur $I$ : $f$ est [[continue]] et [[strictement]] croissante sur $I$, $f(a)<k<f(b)$, donc d'après le théorème des [[valeurs intermédiaires]], l'équation admet une unique [[solution]] sur $I$.

## Réponse libre

### Théorème des valeurs intermédiaires
Si $f$ est continue et strictement croissante sur $[a;b]$ et que $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet une [[unique|seule]] solution sur $[a;b]$, d'après le théorème des [[valeurs intermédiaires|tvi]].
Indice : le théorème porte le nom des valeurs que $f$ prend « entre » $f(a)$ et $f(b)$. La stricte monotonie garantit qu'il n'y en a qu'une.

### Dérivée et variations
Si $f'(x)>0$ sur un intervalle $I$, alors $f$ est strictement [[croissante]] sur $I$.
Indice : une pente positive fait monter la courbe.

### Asymptote horizontale
Si $\lim_{x\to+\infty}f(x)=3$, alors la droite d'équation $y=3$ est une [[asymptote]] [[horizontale]] à la courbe en $+\infty$.
Indice : deux mots. Le second dit si la droite est « couchée » ou « debout ».

### Asymptote verticale
Si $\lim_{x\to 2}f(x)=+\infty$, alors la droite d'équation $x=2$ est une asymptote [[verticale]].
Indice : une droite d'équation $x=\dots$ est parallèle à l'axe des ordonnées.

### Croissances comparées
En $+\infty$, l'exponentielle l'emporte sur toute puissance de $x$ : $\lim_{x\to+\infty}x^{2}e^{-x}=$ [[0|zero]].
Indice : écris $x^2e^{-x}=\dfrac{x^2}{e^x}$ : le dénominateur grandit beaucoup plus vite.

### Convexité
Si $f''(x)\geqslant0$ sur $I$, alors $f$ est [[convexe]] sur $I$ et sa courbe est au-dessus de ses [[tangentes|tangente]].
Indice : pense à la forme d'un bol.

### Point d'inflexion
Quand $f''$ s'annule en [[changeant de signe|change de signe]], la courbe a un point d'[[inflexion]] : elle traverse sa tangente.
Indice : s'annuler ne suffit pas, il faut aussi un changement de…

### Équation de la tangente
L'équation de la tangente à la courbe de $f$ au point d'abscisse $a$ est $y=$ [[f'(a)(x-a)+f(a)|f'(a)(x - a) + f(a)|f'(a)x-f'(a)a+f(a)]].
Indice : coefficient directeur $f'(a)$, et la droite passe par le point $(a\,;f(a))$.

## Feynman

### Les variations d'une fonction
Mots : dérivée / f' ; signe ; positive / positif / > 0 ; croissante / croit / monte ; négative / negatif / < 0 ; décroissante / decroit / descend ; tableau
Aide : Explique le lien entre le **signe de la dérivée** et le **sens de variation** : $f'>0$ donne $f$ croissante, $f'<0$ donne $f$ décroissante, et on résume tout dans un **tableau** de variations.

### La convexité
Mots : dérivée seconde / f'' ; tangente / tangentes ; au-dessus ; convexe ; concave ; inflexion
Aide : Dis ce que $f''$ indique : $f''\geqslant0$, la fonction est **convexe** (courbe au-dessus de ses tangentes) ; $f''\leqslant0$, elle est **concave**. Quand $f''$ change de signe, c'est un point d'**inflexion**.

### Le théorème des valeurs intermédiaires
Mots : continue / continuité ; strictement ; croissante / décroissante / monotone ; entre / compris ; unique / une seule
Aide : Il faut trois choses : $f$ **continue**, **strictement monotone**, et $k$ **compris entre** les valeurs aux bornes. Alors l'équation $f(x)=k$ a une solution **unique**.

### Les asymptotes
Mots : limite ; infini ; horizontale ; verticale ; droite
Aide : Une **limite finie** en l'**infini** donne une asymptote **horizontale** ; une limite infinie en un point donne une asymptote **verticale**. Dans les deux cas, c'est une **droite** dont la courbe se rapproche.

## QCM

? Quelle est la dérivée de $f(x)=x\,e^{x}$ ?
- $e^{x}$
+ $(x+1)\,e^{x}$
- $x\,e^{x}$
- $(x-1)\,e^{x}$
> Dérivée d'un produit : $f'=1\cdot e^{x}+x\cdot e^{x}=(x+1)e^{x}$.

? Si $f'(x)<0$ sur $[a\,;b]$, alors $f$ est :
- croissante sur $[a\,;b]$
+ décroissante sur $[a\,;b]$
- constante sur $[a\,;b]$
- convexe sur $[a\,;b]$
> Le signe de la dérivée donne le sens de variation.

? $\displaystyle\lim_{x\to+\infty}x\,e^{-x}$ vaut :
- $+\infty$
- $1$
+ $0$
- $-\infty$
> Croissances comparées : l'exponentielle l'emporte sur $x$.

? Si $\displaystyle\lim_{x\to+\infty}f(x)=3$, la courbe admet :
- une asymptote verticale $x=3$
+ une asymptote horizontale $y=3$
- une tangente horizontale en $3$
- un maximum égal à $3$
> Une limite finie en $+\infty$ donne une asymptote horizontale.

? Pour $f(x)=\dfrac{1}{x-2}$, la droite $x=2$ est :
- une asymptote horizontale
+ une asymptote verticale
- une tangente
- un axe de symétrie
> $f(x)\to\pm\infty$ quand $x\to 2$ : asymptote verticale.

? La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation :
- $y=f(a)(x-a)+f'(a)$
+ $y=f'(a)(x-a)+f(a)$
- $y=f'(x)(a-x)+f(a)$
- $y=f(x)+f'(a)$
> Pente $f'(a)$, passage par le point $(a\,;f(a))$.

? Si $f''\ge 0$ sur un intervalle, $f$ est :
- concave
+ convexe
- décroissante
- paire
> $f''\ge 0$ : convexe, la courbe est au-dessus de ses tangentes.

? Si $f''$ s'annule en changeant de signe en $a$, le point d'abscisse $a$ est :
- un maximum
- un minimum
+ un point d'inflexion
- une asymptote
> La courbe change de convexité : c'est un point d'inflexion.

? Une fonction $f$ est paire si :
- $f(-x)=-f(x)$
+ $f(-x)=f(x)$
- $f(x+T)=f(x)$
- $f'(x)=0$
> La courbe est symétrique par rapport à l'axe des ordonnées.

? La dérivée de $e^{2x}$ est :
- $e^{2x}$
+ $2\,e^{2x}$
- $2x\,e^{2x}$
- $e^{2}$
> $(e^{u})'=u'e^{u}$ avec $u=2x$, $u'=2$.

? Pour montrer que $f(x)=k$ a une unique solution sur $I$, on utilise :
- le théorème de Pythagore
+ le théorème des valeurs intermédiaires et la stricte monotonie
- seulement la parité
- seulement la limite en $+\infty$
> $f$ continue et strictement monotone sur $I$, avec $k$ entre les valeurs aux bornes.

? Si $f'$ passe de $+$ à $-$ en $a$, alors $f(a)$ est :
- un minimum local
+ un maximum local
- un point d'inflexion
- une asymptote
> $f$ croît puis décroît : maximum local.

? $\displaystyle\lim_{x\to+\infty}\dfrac{\ln x}{x}$ vaut :
- $+\infty$
- $1$
+ $0$
- $-\infty$
> Croissances comparées : $x$ l'emporte sur $\ln x$.

? $\displaystyle\lim_{x\to0^+}x\ln x$ vaut :
- $-\infty$
+ $0$
- $1$
- $+\infty$
> Croissances comparées en $0$ : $x\ln x\to0$.

? $\displaystyle\lim_{x\to-\infty}e^{x}$ vaut :
- $-\infty$
- $1$
+ $0$
- $+\infty$
> L'exponentielle tend vers $0$ en $-\infty$ : la courbe a l'asymptote $y=0$.

? $\displaystyle\lim_{x\to+\infty}\dfrac{2x^2+1}{x^2-3}$ vaut :
- $+\infty$
+ $2$
- $1$
- $-\dfrac13$
> Factorise par $x^2$ en haut et en bas : il reste $\dfrac{2}{1}$.

? $\displaystyle\lim_{x\to0^+}\dfrac1x$ vaut :
- $0$
- $1$
- $-\infty$
+ $+\infty$
> On divise $1$ par un nombre positif de plus en plus petit.

? La dérivée de $f(x)=\ln(x^2+1)$ est :
- $\dfrac{1}{x^2+1}$
+ $\dfrac{2x}{x^2+1}$
- $2x\ln(x^2+1)$
- $\dfrac{x^2+1}{2x}$
> $(\ln u)'=\dfrac{u'}{u}$ avec $u=x^2+1$ et $u'=2x$.

? La dérivée de $f(x)=x\ln x$ sur $]0;+\infty[$ est :
- $\dfrac1x$
- $\ln x$
+ $\ln x+1$
- $x+\ln x$
> Produit : $1\times\ln x+x\times\dfrac1x=\ln x+1$.

? La dérivée de $f(x)=e^{-x^2}$ est :
- $e^{-x^2}$
- $-x^2e^{-x^2}$
+ $-2x\,e^{-x^2}$
- $-2x\,e^{-2x}$
> $(e^u)'=u'e^u$ avec $u=-x^2$, donc $u'=-2x$.

? Pour tout réel $x$, $e^{x}$ est :
+ strictement positif
- positif ou nul
- du signe de $x$
- strictement négatif si $x<0$
> L'exponentielle ne s'annule jamais et reste toujours $>0$.

? $\ln x>0$ équivaut à :
- $x>0$
+ $x>1$
- $x>e$
- $0<x<1$
> $\ln 1=0$ et $\ln$ est strictement croissante.

? $f$ est continue et strictement croissante sur $[0;2]$, avec $f(0)=-1$ et $f(2)=3$. L'équation $f(x)=0$ a sur $[0;2]$ :
- aucune solution
+ exactement une solution
- exactement deux solutions
- on ne peut pas savoir
> Corollaire du TVI : continue, strictement monotone, et $0$ est entre $-1$ et $3$.

? Une fonction dérivable sur un intervalle $I$ est :
+ continue sur $I$
- convexe sur $I$
- croissante sur $I$
- forcément positive sur $I$
> Dérivable implique continue (la réciproque est fausse : pense à $|x|$ en $0$).

? Si $f$ est convexe sur $I$, sa courbe est :
- en dessous de ses tangentes
+ au-dessus de ses tangentes
- au-dessus de l'axe des abscisses
- une droite
> Convexe : « en creux », au-dessus de ses tangentes.

? La courbe de $f(x)=x^3$ a un point d'inflexion en :
+ $x=0$
- $x=1$
- $x=-1$
- elle n'en a pas
> $f''(x)=6x$ s'annule en $0$ en changeant de signe.

? La fonction exponentielle est :
- concave sur $\mathbb{R}$
+ convexe sur $\mathbb{R}$
- convexe seulement sur $[0;+\infty[$
- ni convexe ni concave
> $(e^x)''=e^x>0$ partout.

? La fonction $\ln$ est sur $]0;+\infty[$ :
+ concave
- convexe
- décroissante
- négative
> $(\ln x)''=-\dfrac{1}{x^2}<0$.

? $\displaystyle\lim_{x\to+\infty}\dfrac{e^{x}}{x^3}$ vaut :
- $0$
- $1$
+ $+\infty$
- $3$
> Croissances comparées : l'exponentielle l'emporte sur toute puissance de $x$.

? Laquelle de ces formes est **indéterminée** ?
- $+\infty+\infty$
+ $+\infty-\infty$
- $\dfrac{1}{+\infty}$
- $5\times(+\infty)$
> « $\infty-\infty$ » : on ne peut pas conclure sans transformer l'expression.

? $\displaystyle\lim_{x\to+\infty}(x^2-3x)$ vaut :
- $0$
- $-\infty$
- $-3$
+ $+\infty$
> Factorise : $x^2\left(1-\dfrac3x\right)$, et $1-\dfrac3x\to1$.

? La dérivée de $f(x)=\dfrac{x-1}{x+2}$ est :
- $\dfrac{1}{(x+2)^2}$
+ $\dfrac{3}{(x+2)^2}$
- $\dfrac{-3}{(x+2)^2}$
- $\dfrac{2x+1}{(x+2)^2}$
> $\dfrac{1\times(x+2)-(x-1)\times1}{(x+2)^2}=\dfrac{3}{(x+2)^2}$.

? Si $f'(x)=(x-2)e^{x}$, alors $f$ est décroissante sur :
+ $]-\infty;2]$
- $[2;+\infty[$
- $\mathbb{R}$
- $]-\infty;0]$
> $e^x>0$, donc $f'$ a le signe de $x-2$ : négatif avant $2$.

? La solution de $e^{x}=5$ est :
- $x=e^5$
+ $x=\ln 5$
- $x=\dfrac5e$
- il n'y en a pas
> On applique $\ln$ des deux côtés : $x=\ln 5$.

? Si $f''(x)=-2$ pour tout réel $x$, alors $f$ est :
- convexe
+ concave
- constante
- croissante
> $f''<0$ partout : $f$ est concave.

## Flashcards

Domaine de définition :: Ensemble des réels $x$ pour lesquels $f(x)$ existe (dénominateur non nul, etc.).
Fonction paire :: $f(-x)=f(x)$ ; courbe symétrique par rapport à l'axe des ordonnées.
Fonction impaire :: $f(-x)=-f(x)$ ; courbe symétrique par rapport à l'origine.
Asymptote horizontale :: Droite $y=\ell$ quand $\lim_{x\to\pm\infty}f(x)=\ell$.
Asymptote verticale :: Droite $x=a$ quand $\lim_{x\to a}f(x)=\pm\infty$.
Croissances comparées :: $\dfrac{e^{x}}{x^{n}}\to+\infty$ et $x^{n}e^{-x}\to0$ en $+\infty$.
Signe de $f'$ et variations :: $f'\ge0$ : croissante ; $f'\le0$ : décroissante.
Extremum local :: $f'$ s'annule en changeant de signe : maximum ($+$ puis $-$) ou minimum ($-$ puis $+$).
Dérivée d'un produit :: $(uv)'=u'v+uv'$.
Dérivée d'un quotient :: $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^{2}}$.
Dérivée de $e^{u}$ :: $(e^{u})'=u'\,e^{u}$.
Fonction convexe :: $f''\ge0$ ; la courbe est au-dessus de ses tangentes.
Point d'inflexion :: $f''$ change de signe ; la courbe traverse sa tangente.
Équation de la tangente :: $y=f'(a)(x-a)+f(a)$.
Théorème des valeurs intermédiaires :: $f$ continue sur $[a\,;b]$ : elle prend toute valeur entre $f(a)$ et $f(b)$. Si de plus elle est strictement monotone, la solution est unique.

## Fiche

### Le plan (toujours le même)
1. **Domaine** → 2. **Parité** → 3. **Limites** et asymptotes → 4. **Dérivée**, signe, **variations** → 5. **Convexité** ($f''$) → 6. **Tangente**, tracé.

### Limites à connaître
- $\lim_{x\to+\infty}e^x=+\infty$ ; $\lim_{x\to-\infty}e^x=0$.
- **Croissances comparées** : $\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty$ ; $\lim_{x\to+\infty}x^ne^{-x}=0$.
- $\lim f=\ell$ en $\pm\infty$ : asymptote **horizontale** $y=\ell$ ; $\lim_{x\to a}f=\pm\infty$ : asymptote **verticale** $x=a$.

### Dérivées utiles
- $(uv)'=u'v+uv'$ ; $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ ; $(u^n)'=nu'u^{n-1}$ ; $(e^u)'=u'e^u$.

### Variations et convexité
- $f'\ge0$ : croissante ; $f'\le0$ : décroissante ; $f'$ change de signe en $a$ : **extremum** (max si $+\to-$, min si $-\to+$).
- $f''\ge0$ : **convexe** (au-dessus des tangentes) ; $f''\le0$ : **concave** ; $f''$ change de signe : point d'**inflexion**.
- Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.

### Rédaction type (solution unique)
> « $f$ est **continue** et **strictement monotone** sur $I$, et $k$ est compris entre $f(a)$ et $f(b)$, donc d'après le **théorème des valeurs intermédiaires**, l'équation $f(x)=k$ admet une **unique** solution sur $I$. »

> ⚠️ Pièges : écrire le domaine **en premier** ; $e^{-x}>0$ donc il ne change jamais le signe ; inflexion = $f''$ **change de signe**, pas seulement $f''=0$.
