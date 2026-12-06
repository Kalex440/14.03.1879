titre: Fonctions sinus et cosinus
niveau: Terminale
résumé: Cercle trigonométrique, parité et périodicité, dérivées, variations et courbes de sin et cos.
---
## Cours

### 1. Rappels : le cercle trigonométrique

Sur le cercle de centre $O$ et de rayon 1, le point $M$ associé au réel $x$ a pour coordonnées $(\cos x ; \sin x)$.

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $0$ |

> 💡 Pour tout réel $x$ : $-1 \leq \cos x \leq 1$, $-1 \leq \sin x \leq 1$ et $\cos^2 x + \sin^2 x = 1$ (Pythagore dans le cercle).

### 2. Parité et périodicité

- $\cos$ est **paire** : $\cos(-x) = \cos x$ (courbe symétrique par rapport à l'axe des ordonnées).
- $\sin$ est **impaire** : $\sin(-x) = -\sin x$ (courbe symétrique par rapport à l'origine).
- Les deux sont **$2\pi$-périodiques** : $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$.

> 💡 Grâce à la parité et à la périodicité, il suffit d'étudier ces fonctions sur $[0 ; \pi]$, puis de compléter la courbe par symétrie et translation.

### 3. Dérivées

$\sin$ et $\cos$ sont dérivables sur $\mathbb{R}$ et :

$$\sin' = \cos \qquad \cos' = -\sin$$

Avec une composée : $(\sin u)' = u'\cos u$ et $(\cos u)' = -u'\sin u$. En particulier $(\sin(ax + b))' = a\cos(ax + b)$.

Limite à connaître : $\lim_{x\to 0} \frac{\sin x}{x} = 1$ (c'est le nombre dérivé de $\sin$ en 0).

### 4. Variations sur $[0 ; \pi]$

| $x$ | $0$ | | $\frac{\pi}{2}$ | | $\pi$ |
|---|---|---|---|---|---|
| $\cos$ | $1$ | ↘ | $0$ | ↘ | $-1$ |
| $\sin$ | $0$ | ↗ | $1$ | ↘ | $0$ |

### 5. Les courbes

Les courbes de $\sin$ et $\cos$ sont des **sinusoïdes** : des vagues qui oscillent entre $-1$ et $1$, et se répètent tous les $2\pi$. La courbe de $\cos$ est celle de $\sin$ décalée de $\frac{\pi}{2}$ vers la gauche : $\cos x = \sin\left(x + \frac{\pi}{2}\right)$.

### 6. Équations simples

- $\cos x = \cos a \iff x = a + 2k\pi$ ou $x = -a + 2k\pi$ ($k$ entier).
- $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$ ($k$ entier).

### Sujets de bac

- « Étudier la fonction $f(x) = \cos(2x)$ » : périodicité ($\pi$), parité, dérivée $-2\sin(2x)$, variations.
- « Montrer que $f$ est solution d'une équation différentielle » avec $\sin$ et $\cos$.
- « Calculer une limite avec $\sin$ » : encadrement par $-1$ et $1$ + gendarmes.

## Exercices

### Exercice 1 — Valeurs remarquables

Durée : 5 min

Donne la valeur exacte de :

1. $\cos\left(\frac{2\pi}{3}\right)$
2. $\sin\left(-\frac{\pi}{6}\right)$
3. $\cos\left(\frac{7\pi}{3}\right)$

Indice : Place les points sur le cercle trigonométrique, utilise la parité et la périodicité.

Correction :

1. $\cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$ (symétrique de $\frac{\pi}{3}$ par rapport à l'axe des ordonnées).
2. $\sin$ est impaire : $\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2}$.
3. $\frac{7\pi}{3} = \frac{\pi}{3} + 2\pi$, donc $\cos\left(\frac{7\pi}{3}\right) = \frac{1}{2}$.

### Exercice 2 — Dériver

Durée : 10 min

Calcule la dérivée de :

1. $f(x) = 3\sin x - 2\cos x$
2. $g(x) = \cos(4x)$
3. $h(x) = x\sin x$
4. $k(x) = \sin^2 x$

Correction :

1. $f'(x) = 3\cos x + 2\sin x$.
2. $g'(x) = -4\sin(4x)$.
3. $h'(x) = \sin x + x\cos x$.
4. $k = u^2$ avec $u = \sin$ : $k'(x) = 2\cos x\sin x$.

### Exercice 3 — Parité et période

Durée : 10 min

Soit $f(x) = \cos(2x)$.

1. Montre que $f$ est paire.
2. Montre que $f$ est $\pi$-périodique.
3. Sur quel intervalle suffit-il de l'étudier ?

Correction :

1. $f(-x) = \cos(-2x) = \cos(2x) = f(x)$ car $\cos$ est paire.
2. $f(x + \pi) = \cos(2x + 2\pi) = \cos(2x) = f(x)$.
3. Période $\pi$ : on étudie sur un intervalle de longueur $\pi$, par exemple $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$, et la parité permet de se limiter à $\left[0 ; \frac{\pi}{2}\right]$.

### Exercice 4 — Étude de fonction

Durée : 15 min

Soit $f(x) = x - \sin x$ sur $\mathbb{R}$.

1. Calcule $f'(x)$ et montre que $f'(x) \geq 0$.
2. Déduis-en que pour tout $x \geq 0$, $\sin x \leq x$.

Correction :

1. $f'(x) = 1 - \cos x$. Comme $\cos x \leq 1$, on a $f'(x) \geq 0$, donc $f$ est croissante sur $\mathbb{R}$.
2. $f$ est croissante et $f(0) = 0$. Donc pour $x \geq 0$, $f(x) \geq f(0) = 0$, soit $x - \sin x \geq 0$, c'est-à-dire $\sin x \leq x$.

### Exercice 5 — Limite avec les gendarmes ⭐

Durée : 10 min

Détermine $\lim_{x\to+\infty} \frac{2 + \cos x}{x}$.

Correction :

$-1 \leq \cos x \leq 1$ donc $1 \leq 2 + \cos x \leq 3$, et pour $x > 0$ : $\frac{1}{x} \leq \frac{2 + \cos x}{x} \leq \frac{3}{x}$. Les deux encadrements tendent vers 0, donc d'après le théorème des gendarmes la limite vaut $0$.

## QCM

? $\cos\left(\frac{\pi}{3}\right)$ vaut :
+ $\frac{1}{2}$
- $\frac{\sqrt{3}}{2}$
- $\frac{\sqrt{2}}{2}$
> Valeur remarquable à connaître.

? La dérivée de $\sin$ est :
+ $\cos$
- $-\cos$
- $-\sin$
> $\sin' = \cos$.

? La dérivée de $\cos$ est :
- $\sin$
+ $-\sin$
- $\cos$
> Attention au signe moins.

? La fonction $\cos$ est :
+ paire
- impaire
- ni paire ni impaire
> $\cos(-x) = \cos(x)$.

? La période de $\sin$ est :
- $\pi$
+ $2\pi$
- $\frac{\pi}{2}$
> Un tour complet du cercle.

? $\cos^2 x + \sin^2 x$ vaut :
- $0$
+ $1$
- $2$
> C'est Pythagore dans le cercle de rayon 1.

? La dérivée de $\sin(3x)$ est :
- $\cos(3x)$
+ $3\cos(3x)$
- $-3\cos(3x)$
> $(\sin u)' = u'\cos u$.

? Sur $[0 ; \pi]$, la fonction $\cos$ est :
+ décroissante
- croissante
- croissante puis décroissante
> Elle passe de $1$ à $-1$.

? $\lim_{x\to 0} \frac{\sin x}{x}$ vaut :
- $0$
+ $1$
- $+\infty$
> C'est le nombre dérivé de $\sin$ en 0 : $\cos(0) = 1$.

? $\sin(\pi - x)$ est égal à :
+ $\sin x$
- $-\sin x$
- $\cos x$
> Les points associés à $x$ et $\pi - x$ sont symétriques par rapport à l'axe des ordonnées.

## Flashcards

Dérivée de $\sin$ :: $\cos$
Dérivée de $\cos$ :: $-\sin$
Dérivée de $\sin(ax+b)$ :: $a\cos(ax+b)$
Dérivée de $\cos(ax+b)$ :: $-a\sin(ax+b)$
Parité de $\cos$ et $\sin$ :: $\cos$ paire, $\sin$ impaire
Période de $\sin$ et $\cos$ :: $2\pi$
Relation fondamentale :: $\cos^2 x + \sin^2 x = 1$
$\lim_{x\to 0} \frac{\sin x}{x}$ :: $1$
$\cos\frac{\pi}{6}$, $\cos\frac{\pi}{4}$, $\cos\frac{\pi}{3}$ :: $\frac{\sqrt{3}}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{1}{2}$

## Textes à trous

### Parité

La fonction cosinus est [[paire]] : sa courbe est symétrique par rapport à l'axe des [[ordonnées]]. La fonction sinus est [[impaire]] : sa courbe est symétrique par rapport à l'[[origine]].

### Période

Les fonctions sinus et cosinus sont [[périodiques]] de période $2\pi$ : leur courbe se répète, c'est une [[sinusoïde]].

### Dérivées

La dérivée de sinus est [[cosinus]] et la dérivée de cosinus est l'opposé de [[sinus]].

### Encadrement

Pour tout réel $x$, $\cos x$ et $\sin x$ sont compris entre [[-1]] et [[1]]. Cet encadrement sert souvent avec le théorème des [[gendarmes]].

## Feynman

### Les dérivées de sin et cos
Mots : cos ; -sin / moins sinus ; cercle ; périodique ; u'
Aide : Explique comment dériver $\cos(5x)$ sans te tromper de signe.
