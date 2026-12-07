titre: Continuité
niveau: Terminale
résumé: Fonction continue, « dérivable implique continue », théorème des valeurs intermédiaires et son corollaire.
---
## Cours

### 1. Fonction continue

Une fonction $f$ est **continue en $a$** si $\lim_{x\to a} f(x) = f(a)$. Elle est **continue sur un intervalle** $I$ si elle est continue en tout point de $I$.

> 💡 Image : une fonction continue se trace **sans lever le crayon**.

Les fonctions usuelles (polynômes, $\frac{1}{x}$, $\sqrt{x}$, $\exp$, $\ln$, $\sin$, $\cos$) sont continues sur leur ensemble de définition. Les sommes, produits, quotients et composées de fonctions continues sont continues.

Contre-exemple : la fonction **partie entière** fait des « sauts » à chaque entier : elle n'est pas continue en ces points.

### 2. Dérivable implique continue

Si $f$ est **dérivable** en $a$, alors $f$ est **continue** en $a$.

> 💡 La réciproque est **fausse** : $x \mapsto \lvert x \rvert$ est continue en 0 mais pas dérivable en 0 (la courbe fait un « coin »).

### 3. Continuité et suites

Si $u_n \to \ell$ et si $f$ est continue en $\ell$, alors $f(u_n) \to f(\ell)$.

Conséquence : si $u_{n+1} = f(u_n)$ converge vers $\ell$ et $f$ est continue, alors $\ell = f(\ell)$ (on dit que $\ell$ est un **point fixe** de $f$).

### 4. Théorème des valeurs intermédiaires (TVI)

Si $f$ est **continue** sur $[a ; b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet **au moins une** solution dans $[a ; b]$.

Image : si tu montes d'une altitude de 200 m à 800 m sans téléporter, tu passes forcément par l'altitude 500 m.

### 5. Corollaire : la solution unique

Si $f$ est **continue** et **strictement monotone** sur $[a ; b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a ; b]$.

> 💡 Rédaction type : « $f$ est continue et strictement croissante sur $[a ; b]$, $f(a) < k < f(b)$, donc d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x) = k$ admet une unique solution $\alpha$ dans $[a ; b]$. »

Ça marche aussi sur un intervalle ouvert ou infini, en remplaçant $f(a)$ et $f(b)$ par les limites aux bornes.

### 6. Trouver une valeur approchée

Par **balayage** (à la calculatrice, avec un pas de plus en plus petit) ou par **dichotomie** (on coupe l'intervalle en deux à chaque étape) :

```
def dichotomie(a, b, k, precision):
    while b - a > precision:
        m = (a + b) / 2
        if (f(a) - k) * (f(m) - k) <= 0:
            b = m
        else:
            a = m
    return a, b
```

### Sujets de bac

- « Démontrer que l'équation $f(x) = 0$ admet une unique solution $\alpha$ sur $[0 ; 2]$ » : continuité + stricte monotonie + valeurs aux bornes.
- « Donner un encadrement de $\alpha$ d'amplitude $10^{-2}$ » : balayage à la calculatrice.
- « En déduire le signe de $f(x)$ selon les valeurs de $x$. »

## Exercices

### Exercice 1 — Continue ou pas ?

Durée : 5 min

Dis si chaque fonction est continue sur l'intervalle donné :

1. $f(x) = x^3 - 2x + 7$ sur $\mathbb{R}$.
2. $g(x) = \frac{1}{x - 2}$ sur $[0 ; 5]$.
3. $h(x) = e^{x}\sqrt{x}$ sur $[0 ; +\infty[$.

Correction :

1. Oui : c'est un polynôme.
2. Non : $g$ n'est pas définie en 2, qui est dans $[0 ; 5]$.
3. Oui : produit de deux fonctions continues sur $[0 ; +\infty[$.

### Exercice 2 — Au moins une solution

Durée : 10 min

Soit $f(x) = x^3 + x - 1$. Montre que l'équation $f(x) = 0$ a au moins une solution dans $[0 ; 1]$.

Correction :

$f$ est continue sur $[0 ; 1]$ (polynôme). $f(0) = -1 < 0$ et $f(1) = 1 > 0$. Comme $0$ est compris entre $f(0)$ et $f(1)$, d'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ a au moins une solution dans $[0 ; 1]$.

### Exercice 3 — Solution unique

Durée : 15 min

On reprend $f(x) = x^3 + x - 1$.

1. Étudie les variations de $f$ sur $\mathbb{R}$.
2. Montre que $f(x) = 0$ a une unique solution $\alpha$ sur $\mathbb{R}$.
3. Donne un encadrement de $\alpha$ d'amplitude $10^{-2}$.

Indice : Pour la question 2, calcule les limites de $f$ en $-\infty$ et $+\infty$.

Correction :

1. $f'(x) = 3x^2 + 1 > 0$, donc $f$ est strictement croissante sur $\mathbb{R}$.
2. $\lim_{x\to-\infty} f(x) = -\infty$ et $\lim_{x\to+\infty} f(x) = +\infty$. $f$ est continue et strictement croissante sur $\mathbb{R}$ et $0$ est compris entre ces limites, donc d'après le corollaire du TVI, l'équation $f(x) = 0$ a une unique solution $\alpha$.
3. À la calculatrice : $f(0{,}68) \approx -0{,}006 < 0$ et $f(0{,}69) \approx 0{,}018 > 0$, donc $0{,}68 < \alpha < 0{,}69$.

### Exercice 4 — Avec l'exponentielle

Durée : 15 min

Soit $g(x) = e^x + x$ sur $\mathbb{R}$.

1. Montre que $g$ est strictement croissante.
2. Montre que $g(x) = 0$ a une unique solution $\beta$, et que $-1 < \beta < 0$.
3. Déduis-en le signe de $g(x)$.

Correction :

1. $g'(x) = e^x + 1 > 0$, donc $g$ est strictement croissante sur $\mathbb{R}$.
2. $g$ est continue et strictement croissante sur $[-1 ; 0]$, $g(-1) = e^{-1} - 1 \approx -0{,}63 < 0$ et $g(0) = 1 > 0$. D'après le corollaire du TVI, $g(x) = 0$ a une unique solution $\beta \in\, ]-1 ; 0[$. Comme $g$ est strictement croissante sur $\mathbb{R}$, il n'y en a pas d'autre ailleurs.
3. $g$ est croissante et $g(\beta) = 0$ : $g(x) < 0$ si $x < \beta$ et $g(x) > 0$ si $x > \beta$.

### Exercice 5 — Dérivable ou continue ? ⭐

Durée : 10 min

Vrai ou faux ? Justifie.

1. Une fonction continue en $a$ est dérivable en $a$.
2. Une fonction dérivable sur $I$ est continue sur $I$.
3. Si $f$ est continue sur $[0 ; 1]$ avec $f(0) = 2$ et $f(1) = 5$, alors $f$ prend la valeur 3.

Correction :

1. Faux : contre-exemple $x \mapsto \lvert x \rvert$ en 0.
2. Vrai : c'est le théorème « dérivable implique continue ».
3. Vrai : 3 est entre 2 et 5, et le TVI s'applique.

## QCM

? Une fonction continue sur un intervalle :
+ se trace sans lever le crayon
- est forcément dérivable
- est forcément croissante
> C'est l'idée intuitive de la continuité.

? « Dérivable implique continue » signifie :
+ toute fonction dérivable est continue
- toute fonction continue est dérivable
- une fonction est dérivable si et seulement si elle est continue
> La réciproque est fausse.

? La fonction valeur absolue en 0 est :
- dérivable et continue
+ continue mais pas dérivable
- ni continue ni dérivable
> Sa courbe fait un coin en 0.

? Le TVI permet de montrer qu'une équation a :
+ au moins une solution
- exactement deux solutions
- aucune solution
> Le TVI seul donne l'existence. Avec la stricte monotonie, on a l'unicité.

? Pour avoir une solution unique, il faut que $f$ soit :
- seulement continue
+ continue et strictement monotone
- seulement strictement monotone
> C'est le corollaire du théorème des valeurs intermédiaires.

? $f$ est continue sur $[1 ; 3]$, $f(1) = -2$ et $f(3) = 4$. L'équation $f(x) = 0$ :
+ a au moins une solution dans $[1 ; 3]$
- n'a pas de solution
- a exactement une solution
> $0$ est entre $-2$ et $4$. Sans monotonie, on ne sait pas s'il y en a une seule.

? Si $u_n \to 2$ et $f$ est continue en 2, alors $f(u_n)$ tend vers :
- 2
+ $f(2)$
- 0
> La continuité permet de « passer à la limite ».

? La partie entière est :
- continue sur $\mathbb{R}$
+ discontinue en chaque entier
- dérivable sur $\mathbb{R}$
> Elle fait un saut à chaque entier.

? Pour encadrer une solution à $10^{-2}$ près, on peut utiliser :
+ un balayage ou une dichotomie
- une dérivée seconde
- un produit scalaire
> On réduit l'intervalle jusqu'à la précision voulue.

? $f$ est continue et strictement décroissante sur $[0 ; 5]$, $f(0) = 10$, $f(5) = -3$. L'équation $f(x) = 7$ a :
- aucune solution
+ une unique solution
- deux solutions
> $7$ est entre $-3$ et $10$, et $f$ est strictement monotone.

## Flashcards

Fonction continue en $a$ :: $\lim_{x\to a} f(x) = f(a)$
Dérivable et continue :: Dérivable implique continue ; la réciproque est fausse
Contre-exemple « continue mais pas dérivable » :: $x \mapsto \lvert x \rvert$ en 0
Théorème des valeurs intermédiaires :: $f$ continue sur $[a;b]$, $k$ entre $f(a)$ et $f(b)$ : $f(x)=k$ a au moins une solution
Corollaire du TVI :: Continue + strictement monotone : solution unique
Continuité et suites :: $u_n \to \ell$ et $f$ continue en $\ell$ donc $f(u_n) \to f(\ell)$
Dichotomie :: Couper l'intervalle en deux et garder la moitié où la fonction change de signe

## Textes à trous

### Continuité

Une fonction [[continue]] se trace sans lever le crayon. Toute fonction [[dérivable]] est continue, mais la réciproque est [[fausse]].

### TVI

Si $f$ est continue sur $[a;b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ a au [[moins]] une solution : c'est le théorème des valeurs [[intermédiaires]].

### Solution unique

Si en plus $f$ est strictement [[monotone]], la solution est [[unique]].

### Valeur approchée

Pour encadrer la solution, on peut faire un [[balayage]] à la calculatrice, ou une [[dichotomie]] en coupant l'intervalle en deux à chaque étape.

## Réponse libre

### Théorème des valeurs intermédiaires
L'équation $f(x)=k$ admet une [[unique|seule]] solution, d'après le théorème des [[valeurs intermédiaires|tvi]], car $f$ est continue et strictement [[monotone|croissante|décroissante]].
Indice : le théorème parle des valeurs prises « entre » $f(a)$ et $f(b)$.

## Feynman

### Le TVI
Mots : continue ; sans lever le crayon ; entre f(a) et f(b) ; au moins une solution ; strictement monotone / unique
Aide : Explique avec l'image de la randonnée en montagne.
