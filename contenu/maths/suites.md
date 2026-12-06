titre: Suites et limites de suites
niveau: Terminale
résumé: Récurrence, limites, opérations, comparaison et gendarmes, suites géométriques, suites monotones bornées.
---
## Cours

### 1. Le raisonnement par récurrence

Pour démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \geq n_0$ :

1. **Initialisation** : on vérifie $P(n_0)$.
2. **Hérédité** : on suppose $P(n)$ vraie pour un entier $n \geq n_0$ (hypothèse de récurrence) et on démontre $P(n+1)$.
3. **Conclusion** : par récurrence, $P(n)$ est vraie pour tout $n \geq n_0$.

> 💡 Image : des dominos. Le premier tombe (initialisation), et chaque domino fait tomber le suivant (hérédité). Donc ils tombent tous.

### 2. Limite d'une suite

- $(u_n)$ **converge** vers $\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d'un certain rang. On note $\lim\limits_{n \to +\infty} u_n = \ell$.
- $(u_n)$ tend vers $+\infty$ si tout intervalle $]A ; +\infty[$ contient tous les termes à partir d'un certain rang.
- Une suite qui ne converge pas est dite **divergente** (elle tend vers l'infini, ou n'a pas de limite, comme $(-1)^n$).

Limites de référence : $n$, $n^2$, $\sqrt{n}$, $n^k$ tendent vers $+\infty$ ; $\frac{1}{n}$, $\frac{1}{n^2}$, $\frac{1}{\sqrt{n}}$ tendent vers $0$.

### 3. Opérations sur les limites

Les règles sont « naturelles », sauf **4 formes indéterminées** :

$$\infty - \infty \qquad 0 \times \infty \qquad \frac{\infty}{\infty} \qquad \frac{0}{0}$$

> 💡 Face à une forme indéterminée, on **transforme l'écriture** : on factorise par le terme le plus fort (souvent la plus grande puissance de $n$).

Exemple : $u_n = n^2 - 3n = n^2\left(1 - \frac{3}{n}\right)$. Or $1 - \frac{3}{n} \to 1$ et $n^2 \to +\infty$, donc par produit $u_n \to +\infty$.

### 4. Théorèmes de comparaison et des gendarmes

- **Comparaison** : si $u_n \geq v_n$ à partir d'un certain rang et $v_n \to +\infty$, alors $u_n \to +\infty$. (Le plancher monte, donc tout ce qui est au-dessus monte.)
- Si $u_n \leq w_n$ et $w_n \to -\infty$, alors $u_n \to -\infty$.
- **Gendarmes** : si $v_n \leq u_n \leq w_n$ à partir d'un certain rang et si $v_n$ et $w_n$ tendent vers **la même limite** $\ell$, alors $u_n \to \ell$.

Exemple : $-1 \leq (-1)^n \leq 1$ donc $-\frac{1}{n} \leq \frac{(-1)^n}{n} \leq \frac{1}{n}$, et les deux gendarmes tendent vers 0. Donc $\frac{(-1)^n}{n} \to 0$.

### 5. Suites géométriques

Pour $q$ réel :

| $q$ | $q \leq -1$ | $-1 < q < 1$ | $q = 1$ | $q > 1$ |
|---|---|---|---|---|
| $\lim q^n$ | pas de limite | $0$ | $1$ | $+\infty$ |

Somme des premières puissances, pour $q \neq 1$ : $1 + q + q^2 + \cdots + q^n = \frac{1 - q^{n+1}}{1 - q}$.

> 💡 Attention : cette somme contient $n+1$ termes (de $q^0$ à $q^n$).

### 6. Suites monotones bornées

- **Théorème de convergence monotone** : une suite **croissante et majorée** converge ; une suite **décroissante et minorée** converge.
- Une suite croissante non majorée tend vers $+\infty$.

> 💡 Le théorème dit que la limite **existe**, mais ne donne pas sa valeur. Pour une suite $u_{n+1} = f(u_n)$ avec $f$ continue, la limite $\ell$ vérifie $\ell = f(\ell)$.

### Sujets de bac

- « Démontrer par récurrence que $0 \leq u_n \leq u_{n+1} \leq 5$. »
- « En déduire que la suite converge » : croissante et majorée, donc convergente (théorème de convergence monotone).
- « Déterminer la limite » : résoudre $\ell = f(\ell)$.
- « Étudier une suite auxiliaire $v_n = u_n - \ell$ » : montrer qu'elle est géométrique, puis exprimer $u_n$ en fonction de $n$.
- « Écrire un algorithme (Python) qui donne le premier rang $n$ tel que $u_n > A$. »

## Exercices

### Exercice 1 — Limites directes

Durée : 10 min

Détermine la limite de chaque suite :

1. $u_n = 3n^2 + n - 5$
2. $v_n = 2 + \frac{1}{n}$
3. $w_n = 4 \times 0{,}5^n$
4. $t_n = 1{,}2^n - 3$

Correction :

1. $3n^2 \to +\infty$ et $n - 5 \to +\infty$, donc par somme $u_n \to +\infty$.
2. $\frac{1}{n} \to 0$ donc $v_n \to 2$.
3. $-1 < 0{,}5 < 1$ donc $0{,}5^n \to 0$ et $w_n \to 0$.
4. $1{,}2 > 1$ donc $1{,}2^n \to +\infty$ et $t_n \to +\infty$.

### Exercice 2 — Lever une forme indéterminée

Durée : 15 min

1. $u_n = n^2 - 5n$
2. $v_n = \frac{2n^2 + 1}{n^2 + 3n}$
3. $w_n = \frac{3^n - 2^n}{3^n}$

Indice : Factorise par le terme le plus fort, en haut et en bas.

Correction :

1. Forme $\infty - \infty$. $u_n = n^2\left(1 - \frac{5}{n}\right)$ ; $1 - \frac{5}{n} \to 1$ et $n^2 \to +\infty$, donc $u_n \to +\infty$.
2. Forme $\frac{\infty}{\infty}$. $v_n = \frac{n^2\left(2 + \frac{1}{n^2}\right)}{n^2\left(1 + \frac{3}{n}\right)} = \frac{2 + \frac{1}{n^2}}{1 + \frac{3}{n}} \to \frac{2}{1} = 2$.
3. $w_n = 1 - \left(\frac{2}{3}\right)^n$ et $-1 < \frac{2}{3} < 1$, donc $w_n \to 1$.

### Exercice 3 — Comparaison et gendarmes

Durée : 15 min

1. Montre que $u_n = n + \cos(n)$ tend vers $+\infty$.
2. Montre que $v_n = \frac{\sin(n)}{n^2}$ tend vers $0$.

Indice : $-1 \leq \cos(n) \leq 1$ et $-1 \leq \sin(n) \leq 1$.

Correction :

1. $\cos(n) \geq -1$ donc $u_n \geq n - 1$. Or $n - 1 \to +\infty$, donc d'après le théorème de comparaison, $u_n \to +\infty$.
2. Pour $n \geq 1$, $-\frac{1}{n^2} \leq v_n \leq \frac{1}{n^2}$. Les deux suites encadrantes tendent vers 0, donc d'après le théorème des gendarmes, $v_n \to 0$.

### Exercice 4 — Récurrence

Durée : 20 min

Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \frac{1}{2}u_n + 2$.

1. Démontre par récurrence que pour tout $n$, $u_n \leq u_{n+1} \leq 4$.
2. Déduis-en que $(u_n)$ converge, puis trouve sa limite.

Indice : La fonction $f(x) = \frac{1}{2}x + 2$ est croissante : si $a \leq b$, alors $f(a) \leq f(b)$.

Correction :

1. Soit $P(n)$ : « $u_n \leq u_{n+1} \leq 4$ ».
   - Initialisation : $u_0 = 1$ et $u_1 = 2{,}5$. On a bien $1 \leq 2{,}5 \leq 4$, donc $P(0)$ est vraie.
   - Hérédité : on suppose $u_n \leq u_{n+1} \leq 4$. La fonction $f$ est croissante, donc $f(u_n) \leq f(u_{n+1}) \leq f(4)$, c'est-à-dire $u_{n+1} \leq u_{n+2} \leq 4$. Donc $P(n+1)$ est vraie.
   - Conclusion : par récurrence, $P(n)$ est vraie pour tout $n$.
2. $(u_n)$ est croissante et majorée par 4, donc elle converge (théorème de convergence monotone) vers $\ell$. Comme $f$ est continue, $\ell = \frac{1}{2}\ell + 2$, donc $\ell = 4$.

### Exercice 5 — Suite auxiliaire géométrique

Durée : 20 min

On reprend $u_0 = 1$ et $u_{n+1} = \frac{1}{2}u_n + 2$. On pose $v_n = u_n - 4$.

1. Montre que $(v_n)$ est géométrique.
2. Exprime $v_n$, puis $u_n$, en fonction de $n$.
3. Retrouve la limite de $(u_n)$.

Correction :

1. $v_{n+1} = u_{n+1} - 4 = \frac{1}{2}u_n - 2 = \frac{1}{2}(u_n - 4) = \frac{1}{2}v_n$. Donc $(v_n)$ est géométrique de raison $\frac{1}{2}$ et de premier terme $v_0 = -3$.
2. $v_n = -3 \times \left(\frac{1}{2}\right)^n$, donc $u_n = 4 - 3 \times \left(\frac{1}{2}\right)^n$.
3. $\left(\frac{1}{2}\right)^n \to 0$ donc $u_n \to 4$.

### Exercice 6 — Seuil en Python

Durée : 10 min

On reprend $u_0 = 1$, $u_{n+1} = \frac{1}{2}u_n + 2$. Complète la fonction pour qu'elle renvoie le premier rang $n$ tel que $u_n > 3{,}99$.

```
def seuil():
    u = 1
    n = 0
    while ... :
        u = ...
        n = ...
    return n
```

Correction :

```
def seuil():
    u = 1
    n = 0
    while u <= 3.99:
        u = 0.5 * u + 2
        n = n + 1
    return n
```

On cherche $3 \times 0{,}5^n < 0{,}01$, soit $0{,}5^n < \frac{1}{300}$ : la fonction renvoie $n = 9$ ($0{,}5^8 \approx 0{,}0039$ est trop grand, $0{,}5^9 \approx 0{,}00195$ convient).

## QCM

? La limite de $\frac{1}{n^2}$ quand $n \to +\infty$ est :
+ $0$
- $+\infty$
- $1$
> Le dénominateur devient énorme, donc le quotient devient minuscule.

? Laquelle est une forme indéterminée ?
- $+\infty + \infty$
+ $+\infty - \infty$
- $0 \times 5$
> Les 4 formes indéterminées sont $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$.

? $\lim 0{,}9^n$ vaut :
+ $0$
- $+\infty$
- $0{,}9$
> $-1 < 0{,}9 < 1$ donc $0{,}9^n \to 0$.

? $\lim 1{,}01^n$ vaut :
- $1$
- $0$
+ $+\infty$
> $1{,}01 > 1$ donc $1{,}01^n \to +\infty$, même si c'est lent.

? Une suite croissante et majorée :
+ converge
- tend vers $+\infty$
- n'a pas de limite
> C'est le théorème de convergence monotone.

? Si $u_n \geq n^2$ pour tout $n$, alors :
+ $u_n \to +\infty$
- $u_n \to 0$
- on ne peut rien dire
> Théorème de comparaison : le plancher $n^2$ tend vers $+\infty$.

? Si $1 - \frac{1}{n} \leq u_n \leq 1 + \frac{1}{n}$, alors :
+ $u_n \to 1$
- $u_n \to 0$
- $u_n$ n'a pas de limite
> Théorème des gendarmes : les deux encadrements tendent vers 1.

? La suite $(-1)^n$ :
- converge vers $0$
- tend vers $+\infty$
+ n'a pas de limite
> Elle vaut alternativement $1$ et $-1$.

? Dans une récurrence, l'hérédité consiste à :
- vérifier la propriété au premier rang
+ montrer que si $P(n)$ est vraie, alors $P(n+1)$ est vraie
- montrer $P(n)$ pour tout $n$ directement
> C'est le « domino qui fait tomber le suivant ».

? $1 + 2 + 4 + \cdots + 2^{10}$ vaut :
- $2^{10} - 1$
+ $2^{11} - 1$
- $2^{11}$
> $\frac{1 - 2^{11}}{1 - 2} = 2^{11} - 1$ : il y a 11 termes.

? $\lim \frac{3n + 1}{n + 2}$ vaut :
- $\frac{1}{2}$
+ $3$
- $+\infty$
> On factorise par $n$ : $\frac{3 + \frac{1}{n}}{1 + \frac{2}{n}} \to 3$.

? Si $(u_n)$ converge vers $\ell$ et $u_{n+1} = f(u_n)$ avec $f$ continue, alors :
+ $\ell = f(\ell)$
- $\ell = 0$
- $\ell = f(0)$
> On passe à la limite dans la relation de récurrence.

## Flashcards

Les 3 étapes d'une récurrence :: Initialisation, hérédité, conclusion
Les 4 formes indéterminées :: $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$
Lever une forme indéterminée :: Factoriser par le terme le plus fort
Limite de $q^n$ si $-1 < q < 1$ :: $0$
Limite de $q^n$ si $q > 1$ :: $+\infty$
Théorème de comparaison :: $u_n \geq v_n$ et $v_n \to +\infty$ donc $u_n \to +\infty$
Théorème des gendarmes :: $v_n \leq u_n \leq w_n$, $v_n$ et $w_n$ ont la même limite $\ell$ donc $u_n \to \ell$
Théorème de convergence monotone :: Croissante et majorée (ou décroissante et minorée) donc convergente
$1 + q + \cdots + q^n$ ($q \neq 1$) :: $\frac{1 - q^{n+1}}{1 - q}$
Limite d'une suite $u_{n+1} = f(u_n)$ convergente, $f$ continue :: $\ell = f(\ell)$

## Textes à trous

### La récurrence

Une démonstration par récurrence a trois étapes : l'[[initialisation]], l'[[hérédité]] et la [[conclusion]]. Dans l'hérédité, on suppose la propriété vraie au rang $n$ : c'est l'hypothèse de [[récurrence]].

### Formes indéterminées

Les formes $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$ sont [[indéterminées]]. Pour les lever, on [[factorise]] par le terme le plus [[fort]].

### Comparaison

Si $u_n \geq v_n$ et si $v_n$ tend vers $+\infty$, alors $u_n$ tend vers [[+∞]] : c'est le théorème de [[comparaison]]. Si $u_n$ est encadrée par deux suites qui ont la même limite, on utilise le théorème des [[gendarmes]].

### Convergence monotone

Une suite [[croissante]] et [[majorée]] converge. Une suite décroissante et [[minorée]] converge aussi. Ce théorème donne l'existence de la limite, mais pas sa [[valeur]].

## Feynman

### Le théorème des gendarmes
Mots : encadrement / encadrer ; deux suites ; même limite ; à partir d'un certain rang ; coincée
Aide : Explique avec l'image d'un suspect coincé entre deux gendarmes qui vont au même endroit.

### La récurrence
Mots : initialisation ; hérédité ; hypothèse de récurrence ; rang n+1 ; dominos
Aide : Explique pourquoi les deux étapes suffisent à prouver la propriété pour tous les entiers.
