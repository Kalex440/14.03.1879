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

### Exercice 1 — Dérivées usuelles

Durée : 5 min

Calcule la dérivée de chaque fonction :

1. $f_1(x) = x^5$
2. $f_2(x) = 7$
3. $f_3(x) = 4x^3$
4. $f_4(x) = \sqrt{x} + \dfrac{1}{x}$ (pour $x>0$)

Indice : Utilise le tableau des dérivées usuelles : $(x^n)' = nx^{n-1}$, la dérivée d'une constante est $0$.
Indice : Pour $f_3$, $(ku)' = ku'$ ; pour $f_4$, la dérivée d'une somme est la somme des dérivées.

Correction :

1. $f_1'(x) = 5x^4$
2. $f_2'(x) = 0$ (fonction constante)
3. $f_3'(x) = 4 \times 3x^2 = 12x^2$
4. $f_4'(x) = \dfrac{1}{2\sqrt{x}} - \dfrac{1}{x^2}$

### Exercice 2 — Calculer des dérivées

Durée : 5 min

Calcule la dérivée de chaque fonction :

1. $f(x) = 3x^2 - 5x + 2$
2. $g(x) = x^3 + \dfrac{1}{x}$

Indice : Dérive chaque terme séparément : $(3x^2)' = 3 \times 2x$, $(-5x)' = -5$, $(2)' = 0$.
Indice : $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$.

Correction :

1. $f'(x) = 3 \times 2x - 5 = 6x - 5$
2. $g'(x) = 3x^2 - \dfrac{1}{x^2}$

### Exercice 3 — Le taux d'accroissement

Durée : 10 min

Soit $f(x) = x^2$ et $a = 3$.

1. Calcule le taux d'accroissement $\dfrac{f(3+h)-f(3)}{h}$ pour $h \neq 0$.
2. En déduire que $f$ est dérivable en $3$ et donner $f'(3)$.

Indice : Développe $(3+h)^2 = 9 + 6h + h^2$.
Indice : Simplifie par $h$, puis fais tendre $h$ vers $0$.

Correction :

1. $\dfrac{(3+h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$.
2. Quand $h$ tend vers $0$, $6 + h$ tend vers $6$ : $f$ est dérivable en $3$ et $f'(3) = 6$ (ce qu'on retrouve avec $f'(x) = 2x$).

### Exercice 4 — Tangente

Durée : 10 min

Soit $f(x) = x^2$. Donne l'équation de la tangente à la courbe au point d'abscisse $1$.

Indice : La formule est $y = f'(a)(x-a) + f(a)$ avec $a = 1$.
Indice : Calcule d'abord $f(1)$, puis $f'(x)$ et $f'(1)$.

Correction :

$f(1) = 1$ et $f'(x) = 2x$ donc $f'(1) = 2$.
Équation : $y = 2(x-1) + 1$, soit $y = 2x - 1$.

### Exercice 5 — Dérivée d'un produit

Durée : 10 min

Soit $f(x) = (2x+1)(x^2-3)$. Calcule $f'(x)$ de deux façons : avec la formule du produit, puis en développant d'abord.

Indice : Pose $u(x) = 2x+1$ et $v(x) = x^2-3$, puis utilise $(uv)' = u'v + uv'$.
Indice : En développant : $f(x) = 2x^3 + x^2 - 6x - 3$.

Correction :

Avec la formule : $u' = 2$, $v' = 2x$, donc $f'(x) = 2(x^2-3) + (2x+1)(2x) = 2x^2 - 6 + 4x^2 + 2x = 6x^2 + 2x - 6$.
En développant : $f(x) = 2x^3 + x^2 - 6x - 3$, donc $f'(x) = 6x^2 + 2x - 6$. Les deux méthodes donnent le même résultat.

### Exercice 6 — Dérivée d'un quotient

Durée : 10 min

Soit $f(x) = \dfrac{3x-1}{x+2}$ pour $x \neq -2$. Calcule $f'(x)$ et donne son signe.

Indice : Pose $u(x) = 3x-1$ et $v(x) = x+2$, puis utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.
Indice : Un carré est toujours positif : regarde le signe du numérateur.

Correction :

$u' = 3$ et $v' = 1$, donc $f'(x) = \dfrac{3(x+2) - (3x-1)}{(x+2)^2} = \dfrac{7}{(x+2)^2}$.
Le numérateur $7$ est positif et le dénominateur est un carré : $f'(x) > 0$. $f$ est croissante sur $]-\infty\,;-2[$ et sur $]-2\,;+\infty[$.

### Exercice 7 — Variations

Durée : 10 min

Étudie les variations de $f(x) = x^2 - 4x + 1$ sur $\mathbb{R}$.

Indice : Calcule $f'(x)$, puis cherche quand $f'(x) > 0$.
Indice : Là où $f'$ change de signe, $f$ admet un extremum : calcule sa valeur.

Correction :

$f'(x) = 2x - 4$. $f'(x) > 0 \iff x > 2$.
Donc $f$ est décroissante sur $]-\infty\,;2]$ et croissante sur $[2\,;+\infty[$.
Minimum en $x = 2$ : $f(2) = 4 - 8 + 1 = -3$.

### Exercice 8 — Variations d'une fonction de degré 3

Durée : 15 min

Soit $f(x) = x^3 - 12x + 5$ sur $\mathbb{R}$.

1. Calcule $f'(x)$ et factorise-la.
2. Dresse le tableau de signes de $f'$ puis le tableau de variations de $f$.
3. Donne les extremums locaux de $f$.

Indice : $f'(x) = 3x^2 - 12 = 3(x^2 - 4)$ : reconnais une identité remarquable.
Indice : $x^2 - 4 = (x-2)(x+2)$ s'annule en $-2$ et en $2$ ; entre les racines, le signe est celui de $-3$.

Correction :

1. $f'(x) = 3x^2 - 12 = 3(x-2)(x+2)$.
2. $f'(x) > 0$ sur $]-\infty\,;-2[$ et sur $]2\,;+\infty[$, $f'(x) < 0$ sur $]-2\,;2[$. Donc $f$ est croissante sur $]-\infty\,;-2]$, décroissante sur $[-2\,;2]$, croissante sur $[2\,;+\infty[$.
3. Maximum local : $f(-2) = -8 + 24 + 5 = 21$. Minimum local : $f(2) = 8 - 24 + 5 = -11$.

### Exercice 9 — Tangentes passant par un point ⭐

Durée : 20 min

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

### Exercice 10 — Dérivable ou pas en 0 ? ⭐

Durée : 20 min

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
| $f(x)$ | $k$ | $x$ | $x^2$ | $x^n$ | $\dfrac1x$ | $\sqrt x$ |
|---|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $1$ | $2x$ | $nx^{n-1}$ | $-\dfrac1{x^2}$ | $\dfrac1{2\sqrt x}$ |

### Opérations
- $(u+v)'=u'+v'$ et $(ku)'=ku'$
- $(uv)'=u'v+uv'$
- $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$

### Dérivée et variations
- $f'>0$ sur un intervalle : $f$ **croissante** ; $f'<0$ : $f$ **décroissante**.
- $f'$ s'annule **en changeant de signe** en $a$ : **extremum** en $a$.

> ⚠️ Pièges : $(uv)'\neq u'v'$ ; ne pas oublier le $-$ de $\left(\dfrac1x\right)'$ ; étudier le **signe** de $f'$, pas seulement ses zéros.
