titre: Compléments sur la dérivation
niveau: Terminale
résumé: Dérivée d'une fonction composée, dérivée seconde, convexité et point d'inflexion.
---
## Cours

### 1. Rappels de Première

| Fonction | Dérivée |
|---|---|
| $x^n$ | $nx^{n-1}$ |
| $\frac{1}{x}$ | $-\frac{1}{x^2}$ |
| $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ |
| $e^x$ | $e^x$ |
| $uv$ | $u'v + uv'$ |
| $\frac{u}{v}$ | $\frac{u'v - uv'}{v^2}$ |

### 2. Dérivée d'une fonction composée

Si $f(x) = g(u(x))$, alors :

$$f'(x) = u'(x) \times g'(u(x))$$

> 💡 Image des poupées russes : on dérive la poupée **extérieure** (en gardant l'intérieur), et on multiplie par la dérivée de la poupée **intérieure**.

Cas particuliers à connaître par cœur :

| Fonction | Dérivée |
|---|---|
| $e^{u}$ | $u'e^{u}$ |
| $u^n$ | $nu'u^{n-1}$ |
| $\sqrt{u}$ | $\frac{u'}{2\sqrt{u}}$ |
| $\frac{1}{u}$ | $-\frac{u'}{u^2}$ |
| $g(ax + b)$ | $a\,g'(ax + b)$ |

Exemple : $f(x) = e^{3x^2}$ donne $f'(x) = 6x\,e^{3x^2}$.

### 3. Dérivée seconde

La **dérivée seconde** $f''$ est la dérivée de $f'$. Exemple : $f(x) = x^3$, $f'(x) = 3x^2$, $f''(x) = 6x$.

### 4. Convexité

- $f$ est **convexe** sur $I$ si sa courbe est **au-dessus de toutes ses tangentes** (forme de bol, « ça sourit » 🙂).
- $f$ est **concave** sur $I$ si sa courbe est **en dessous de toutes ses tangentes** (forme de bosse, « ça fait la tête » 🙁).

Lien avec les dérivées :

$$f \text{ convexe sur } I \iff f' \text{ croissante sur } I \iff f'' \geq 0 \text{ sur } I$$

Fonctions de référence : $x^2$ et $e^x$ sont convexes sur $\mathbb{R}$ ; $\sqrt{x}$ est concave sur $[0 ; +\infty[$.

> 💡 Une fonction convexe est aussi en dessous de ses **cordes** : le segment entre deux points de la courbe est au-dessus de la courbe.

### 5. Point d'inflexion

Un **point d'inflexion** est un point où la courbe **traverse sa tangente** : la fonction change de convexité.

Si $f''$ s'annule **en changeant de signe** en $a$, alors le point d'abscisse $a$ est un point d'inflexion.

Exemple : $f(x) = x^3$, $f''(x) = 6x$ change de signe en 0 : l'origine est un point d'inflexion.

### Sujets de bac

- « Calculer $f'(x)$ » avec une composée $e^{u}$ : ne pas oublier le facteur $u'$.
- « Étudier la convexité de $f$ et déterminer ses points d'inflexion » : signe de $f''$.
- « En déduire que pour tout $x$, $e^x \geq x + 1$ » : courbe d'une fonction convexe au-dessus de sa tangente en 0.

## Exercices

### Exercice 1 — Dériver des composées

Durée : 10 min

Calcule la dérivée de :

1. $f(x) = e^{5x - 1}$
2. $g(x) = (2x + 3)^4$
3. $h(x) = \sqrt{x^2 + 1}$
4. $k(x) = e^{-x^2}$

Indice : Repère la fonction intérieure $u$ et calcule $u'$ d'abord.

Correction :

1. $u = 5x - 1$, $u' = 5$ : $f'(x) = 5e^{5x-1}$.
2. $u = 2x + 3$, $u' = 2$ : $g'(x) = 4 \times 2 \times (2x+3)^3 = 8(2x+3)^3$.
3. $u = x^2 + 1$, $u' = 2x$ : $h'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$.
4. $u = -x^2$, $u' = -2x$ : $k'(x) = -2x\,e^{-x^2}$.

### Exercice 2 — Dérivée seconde et convexité

Durée : 15 min

Soit $f(x) = x^3 - 6x^2 + 5$ sur $\mathbb{R}$.

1. Calcule $f'(x)$ et $f''(x)$.
2. Étudie la convexité de $f$.
3. Donne les coordonnées du point d'inflexion.

Correction :

1. $f'(x) = 3x^2 - 12x$ et $f''(x) = 6x - 12$.
2. $f''(x) \geq 0 \iff x \geq 2$. Donc $f$ est concave sur $]-\infty ; 2]$ et convexe sur $[2 ; +\infty[$.
3. $f''$ s'annule en changeant de signe en 2, et $f(2) = 8 - 24 + 5 = -11$. Le point d'inflexion est $(2 ; -11)$.

### Exercice 3 — Convexité avec l'exponentielle

Durée : 20 min

Soit $f(x) = x\,e^{x}$ sur $\mathbb{R}$.

1. Montre que $f'(x) = (x + 1)e^x$ et $f''(x) = (x + 2)e^x$.
2. Étudie la convexité de $f$ et donne le point d'inflexion.

Indice : $e^x > 0$ pour tout $x$ : le signe de $f''$ est celui de $x + 2$.

Correction :

1. Produit : $f'(x) = 1 \times e^x + x\,e^x = (x+1)e^x$. Puis $f''(x) = 1 \times e^x + (x+1)e^x = (x+2)e^x$.
2. $e^x > 0$, donc $f''(x)$ a le signe de $x + 2$. $f$ est concave sur $]-\infty ; -2]$ et convexe sur $[-2 ; +\infty[$. Point d'inflexion : $(-2 ; -2e^{-2})$.

### Exercice 4 — Une inégalité grâce à la convexité ⭐

Durée : 15 min

1. Donne l'équation de la tangente à la courbe de $\exp$ au point d'abscisse 0.
2. Déduis-en que pour tout réel $x$, $e^x \geq x + 1$.

Correction :

1. $\exp(0) = 1$ et $\exp'(0) = 1$, donc la tangente est $y = 1 \times (x - 0) + 1 = x + 1$.
2. La fonction $\exp$ est convexe sur $\mathbb{R}$ (car $\exp'' = \exp > 0$), donc sa courbe est au-dessus de toutes ses tangentes, en particulier de celle en 0. Donc $e^x \geq x + 1$ pour tout $x$.

### Exercice 5 — Lire la convexité sur un graphique

Durée : 10 min

On donne le tableau de signes de $f''$ :

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f''(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

1. Sur quels intervalles $f$ est-elle convexe ? Concave ?
2. Combien la courbe a-t-elle de points d'inflexion ?
3. Sur quel intervalle $f'$ est-elle décroissante ?

Correction :

1. Convexe sur $]-\infty ; -1]$ et sur $[3 ; +\infty[$ ; concave sur $[-1 ; 3]$.
2. Deux points d'inflexion, d'abscisses $-1$ et $3$ ($f''$ s'annule en changeant de signe).
3. $f'$ est décroissante là où $f'' \leq 0$, donc sur $[-1 ; 3]$.

## QCM

? La dérivée de $e^{2x}$ est :
- $e^{2x}$
+ $2e^{2x}$
- $2xe^{2x}$
> $(e^u)' = u'e^u$ avec $u = 2x$, $u' = 2$.

? La dérivée de $(3x+1)^2$ est :
- $2(3x+1)$
+ $6(3x+1)$
- $3(3x+1)^2$
> $(u^2)' = 2u'u = 2 \times 3 \times (3x+1)$.

? La dérivée de $e^{x^2}$ est :
- $e^{x^2}$
- $x^2 e^{x^2 - 1}$
+ $2x\,e^{x^2}$
> $u = x^2$ donc $u' = 2x$.

? $f$ est convexe sur $I$ si et seulement si :
+ $f'' \geq 0$ sur $I$
- $f' \geq 0$ sur $I$
- $f \geq 0$ sur $I$
> Convexe = $f'$ croissante = $f''$ positive.

? Une fonction convexe a sa courbe :
+ au-dessus de ses tangentes
- en dessous de ses tangentes
- au-dessus de l'axe des abscisses
> Forme de bol : les tangentes passent en dessous.

? Un point d'inflexion est un point où :
- $f'$ s'annule
+ la courbe traverse sa tangente
- $f$ s'annule
> La fonction change de convexité : $f''$ change de signe.

? La fonction $x \mapsto x^2$ est :
+ convexe sur $\mathbb{R}$
- concave sur $\mathbb{R}$
- ni l'un ni l'autre
> Sa dérivée seconde vaut 2, toujours positive.

? Si $f''(x) = x - 4$, la courbe de $f$ a un point d'inflexion d'abscisse :
- $0$
+ $4$
- $-4$
> $f''$ s'annule en 4 en changeant de signe.

? Si $f$ est concave sur $I$, alors $f'$ est :
- croissante sur $I$
+ décroissante sur $I$
- positive sur $I$
> Concave = $f''$ négative = $f'$ décroissante.

? La dérivée de $\sqrt{4x + 1}$ est :
+ $\frac{2}{\sqrt{4x + 1}}$
- $\frac{1}{2\sqrt{4x + 1}}$
- $\frac{4}{\sqrt{4x + 1}}$
> $\frac{u'}{2\sqrt{u}} = \frac{4}{2\sqrt{4x+1}}$.

## Flashcards

Dérivée de $g(u(x))$ :: $u'(x) \times g'(u(x))$
Dérivée de $e^{u}$ :: $u'e^{u}$
Dérivée de $u^n$ :: $nu'u^{n-1}$
Dérivée de $\sqrt{u}$ :: $\frac{u'}{2\sqrt{u}}$
Dérivée de $g(ax+b)$ :: $a\,g'(ax+b)$
Fonction convexe :: Courbe au-dessus de ses tangentes ; $f'$ croissante ; $f'' \geq 0$
Fonction concave :: Courbe en dessous de ses tangentes ; $f'$ décroissante ; $f'' \leq 0$
Point d'inflexion :: La courbe traverse sa tangente ; $f''$ s'annule en changeant de signe
Inégalité classique de convexité :: $e^x \geq x + 1$ pour tout réel $x$

## Textes à trous

### Fonctions composées

Pour dériver $g(u(x))$, on dérive la fonction [[extérieure]] en gardant l'intérieur, puis on multiplie par la dérivée de la fonction [[intérieure]]. Par exemple, la dérivée de $e^{u}$ est $u'e^{u}$.

### Convexité

Une fonction [[convexe]] a sa courbe au-dessus de ses tangentes. Sa dérivée est [[croissante]] et sa dérivée seconde est [[positive]].

### Concavité

Une fonction [[concave]] a sa courbe en dessous de ses tangentes. Sa dérivée seconde est [[négative]].

### Point d'inflexion

En un point d'[[inflexion]], la courbe traverse sa [[tangente]]. Cela arrive quand $f''$ s'annule en changeant de [[signe]].

## Feynman

### La convexité
Mots : dérivée seconde / f'' ; tangentes ; convexe ; concave ; inflexion
Aide : Explique ce que donne le signe de $f''$.
