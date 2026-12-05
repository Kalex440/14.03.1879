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

### 4. Opérations

- $(u+v)' = u'+v'$
- $(ku)' = ku'$
- $(uv)' = u'v+uv'$
- $\left(\dfrac{u}{v}\right)' = \dfrac{u'v-uv'}{v^2}$

### 5. Dérivée et variations

- Si $f'(x) > 0$ sur un intervalle, $f$ est **croissante** sur cet intervalle.
- Si $f'(x) < 0$, $f$ est **décroissante**.
- Si $f'$ s'annule **en changeant de signe** en $a$, $f$ admet un **extremum** en $a$.

## Exercices

### Exercice 1 — Calculer des dérivées

Calcule la dérivée de chaque fonction :

1. $f(x) = 3x^2 - 5x + 2$
2. $g(x) = x^3 + \dfrac{1}{x}$

Correction :

1. $f'(x) = 3 \times 2x - 5 = 6x - 5$
2. $g'(x) = 3x^2 - \dfrac{1}{x^2}$

### Exercice 2 — Tangente

Soit $f(x) = x^2$. Donne l'équation de la tangente à la courbe au point d'abscisse $1$.

Correction :

$f(1) = 1$ et $f'(x) = 2x$ donc $f'(1) = 2$.
Équation : $y = 2(x-1) + 1$, soit $y = 2x - 1$.

### Exercice 3 — Variations

Étudie les variations de $f(x) = x^2 - 4x + 1$ sur $\mathbb{R}$.

Correction :

$f'(x) = 2x - 4$. $f'(x) > 0 \iff x > 2$.
Donc $f$ est décroissante sur $]-\infty\,;2]$ et croissante sur $[2\,;+\infty[$.
Minimum en $x = 2$ : $f(2) = 4 - 8 + 1 = -3$.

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
