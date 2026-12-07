titre: Primitives et équations différentielles
niveau: Terminale
résumé: Primitives usuelles, équations différentielles y' = f, y' = ay et y' = ay + b, condition initiale.
---
## Cours

### 1. Équation différentielle et primitive

Une **équation différentielle** est une équation dont l'inconnue est une **fonction** $y$, et qui fait intervenir sa dérivée $y'$.

Une **primitive** de $f$ sur $I$ est une fonction $F$ telle que $F' = f$ sur $I$. Autrement dit, $F$ est une solution de l'équation différentielle $y' = f$.

> 💡 Chercher une primitive, c'est **dériver à l'envers** : « quelle fonction a pour dérivée $f$ ? »

### 2. Toutes les primitives

Si $F$ est une primitive de $f$ sur un intervalle $I$, les primitives de $f$ sont les fonctions $x \mapsto F(x) + C$, avec $C$ réel.

Il existe **une seule** primitive qui prend une valeur donnée en un point donné (condition initiale).

### 3. Primitives usuelles

| $f(x)$ | une primitive $F(x)$ | sur |
|---|---|---|
| $k$ | $kx$ | $\mathbb{R}$ |
| $x^n$ ($n \neq -1$) | $\frac{x^{n+1}}{n+1}$ | $\mathbb{R}$ (ou $]0;+\infty[$ si $n < 0$) |
| $\frac{1}{x}$ | $\ln(x)$ | $]0 ; +\infty[$ |
| $\frac{1}{\sqrt{x}}$ | $2\sqrt{x}$ | $]0 ; +\infty[$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $\cos x$ | $\sin x$ | $\mathbb{R}$ |
| $\sin x$ | $-\cos x$ | $\mathbb{R}$ |

Avec une fonction $u$ :

| $f$ | une primitive |
|---|---|
| $u'e^{u}$ | $e^{u}$ |
| $u'u^n$ ($n \neq -1$) | $\frac{u^{n+1}}{n+1}$ |
| $\frac{u'}{u}$ ($u > 0$) | $\ln(u)$ |
| $\frac{u'}{\sqrt{u}}$ | $2\sqrt{u}$ |

> 💡 Toujours **vérifier en dérivant** : si $F' = f$, c'est gagné.

### 4. L'équation $y' = ay$

Les solutions de $y' = ay$ ($a$ réel) sont les fonctions :

$$y(x) = C e^{ax}, \quad C \in \mathbb{R}$$

Image : une population qui grandit proportionnellement à sa taille (bactéries), ou une quantité qui fond proportionnellement à elle-même (radioactivité, $a < 0$).

### 5. L'équation $y' = ay + b$

Pour $a \neq 0$, les solutions de $y' = ay + b$ sont :

$$y(x) = C e^{ax} - \frac{b}{a}, \quad C \in \mathbb{R}$$

La fonction constante $x \mapsto -\frac{b}{a}$ est la **solution particulière constante** (on la trouve en posant $y' = 0$).

> 💡 Méthode : solution générale = solution de $y' = ay$ + une solution particulière.

### 6. Condition initiale

Avec une condition du type $y(0) = y_0$, on trouve la valeur de $C$ et la solution est **unique**.

### Sujets de bac

- « Vérifier que $F$ est une primitive de $f$ » : on dérive $F$.
- « Résoudre $y' = -0{,}5y + 10$ avec $y(0) = 4$ » (refroidissement, médicament, population).
- « Montrer que $g$ est solution de $(E)$ si et seulement si $g - h$ est solution de $y' = ay$ » (solution particulière non constante).

## Exercices

### Exercice 1 — Primitives usuelles

Durée : 10 min

Donne une primitive de chaque fonction :

1. $f(x) = 3x^2 - 4x + 1$
2. $g(x) = \frac{1}{x^2}$ sur $]0 ; +\infty[$
3. $h(x) = e^{2x}$
4. $k(x) = \cos x + \frac{1}{x}$ sur $]0 ; +\infty[$

Indice : $\frac{1}{x^2} = x^{-2}$, et pour $e^{2x}$ pense à $u'e^u$ avec $u' = 2$.

Correction :

1. $F(x) = x^3 - 2x^2 + x$.
2. $x^{-2}$ a pour primitive $\frac{x^{-1}}{-1} = -\frac{1}{x}$.
3. $h(x) = \frac{1}{2} \times 2e^{2x}$, donc $H(x) = \frac{1}{2}e^{2x}$.
4. $K(x) = \sin x + \ln(x)$.

### Exercice 2 — Primitives avec u

Durée : 15 min

Donne une primitive de :

1. $f(x) = 2x\,e^{x^2}$
2. $g(x) = \frac{2x}{x^2 + 1}$
3. $h(x) = (3x + 1)^4$

Correction :

1. Forme $u'e^u$ avec $u = x^2$ : $F(x) = e^{x^2}$.
2. Forme $\frac{u'}{u}$ avec $u = x^2 + 1 > 0$ : $G(x) = \ln(x^2 + 1)$.
3. $u = 3x + 1$, $u' = 3$ : $h = \frac{1}{3} \times u'u^4$, donc $H(x) = \frac{1}{3} \times \frac{(3x+1)^5}{5} = \frac{(3x+1)^5}{15}$.

### Exercice 3 — Primitive avec condition

Durée : 10 min

Trouve la primitive $F$ de $f(x) = 6x + 2$ telle que $F(1) = 0$.

Correction :

Les primitives sont $F(x) = 3x^2 + 2x + C$. $F(1) = 3 + 2 + C = 0$, donc $C = -5$ et $F(x) = 3x^2 + 2x - 5$.

### Exercice 4 — Équation $y' = ay$

Durée : 10 min

Résous $y' = -3y$ avec $y(0) = 5$.

Correction :

Les solutions sont $y(x) = Ce^{-3x}$. $y(0) = C = 5$. Donc $y(x) = 5e^{-3x}$.

### Exercice 5 — Refroidissement d'un café

Durée : 20 min

La température $T(t)$ (en °C) d'un café, $t$ en minutes, vérifie $T' = -0{,}1T + 2$ et $T(0) = 80$.

1. Trouve la solution constante.
2. Résous l'équation et donne $T(t)$.
3. Quelle est la limite de $T$ en $+\infty$ ? Interprète.
4. Au bout de combien de minutes le café est-il à moins de 40 °C ?

Correction :

1. $0 = -0{,}1T + 2$ donne $T = 20$.
2. $T(t) = Ce^{-0{,}1t} + 20$ et $T(0) = C + 20 = 80$, donc $C = 60$ : $T(t) = 60e^{-0{,}1t} + 20$.
3. $e^{-0{,}1t} \to 0$, donc $T(t) \to 20$ : le café finit à la température de la pièce, 20 °C.
4. $60e^{-0{,}1t} + 20 < 40 \iff e^{-0{,}1t} < \frac{1}{3} \iff -0{,}1t < -\ln 3 \iff t > 10\ln 3 \approx 11$. Au bout d'environ 11 minutes.

### Exercice 6 — Solution particulière non constante ⭐

Durée : 20 min

On considère $(E) : y' = 2y - 4x$.

1. Trouve les réels $m$ et $p$ tels que $h(x) = mx + p$ soit solution de $(E)$.
2. Montre que $g$ est solution de $(E)$ si et seulement si $g - h$ est solution de $y' = 2y$.
3. Déduis-en les solutions de $(E)$.

Correction :

1. $h' = m$ et $2h - 4x = 2mx + 2p - 4x$. On veut $m = (2m - 4)x + 2p$ pour tout $x$ : $2m - 4 = 0$ et $2p = m$. Donc $m = 2$, $p = 1$ : $h(x) = 2x + 1$.
2. $g$ solution $\iff g' = 2g - 4x$. Comme $h' = 2h - 4x$, en soustrayant : $g' - h' = 2(g - h)$. Donc $g$ est solution de $(E)$ si et seulement si $g - h$ est solution de $y' = 2y$.
3. $g - h = Ce^{2x}$, donc $g(x) = Ce^{2x} + 2x + 1$, $C \in \mathbb{R}$.

## QCM

? $F$ est une primitive de $f$ si :
+ $F' = f$
- $f' = F$
- $F = f$
> On dérive la primitive pour retrouver la fonction.

? Une primitive de $x^3$ est :
- $3x^2$
+ $\frac{x^4}{4}$
- $x^4$
> $\frac{x^{n+1}}{n+1}$ avec $n = 3$.

? Une primitive de $\frac{1}{x}$ sur $]0 ; +\infty[$ est :
+ $\ln(x)$
- $-\frac{1}{x^2}$
- $e^x$
> Car $\ln'(x) = \frac{1}{x}$.

? Une primitive de $\sin x$ est :
- $\cos x$
+ $-\cos x$
- $-\sin x$
> $(-\cos)' = \sin$.

? Une primitive de $e^{3x}$ est :
- $3e^{3x}$
+ $\frac{1}{3}e^{3x}$
- $e^{3x}$
> En dérivant $\frac{1}{3}e^{3x}$ on retrouve $e^{3x}$.

? Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle, alors :
+ $F - G$ est constante
- $F = G$
- $F \times G = 1$
> Les primitives diffèrent d'une constante.

? Les solutions de $y' = 4y$ sont :
+ $Ce^{4x}$
- $4e^{x}$
- $Ce^{x} + 4$
> $y' = ay$ a pour solutions $Ce^{ax}$.

? La solution constante de $y' = 2y + 6$ est :
- $3$
+ $-3$
- $6$
> $0 = 2y + 6$ donne $y = -3$.

? Les solutions de $y' = -y + 5$ sont :
+ $Ce^{-x} + 5$
- $Ce^{x} + 5$
- $Ce^{-x} - 5$
> $Ce^{ax} - \frac{b}{a}$ avec $a = -1$, $b = 5$.

? Une primitive de $\frac{2x}{x^2 + 3}$ est :
+ $\ln(x^2 + 3)$
- $\frac{1}{x^2 + 3}$
- $2\ln(x)$
> Forme $\frac{u'}{u}$.

## Flashcards

Primitive de $f$ :: Fonction $F$ telle que $F' = f$
Toutes les primitives :: $F(x) + C$, $C$ réel
Primitive de $x^n$ ($n \neq -1$) :: $\frac{x^{n+1}}{n+1}$
Primitive de $\frac{1}{x}$ :: $\ln(x)$ sur $]0;+\infty[$
Primitive de $u'e^u$ :: $e^u$
Primitive de $\frac{u'}{u}$ :: $\ln(u)$ (si $u > 0$)
Primitive de $\cos$ et de $\sin$ :: $\sin$ et $-\cos$
Solutions de $y' = ay$ :: $Ce^{ax}$
Solutions de $y' = ay + b$ ($a \neq 0$) :: $Ce^{ax} - \frac{b}{a}$
Condition initiale :: Elle fixe la constante $C$ : solution unique

## Textes à trous

### Primitives

Une [[primitive]] de $f$ est une fonction $F$ dont la [[dérivée]] est $f$. Deux primitives d'une même fonction sur un intervalle diffèrent d'une [[constante]].

### Vérifier

Pour vérifier qu'une fonction est une primitive, on la [[dérive]]. Une primitive de $\frac{1}{x}$ est [[ln(x)]].

### Équation y' = ay

Les solutions de $y' = ay$ sont les fonctions $x \mapsto Ce^{ax}$. Une condition [[initiale]] comme $y(0) = 3$ permet de trouver $C$ : la solution est alors [[unique]].

### Équation y' = ay + b

Pour résoudre $y' = ay + b$, on cherche d'abord la solution [[constante]] en posant $y' = 0$ : on trouve $-\frac{b}{a}$. On lui ajoute les solutions de $y' = ay$.

## Feynman

### L'équation y' = ay + b
Mots : solution constante / particulière ; Ce^(ax) ; condition initiale ; unique ; -b/a
Aide : Explique les trois étapes pour résoudre l'équation du café qui refroidit.
