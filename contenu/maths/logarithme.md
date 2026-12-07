titre: Fonction logarithme népérien
niveau: Terminale
résumé: Définition, propriétés algébriques, équations et inéquations, dérivée, limites et croissances comparées.
---
## Cours

### 1. Définition

Pour tout réel $a > 0$, l'équation $e^x = a$ a une unique solution, notée $\ln(a)$. La fonction **logarithme népérien** est donc définie sur $]0 ; +\infty[$ et :

$$y = \ln(x) \iff x = e^y \quad (x > 0)$$

> 💡 $\ln$ « défait » ce que fait $\exp$ : $\ln(e^x) = x$ pour tout réel $x$, et $e^{\ln x} = x$ pour tout $x > 0$.

Valeurs à connaître : $\ln(1) = 0$ et $\ln(e) = 1$.

### 2. Propriétés algébriques

Pour $a > 0$, $b > 0$ et $n$ entier :

| Propriété | Formule |
|---|---|
| Produit | $\ln(ab) = \ln(a) + \ln(b)$ |
| Quotient | $\ln\left(\frac{a}{b}\right) = \ln(a) - \ln(b)$ |
| Inverse | $\ln\left(\frac{1}{a}\right) = -\ln(a)$ |
| Puissance | $\ln(a^n) = n\ln(a)$ |
| Racine | $\ln(\sqrt{a}) = \frac{1}{2}\ln(a)$ |

> 💡 Le logarithme transforme les **produits en sommes** : c'est pour ça qu'on l'a inventé (au XVIIᵉ siècle, pour simplifier les calculs des astronomes).

### 3. Équations et inéquations

Pour $a > 0$ et $b > 0$ :

- $\ln(a) = \ln(b) \iff a = b$
- $\ln(a) < \ln(b) \iff a < b$
- $e^x = k$ (avec $k > 0$) $\iff x = \ln(k)$

> 💡 Toujours commencer par chercher où l'expression est **définie** (ce qui est dans le $\ln$ doit être strictement positif).

Exemple : $2^n > 1000 \iff n\ln(2) > \ln(1000) \iff n > \frac{\ln(1000)}{\ln(2)} \approx 9{,}97$, donc $n \geq 10$.

### 4. Étude de la fonction ln

- $\ln$ est dérivable sur $]0 ; +\infty[$ et $\ln'(x) = \frac{1}{x}$.
- Comme $\frac{1}{x} > 0$, $\ln$ est **strictement croissante** sur $]0 ; +\infty[$.
- $\ln(x) < 0$ sur $]0 ; 1[$ et $\ln(x) > 0$ sur $]1 ; +\infty[$.
- $\ln$ est **concave** ($\ln''(x) = -\frac{1}{x^2} < 0$).
- Limites : $\lim_{x\to 0^+} \ln(x) = -\infty$ et $\lim_{x\to+\infty} \ln(x) = +\infty$.

Dérivée d'une composée : $(\ln u)' = \frac{u'}{u}$ (avec $u > 0$).

### 5. Croissances comparées

Les puissances de $x$ « gagnent » contre le logarithme :

$$\lim_{x\to+\infty} \frac{\ln(x)}{x} = 0 \qquad \lim_{x\to 0^+} x\ln(x) = 0$$

Et une limite à connaître : $\lim_{x\to 0} \frac{\ln(1+x)}{x} = 1$.

> 💡 Classement en $+\infty$ : $\ln(x) \ll x^n \ll e^x$. Le logarithme est la plus lente, l'exponentielle la plus rapide.

### Sujets de bac

- « Résoudre l'équation $e^{2x} = 5$ » ou « l'inéquation $0{,}9^n < 0{,}01$ » : on applique $\ln$ (attention, $\ln(0{,}9) < 0$ change le sens de l'inégalité quand on divise !).
- « Étudier la fonction $f(x) = x\ln(x) - x$ » : dérivée, variations, limites.
- « Déterminer le plus petit entier $n$ tel que… » : passage au logarithme.

## Exercices

### Exercice 1 — Simplifier

Durée : 10 min

Écris sous la forme $k\ln(2)$ ou $a\ln(2) + b\ln(3)$ :

1. $A = \ln(8)$
2. $B = \ln(12)$
3. $C = \ln\left(\frac{1}{16}\right)$
4. $D = \ln(18) - \ln(4)$

Correction :

1. $A = \ln(2^3) = 3\ln(2)$.
2. $B = \ln(4 \times 3) = 2\ln(2) + \ln(3)$.
3. $C = -\ln(16) = -4\ln(2)$.
4. $D = \ln\left(\frac{18}{4}\right) = \ln\left(\frac{9}{2}\right) = 2\ln(3) - \ln(2)$.

### Exercice 2 — Équations

Durée : 15 min

Résous :

1. $e^{x} = 7$
2. $e^{2x - 1} = 3$
3. $\ln(x) = 2$
4. $\ln(x - 1) = \ln(3)$

Correction :

1. $x = \ln(7)$.
2. $2x - 1 = \ln(3)$, donc $x = \frac{1 + \ln(3)}{2}$.
3. Définie pour $x > 0$ : $x = e^2$.
4. Définie pour $x > 1$ : $x - 1 = 3$, donc $x = 4$ (qui est bien $> 1$).

### Exercice 3 — Seuil avec le logarithme

Durée : 15 min

Un capital de 1000 € diminue de 5 % par an : $C_n = 1000 \times 0{,}95^n$. À partir de combien d'années est-il inférieur à 500 € ?

Indice : $\ln(0{,}95) < 0$ : quand on divise par un nombre négatif, on change le sens de l'inégalité.

Correction :

$1000 \times 0{,}95^n < 500 \iff 0{,}95^n < 0{,}5 \iff n\ln(0{,}95) < \ln(0{,}5)$.

Comme $\ln(0{,}95) < 0$ : $n > \frac{\ln(0{,}5)}{\ln(0{,}95)} \approx 13{,}5$. Donc à partir de $n = 14$ ans.

### Exercice 4 — Dérivées

Durée : 10 min

Calcule la dérivée de :

1. $f(x) = x\ln(x)$ sur $]0 ; +\infty[$
2. $g(x) = \ln(x^2 + 1)$ sur $\mathbb{R}$
3. $h(x) = \frac{\ln(x)}{x}$ sur $]0 ; +\infty[$

Correction :

1. $f'(x) = 1 \times \ln(x) + x \times \frac{1}{x} = \ln(x) + 1$.
2. $g'(x) = \frac{2x}{x^2 + 1}$.
3. $h'(x) = \frac{\frac{1}{x} \times x - \ln(x) \times 1}{x^2} = \frac{1 - \ln(x)}{x^2}$.

### Exercice 5 — Étude complète ⭐

Durée : 25 min

Soit $h(x) = \frac{\ln(x)}{x}$ sur $]0 ; +\infty[$.

1. Donne le signe de $h'(x)$ et dresse le tableau de variations de $h$.
2. Calcule les limites de $h$ en $0$ et en $+\infty$.
3. Combien l'équation $h(x) = 0{,}2$ a-t-elle de solutions ?

Correction :

1. $h'(x) = \frac{1 - \ln(x)}{x^2}$ a le signe de $1 - \ln(x)$, positif si $x < e$ et négatif si $x > e$. Donc $h$ est croissante sur $]0 ; e]$, décroissante sur $[e ; +\infty[$, avec un maximum $h(e) = \frac{1}{e} \approx 0{,}37$.
2. En $0^+$ : $\ln(x) \to -\infty$ et $\frac{1}{x} \to +\infty$, donc $h(x) \to -\infty$. En $+\infty$ : par croissances comparées, $h(x) \to 0$.
3. $0{,}2$ est entre $-\infty$ et $\frac{1}{e}$ sur $]0 ; e]$ : une solution (corollaire du TVI). Sur $[e ; +\infty[$, $h$ décroît de $\frac{1}{e}$ vers 0 et $0 < 0{,}2 < \frac{1}{e}$ : une autre solution. Donc **deux** solutions.

## QCM

? $\ln(1)$ vaut :
+ $0$
- $1$
- $e$
> Car $e^0 = 1$.

? $\ln(e^5)$ vaut :
- $e^5$
+ $5$
- $\ln(5)$
> $\ln$ et $\exp$ se « défont » mutuellement.

? $\ln(ab)$ est égal à :
- $\ln(a)\ln(b)$
+ $\ln(a) + \ln(b)$
- $\ln(a + b)$
> Le logarithme transforme les produits en sommes.

? $\ln(x^3)$ est égal à :
+ $3\ln(x)$
- $\ln(x)^3$
- $\ln(3x)$
> $\ln(a^n) = n\ln(a)$.

? L'ensemble de définition de $\ln$ est :
- $\mathbb{R}$
- $[0 ; +\infty[$
+ $]0 ; +\infty[$
> $\ln(0)$ n'existe pas, et ce qui est dans le $\ln$ doit être strictement positif.

? La dérivée de $\ln(x)$ est :
+ $\frac{1}{x}$
- $\ln(x)$
- $e^x$
> À connaître par cœur.

? La dérivée de $\ln(3x + 1)$ est :
- $\frac{1}{3x+1}$
+ $\frac{3}{3x+1}$
- $3\ln(3x+1)$
> $(\ln u)' = \frac{u'}{u}$.

? $\lim_{x\to 0^+} \ln(x)$ vaut :
+ $-\infty$
- $0$
- $+\infty$
> La courbe plonge le long de l'axe des ordonnées.

? $\lim_{x\to+\infty} \frac{\ln(x)}{x}$ vaut :
+ $0$
- $+\infty$
- $1$
> Croissances comparées : $x$ l'emporte sur $\ln(x)$.

? L'équation $e^x = -2$ :
- a pour solution $\ln(-2)$
+ n'a pas de solution
- a pour solution $-\ln(2)$
> $e^x > 0$ pour tout $x$.

? Résoudre $0{,}8^n < 0{,}1$ revient à :
- $n < \frac{\ln(0{,}1)}{\ln(0{,}8)}$
+ $n > \frac{\ln(0{,}1)}{\ln(0{,}8)}$
- $n > \ln(0{,}1) - \ln(0{,}8)$
> On divise par $\ln(0{,}8) < 0$ : le sens de l'inégalité change.

## Flashcards

Définition de $\ln(a)$ :: L'unique solution de $e^x = a$ (pour $a > 0$)
$\ln(1)$ et $\ln(e)$ :: $0$ et $1$
$\ln(ab)$ :: $\ln(a) + \ln(b)$
$\ln\left(\frac{a}{b}\right)$ :: $\ln(a) - \ln(b)$
$\ln(a^n)$ :: $n\ln(a)$
Dérivée de $\ln(x)$ :: $\frac{1}{x}$
Dérivée de $\ln(u)$ :: $\frac{u'}{u}$
Limites de $\ln$ :: $-\infty$ en $0^+$, $+\infty$ en $+\infty$
Croissances comparées avec $\ln$ :: $\frac{\ln x}{x} \to 0$ en $+\infty$ ; $x\ln x \to 0$ en $0^+$
Diviser une inégalité par $\ln(q)$ avec $0 < q < 1$ :: Changer le sens, car $\ln(q) < 0$

## Textes à trous

### Définition

Pour $a > 0$, $\ln(a)$ est l'unique solution de l'équation $e^x = a$. La fonction $\ln$ est la [[réciproque]] de l'exponentielle. On a $\ln(1) = $ [[0]] et $\ln(e) = $ [[1]].

### Propriétés

Le logarithme transforme les produits en [[sommes]] : $\ln(ab) = \ln(a) + \ln(b)$. Pour une puissance, $\ln(a^n) = $ [[n ln(a)]].

### La fonction ln

La fonction $\ln$ est définie sur $]0 ; +\infty[$, sa dérivée est [[1/x]]. Elle est strictement [[croissante]] et [[concave]].

### Inéquations

Pour résoudre $q^n < k$ avec $0 < q < 1$, on applique le logarithme. Comme $\ln(q)$ est [[négatif]], on [[change]] le sens de l'inégalité en divisant.

## Feynman

### Le logarithme
Mots : réciproque / exponentielle ; produit en somme ; positif / strictement positif ; 1/x ; croissante
Aide : Explique ce que « défait » le logarithme et pourquoi il n'est défini que pour $x > 0$.
