titre: Limites de fonctions
niveau: Terminale
résumé: Limites en l'infini et en un point, asymptotes, opérations, comparaison et croissances comparées avec l'exponentielle.
---
## Cours

### 1. Limite en l'infini

- $\lim_{x\to+\infty} f(x) = \ell$ : $f(x)$ se rapproche autant qu'on veut de $\ell$ quand $x$ devient grand. La droite $y = \ell$ est alors **asymptote horizontale** à la courbe en $+\infty$.
- $\lim_{x\to+\infty} f(x) = +\infty$ : $f(x)$ devient aussi grand qu'on veut.

Limites de référence en $+\infty$ : $x$, $x^2$, $x^n$, $\sqrt{x}$, $e^x$ tendent vers $+\infty$ ; $\frac{1}{x}$, $\frac{1}{x^n}$, $\frac{1}{\sqrt{x}}$, $e^{-x}$ tendent vers $0$.

En $-\infty$ : $e^x \to 0$, $x^2 \to +\infty$, $x^3 \to -\infty$.

### 2. Limite en un point

- $\lim_{x\to a} f(x) = +\infty$ (ou $-\infty$) : la droite $x = a$ est **asymptote verticale**.
- On distingue souvent la limite **à gauche** ($x \to a^-$, avec $x < a$) et **à droite** ($x \to a^+$, avec $x > a$).

Exemple : $\lim_{x\to 0^+} \frac{1}{x} = +\infty$ et $\lim_{x\to 0^-} \frac{1}{x} = -\infty$.

> 💡 Pour $\frac{1}{\text{quelque chose qui tend vers } 0}$, cherche le **signe** du dénominateur : $\frac{1}{0^+} = +\infty$ et $\frac{1}{0^-} = -\infty$.

### 3. Opérations

Mêmes règles et mêmes formes indéterminées que pour les suites : $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$.

- **Polynôme** en $\pm\infty$ : même limite que son terme de plus haut degré (on factorise par lui).
- **Quotient de polynômes** en $\pm\infty$ : même limite que le quotient des termes de plus haut degré.

### 4. Composition

Si $\lim_{x\to a} u(x) = b$ et $\lim_{X\to b} g(X) = c$, alors $\lim_{x\to a} g(u(x)) = c$.

Exemple : $\lim_{x\to+\infty} e^{-x^2}$. On pose $X = -x^2 \to -\infty$, et $e^X \to 0$. Donc $e^{-x^2} \to 0$.

### 5. Comparaison et gendarmes

Comme pour les suites :

- si $f(x) \geq g(x)$ pour $x$ assez grand et $g(x) \to +\infty$, alors $f(x) \to +\infty$ ;
- si $g(x) \leq f(x) \leq h(x)$ et $g$, $h$ ont la même limite $\ell$, alors $f(x) \to \ell$.

### 6. Croissances comparées

L'exponentielle « gagne » contre les puissances :

$$\lim_{x\to+\infty} \frac{e^x}{x^n} = +\infty \qquad \lim_{x\to-\infty} x^n e^x = 0$$

> 💡 « L'exponentielle l'emporte » : dans $\frac{e^x}{x}$ ou $xe^{-x}$, c'est l'exponentielle qui impose la limite.

### Sujets de bac

- « Déterminer les limites de $f$ aux bornes de son ensemble de définition. »
- « En déduire que la courbe admet une asymptote dont on donnera une équation. »
- « Lever une forme indéterminée » : factoriser par le terme le plus fort, ou utiliser les croissances comparées.

## Exercices

### Exercice 1 — Limites de polynômes et quotients

Durée : 10 min

Détermine les limites en $+\infty$ et en $-\infty$ :

1. $f(x) = -2x^3 + 5x^2 - 1$
2. $g(x) = \frac{3x^2 - 1}{x^2 + 4}$

Correction :

1. Même limite que $-2x^3$ : $\lim_{x\to+\infty} f(x) = -\infty$ et $\lim_{x\to-\infty} f(x) = +\infty$.
2. Même limite que $\frac{3x^2}{x^2} = 3$ : $g(x) \to 3$ en $+\infty$ et en $-\infty$. La droite $y = 3$ est asymptote horizontale.

### Exercice 2 — Asymptote verticale

Durée : 10 min

Soit $f(x) = \frac{2x + 1}{x - 3}$ définie sur $\mathbb{R} \setminus \{3\}$.

1. Calcule les limites de $f$ en $3$ à gauche et à droite.
2. Interprète graphiquement.

Indice : Quand $x \to 3$, le numérateur tend vers 7. Étudie le signe de $x - 3$.

Correction :

1. Numérateur $\to 7$. Si $x \to 3^+$, $x - 3 \to 0^+$ donc $f(x) \to +\infty$. Si $x \to 3^-$, $x - 3 \to 0^-$ donc $f(x) \to -\infty$.
2. La droite d'équation $x = 3$ est asymptote verticale à la courbe.

### Exercice 3 — Composition

Durée : 10 min

1. $\lim_{x\to+\infty} e^{\frac{1}{x}}$
2. $\lim_{x\to-\infty} \sqrt{x^2 + 1}$
3. $\lim_{x\to+\infty} e^{3 - 2x}$

Correction :

1. $\frac{1}{x} \to 0$ et $e^X \to e^0 = 1$ quand $X \to 0$. Donc la limite vaut $1$.
2. $x^2 + 1 \to +\infty$ et $\sqrt{X} \to +\infty$. Donc la limite vaut $+\infty$.
3. $3 - 2x \to -\infty$ et $e^X \to 0$. Donc la limite vaut $0$.

### Exercice 4 — Croissances comparées

Durée : 15 min

1. $\lim_{x\to+\infty} (e^x - x)$
2. $\lim_{x\to+\infty} x e^{-x}$
3. $\lim_{x\to-\infty} (x + 2)e^x$

Indice : Pour la 1, factorise par $x$ : $e^x - x = x\left(\frac{e^x}{x} - 1\right)$.

Correction :

1. Forme $\infty - \infty$. $e^x - x = x\left(\frac{e^x}{x} - 1\right)$. Par croissances comparées $\frac{e^x}{x} \to +\infty$, donc par produit la limite vaut $+\infty$.
2. $xe^{-x} = \frac{x}{e^x} = \frac{1}{\frac{e^x}{x}}$ et $\frac{e^x}{x} \to +\infty$, donc la limite vaut $0$.
3. $(x + 2)e^x = xe^x + 2e^x$. Par croissances comparées $xe^x \to 0$, et $e^x \to 0$. Donc la limite vaut $0$.

### Exercice 5 — Gendarmes ⭐

Durée : 10 min

Détermine $\lim_{x\to+\infty} \frac{x + \sin x}{x}$.

Correction :

$\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x}$. Pour $x > 0$, $-\frac{1}{x} \leq \frac{\sin x}{x} \leq \frac{1}{x}$, et les deux encadrements tendent vers 0. D'après le théorème des gendarmes, $\frac{\sin x}{x} \to 0$, donc la limite vaut $1$.

## QCM

? $\lim_{x\to+\infty} \frac{1}{x}$ vaut :
+ $0$
- $+\infty$
- $1$
> Diviser 1 par un nombre énorme donne un nombre minuscule.

? $\lim_{x\to-\infty} e^x$ vaut :
+ $0$
- $-\infty$
- $1$
> La courbe de l'exponentielle s'écrase sur l'axe des abscisses à gauche.

? $\lim_{x\to 0^-} \frac{1}{x}$ vaut :
- $+\infty$
+ $-\infty$
- $0$
> On divise 1 par un petit nombre négatif.

? Si $\lim_{x\to+\infty} f(x) = 2$, la courbe de $f$ admet :
+ une asymptote horizontale $y = 2$
- une asymptote verticale $x = 2$
- aucune asymptote
> Limite finie en l'infini : asymptote horizontale.

? Si $\lim_{x\to 1} f(x) = +\infty$, la courbe de $f$ admet :
- une asymptote horizontale $y = 1$
+ une asymptote verticale $x = 1$
- aucune asymptote
> Limite infinie en un point : asymptote verticale.

? $\lim_{x\to+\infty} \frac{5x^3 + x}{2x^3 - 1}$ vaut :
- $+\infty$
+ $\frac{5}{2}$
- $5$
> Quotient des termes de plus haut degré : $\frac{5x^3}{2x^3}$.

? $\lim_{x\to+\infty} \frac{e^x}{x^2}$ vaut :
- $0$
+ $+\infty$
- $1$
> Croissances comparées : l'exponentielle l'emporte.

? $\lim_{x\to-\infty} x e^x$ vaut :
+ $0$
- $-\infty$
- $+\infty$
> Croissances comparées : l'exponentielle l'emporte et tend vers 0.

? $\lim_{x\to+\infty} e^{-x}$ vaut :
+ $0$
- $+\infty$
- $-1$
> $-x \to -\infty$ et $e^X \to 0$ quand $X \to -\infty$.

? $\lim_{x\to-\infty} (x^3 - x)$ vaut :
+ $-\infty$
- $+\infty$
- $0$
> Même limite que $x^3$, qui tend vers $-\infty$.

## Flashcards

Asymptote horizontale :: $\lim_{x\to\pm\infty} f(x) = \ell$ : droite $y = \ell$
Asymptote verticale :: $\lim_{x\to a} f(x) = \pm\infty$ : droite $x = a$
Limite d'un polynôme en $\pm\infty$ :: Celle de son terme de plus haut degré
Limite d'un quotient de polynômes en $\pm\infty$ :: Celle du quotient des termes de plus haut degré
$\lim_{x\to+\infty} \frac{e^x}{x^n}$ :: $+\infty$ (croissances comparées)
$\lim_{x\to-\infty} x^n e^x$ :: $0$ (croissances comparées)
$\lim_{x\to-\infty} e^x$ :: $0$
$\frac{1}{0^+}$ et $\frac{1}{0^-}$ :: $+\infty$ et $-\infty$
Limite d'une composée $g(u(x))$ :: On cherche la limite $b$ de $u$, puis la limite de $g$ en $b$

## Textes à trous

### Asymptotes

Si $f$ a une limite finie $\ell$ en $+\infty$, la droite $y = \ell$ est asymptote [[horizontale]]. Si $f$ tend vers l'infini quand $x$ tend vers $a$, la droite $x = a$ est asymptote [[verticale]].

### Polynômes

En l'infini, un polynôme a la même limite que son terme de plus haut [[degré]]. Pour un quotient de polynômes, on fait le [[quotient]] des termes de plus haut degré.

### Croissances comparées

En $+\infty$, $\frac{e^x}{x}$ tend vers [[+∞]] et en $-\infty$, $xe^x$ tend vers [[0]] : on dit que l'[[exponentielle]] l'emporte sur les puissances de $x$.

### Signe au dénominateur

Pour une limite de la forme $\frac{1}{0}$, on étudie le [[signe]] du dénominateur. Si le dénominateur tend vers 0 par valeurs [[positives]], le quotient tend vers $+\infty$.

## Feynman

### Les croissances comparées
Mots : exponentielle ; puissance de x ; l'emporte / gagne ; forme indéterminée ; e^x/x
Aide : Explique pourquoi $\frac{e^x}{x}$ tend vers $+\infty$ alors que c'est une forme $\frac{\infty}{\infty}$.
