titre: Calcul intégral
niveau: Terminale
résumé: Aire sous la courbe, intégrale et primitive, linéarité, Chasles, positivité, valeur moyenne, intégration par parties.
---
## Cours

### 1. Intégrale et aire

Le repère est orthogonal et l'**unité d'aire** (u.a.) est l'aire du rectangle construit sur les vecteurs unités.

Si $f$ est **continue et positive** sur $[a ; b]$, l'**intégrale** de $a$ à $b$ de $f$, notée $\int_a^b f(x)\,dx$, est l'**aire** (en u.a.) du domaine compris entre la courbe, l'axe des abscisses et les droites $x = a$ et $x = b$.

> 💡 Image : $\int$ est un grand S, comme « Somme ». On additionne une infinité de rectangles très fins, de hauteur $f(x)$ et de largeur $dx$.

### 2. Calcul avec une primitive

Si $f$ est continue sur $[a ; b]$ et $F$ est une primitive de $f$ :

$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$

Exemple : $\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3} - 0 = \frac{8}{3}$.

Conséquence : la fonction $x \mapsto \int_a^x f(t)\,dt$ est **la** primitive de $f$ qui s'annule en $a$.

### 3. Propriétés

- **Linéarité** : $\int_a^b \big(\alpha f(x) + \beta g(x)\big)\,dx = \alpha\int_a^b f(x)\,dx + \beta\int_a^b g(x)\,dx$.
- **Relation de Chasles** : $\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx$.
- **Positivité** : si $f \geq 0$ sur $[a ; b]$ (avec $a \leq b$), alors $\int_a^b f(x)\,dx \geq 0$.
- **Ordre** : si $f \leq g$ sur $[a ; b]$, alors $\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.

> 💡 Si $f$ est **négative**, l'intégrale est **l'opposé** de l'aire. L'aire entre deux courbes avec $f \geq g$ est $\int_a^b \big(f(x) - g(x)\big)\,dx$.

### 4. Valeur moyenne

La **valeur moyenne** de $f$ sur $[a ; b]$ (avec $a < b$) est :

$$\mu = \frac{1}{b - a}\int_a^b f(x)\,dx$$

Image : si on « aplatit » le domaine sous la courbe en un rectangle de même aire et de largeur $b - a$, sa hauteur est $\mu$.

### 5. Intégration par parties

Si $u$ et $v$ sont dérivables à dérivées continues sur $[a ; b]$ :

$$\int_a^b u(x)v'(x)\,dx = \Big[u(x)v(x)\Big]_a^b - \int_a^b u'(x)v(x)\,dx$$

> 💡 On choisit $u$ = ce qui se **simplifie en dérivant** (souvent un polynôme, ou $\ln x$) et $v'$ = ce qu'on sait **primitiver** (souvent $e^x$, $\cos x$).

Exemple : $\int_0^1 xe^x\,dx$. On pose $u = x$, $v' = e^x$, donc $u' = 1$, $v = e^x$ :

$$\int_0^1 xe^x\,dx = \Big[xe^x\Big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1$$

### Sujets de bac

- « Calculer l'aire du domaine compris entre la courbe et l'axe des abscisses » : intégrale + unité d'aire.
- « À l'aide d'une intégration par parties, calculer $\int_1^e x\ln(x)\,dx$. »
- « Calculer la valeur moyenne de $f$ sur $[a ; b]$. »
- « Suite d'intégrales $I_n = \int_0^1 x^n e^x\,dx$ » : sens de variation (positivité, ordre), relation de récurrence par parties.

## Exercices

### Exercice 1 — Calculs directs

Durée : 10 min

Calcule :

1. $\int_1^3 (2x + 1)\,dx$
2. $\int_0^1 e^x\,dx$
3. $\int_1^e \frac{1}{x}\,dx$
4. $\int_0^{\pi} \sin x\,dx$

Correction :

1. $\Big[x^2 + x\Big]_1^3 = 12 - 2 = 10$.
2. $\Big[e^x\Big]_0^1 = e - 1$.
3. $\Big[\ln x\Big]_1^e = 1 - 0 = 1$.
4. $\Big[-\cos x\Big]_0^{\pi} = -\cos\pi + \cos 0 = 1 + 1 = 2$.

### Exercice 2 — Aire sous une courbe

Durée : 10 min

Soit $f(x) = -x^2 + 4$. Calcule l'aire, en u.a., du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites $x = 0$ et $x = 2$.

Indice : Vérifie d'abord que $f$ est positive sur $[0 ; 2]$.

Correction :

Sur $[0 ; 2]$, $x^2 \leq 4$ donc $f(x) \geq 0$. L'aire vaut $\int_0^2 (-x^2 + 4)\,dx = \left[-\frac{x^3}{3} + 4x\right]_0^2 = -\frac{8}{3} + 8 = \frac{16}{3}$ u.a.

### Exercice 3 — Aire entre deux courbes

Durée : 15 min

Soit $f(x) = x$ et $g(x) = x^2$ sur $[0 ; 1]$.

1. Montre que $g \leq f$ sur $[0 ; 1]$.
2. Calcule l'aire du domaine entre les deux courbes.

Correction :

1. $f(x) - g(x) = x - x^2 = x(1 - x) \geq 0$ sur $[0 ; 1]$.
2. $\int_0^1 (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$ u.a.

### Exercice 4 — Valeur moyenne

Durée : 10 min

La température (en °C) pendant une journée est modélisée par $T(t) = 15 + 5\sin\left(\frac{\pi t}{12}\right)$, $t \in [0 ; 12]$ en heures. Calcule la température moyenne entre 0 h et 12 h.

Correction :

$\mu = \frac{1}{12}\int_0^{12} \left(15 + 5\sin\left(\frac{\pi t}{12}\right)\right)dt$.

Une primitive de $\sin\left(\frac{\pi t}{12}\right)$ est $-\frac{12}{\pi}\cos\left(\frac{\pi t}{12}\right)$. Donc :

$\int_0^{12} \ldots\,dt = \left[15t - \frac{60}{\pi}\cos\left(\frac{\pi t}{12}\right)\right]_0^{12} = 180 + \frac{60}{\pi} + \frac{60}{\pi} = 180 + \frac{120}{\pi}$.

$\mu = 15 + \frac{10}{\pi} \approx 18{,}2$ °C.

### Exercice 5 — Intégration par parties

Durée : 15 min

Calcule $I = \int_1^e \ln(x)\,dx$.

Indice : Écris $\ln(x) = 1 \times \ln(x)$, avec $u = \ln x$ et $v' = 1$.

Correction :

$u = \ln x$, $u' = \frac{1}{x}$, $v' = 1$, $v = x$.

$I = \Big[x\ln x\Big]_1^e - \int_1^e \frac{1}{x} \times x\,dx = (e - 0) - \int_1^e 1\,dx = e - (e - 1) = 1$.

### Exercice 6 — Suite d'intégrales ⭐

Durée : 25 min

Pour tout entier $n \geq 0$, on pose $I_n = \int_0^1 x^n e^{-x}\,dx$.

1. Montre que $I_n \geq 0$.
2. Montre que $(I_n)$ est décroissante.
3. Déduis-en que $(I_n)$ converge.

Correction :

1. Sur $[0 ; 1]$, $x^n e^{-x} \geq 0$, donc par positivité $I_n \geq 0$.
2. $I_{n+1} - I_n = \int_0^1 x^n(x - 1)e^{-x}\,dx$. Sur $[0 ; 1]$, $x - 1 \leq 0$ et $x^n e^{-x} \geq 0$, donc l'intégrande est négative et $I_{n+1} - I_n \leq 0$.
3. $(I_n)$ est décroissante et minorée par 0, donc elle converge (théorème de convergence monotone).

## QCM

? Si $F$ est une primitive de $f$, $\int_a^b f(x)\,dx$ vaut :
+ $F(b) - F(a)$
- $F(a) - F(b)$
- $f(b) - f(a)$
> On évalue la primitive en haut moins en bas.

? $\int_0^1 2x\,dx$ vaut :
+ $1$
- $2$
- $\frac{1}{2}$
> $\Big[x^2\Big]_0^1 = 1$.

? Si $f$ est continue et positive sur $[a ; b]$, $\int_a^b f(x)\,dx$ représente :
+ l'aire sous la courbe, en unités d'aire
- la longueur de la courbe
- la pente moyenne
> C'est la définition géométrique de l'intégrale.

? La relation de Chasles s'écrit :
+ $\int_a^b f + \int_b^c f = \int_a^c f$
- $\int_a^b f \times \int_b^c f = \int_a^c f$
- $\int_a^b f = \int_b^a f$
> On « recolle » les intervalles.

? $\int_a^a f(x)\,dx$ vaut :
+ $0$
- $f(a)$
- $1$
> Un domaine de largeur nulle a une aire nulle.

? $\int_b^a f(x)\,dx$ est égal à :
- $\int_a^b f(x)\,dx$
+ $-\int_a^b f(x)\,dx$
- $0$
> Inverser les bornes change le signe.

? La valeur moyenne de $f$ sur $[a ; b]$ est :
+ $\frac{1}{b-a}\int_a^b f(x)\,dx$
- $\frac{f(a) + f(b)}{2}$
- $\int_a^b f(x)\,dx$
> On divise l'aire par la largeur de l'intervalle.

? Si $f \leq g$ sur $[a ; b]$ avec $a \leq b$, alors :
+ $\int_a^b f \leq \int_a^b g$
- $\int_a^b f \geq \int_a^b g$
- on ne peut rien dire
> C'est la propriété de l'ordre (conservation de l'inégalité).

? Dans une intégration par parties de $\int x e^x\,dx$, on choisit :
+ $u = x$ et $v' = e^x$
- $u = e^x$ et $v' = x$
- $u = xe^x$ et $v' = 1$
> $x$ se simplifie en dérivant ($u' = 1$), et $e^x$ se primitive facilement.

? $\int_0^{\pi} \cos x\,dx$ vaut :
+ $0$
- $2$
- $-2$
> $\Big[\sin x\Big]_0^{\pi} = 0 - 0$ : les aires au-dessus et en dessous de l'axe se compensent.

## Flashcards

Intégrale d'une fonction continue positive :: Aire sous la courbe, en unités d'aire
Calcul d'une intégrale :: $F(b) - F(a)$ avec $F$ primitive de $f$
Linéarité :: $\int (\alpha f + \beta g) = \alpha\int f + \beta\int g$
Relation de Chasles :: $\int_a^b f + \int_b^c f = \int_a^c f$
Positivité :: $f \geq 0$ sur $[a;b]$ donc $\int_a^b f \geq 0$
Aire entre deux courbes ($f \geq g$) :: $\int_a^b (f - g)$
Valeur moyenne :: $\frac{1}{b-a}\int_a^b f(x)\,dx$
Intégration par parties :: $\int_a^b uv' = \Big[uv\Big]_a^b - \int_a^b u'v$
$x \mapsto \int_a^x f(t)\,dt$ :: La primitive de $f$ qui s'annule en $a$

## Textes à trous

### Intégrale et aire

Si $f$ est continue et [[positive]] sur $[a;b]$, l'intégrale de $a$ à $b$ de $f$ est l'[[aire]] sous la courbe, exprimée en unités d'aire.

### Calcul

Pour calculer une intégrale, on cherche une [[primitive]] $F$ de $f$, puis on calcule $F(b) - F(a)$.

### Propriétés

La relation de [[Chasles]] permet de découper l'intervalle. La [[linéarité]] permet de sortir les constantes et de séparer les sommes. La [[valeur moyenne]] de $f$ sur $[a;b]$ est l'intégrale divisée par $b - a$.

### Par parties

Dans une intégration par [[parties]], on choisit pour $u$ la fonction qui se simplifie en [[dérivant]], et pour $v'$ celle qu'on sait facilement [[primitiver]].

## Feynman

### L'intégrale
Mots : aire ; primitive ; F(b) - F(a) ; rectangles / somme ; positive
Aide : Explique le lien entre l'aire sous une courbe et une primitive.
