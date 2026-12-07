titre: Les listes en Python
niveau: Terminale
résumé: Créer une liste, accéder aux éléments, parcourir, ajouter, listes en compréhension ; applications aux suites et aux probabilités.
---
## Cours

### 1. Créer une liste

Une **liste** est une suite ordonnée de valeurs, entre crochets, séparées par des virgules :

```
notes = [12, 15, 9, 18]
vide = []
```

- `len(notes)` donne le **nombre d'éléments** : ici 4.
- `list(range(5))` donne `[0, 1, 2, 3, 4]`.

### 2. Accéder aux éléments

Les éléments sont **numérotés à partir de 0** : `notes[0]` vaut 12, `notes[3]` vaut 18.

- `notes[-1]` est le **dernier** élément (18).
- `notes[1] = 16` **modifie** le 2e élément.

> 💡 Piège classique : dans une liste de $n$ éléments, le dernier indice est $n - 1$, pas $n$. `notes[4]` provoque une erreur.

### 3. Ajouter et parcourir

- `notes.append(14)` **ajoute** 14 à la fin.
- Parcourir les **valeurs** : `for x in notes:`
- Parcourir les **indices** : `for i in range(len(notes)):`

```
somme = 0
for x in notes:
    somme = somme + x
moyenne = somme / len(notes)
```

### 4. Listes en compréhension

On peut construire une liste en une ligne :

```
carres = [k**2 for k in range(6)]          # [0, 1, 4, 9, 16, 25]
pairs = [k for k in range(20) if k % 2 == 0]
```

### 5. Application : les termes d'une suite

Liste des termes $u_0, \ldots, u_n$ de la suite $u_0 = 2$, $u_{n+1} = 0{,}5u_n + 3$ :

```
def termes(n):
    u = 2
    L = [u]
    for k in range(n):
        u = 0.5 * u + 3
        L.append(u)
    return L
```

`termes(3)` renvoie `[2, 4.0, 5.0, 5.5]` : $n + 1$ termes.

### 6. Application : simuler une expérience

```
from random import random

def echantillon(n, p):
    return [1 if random() < p else 0 for k in range(n)]

L = echantillon(1000, 0.3)
frequence = sum(L) / len(L)   # proche de 0,3 (loi des grands nombres)
```

### Sujets de bac

- « Compléter la fonction Python qui renvoie la liste des $n$ premiers termes de la suite. »
- « Que renvoie l'appel `f(4)` ? » : faire tourner le programme à la main dans un tableau.
- « Écrire une fonction qui simule $n$ lancers et renvoie la fréquence de succès. »

## Exercices

### Exercice 1 — Indices

Durée : 5 min

On pose `L = [3, 7, 1, 9, 4]`. Que valent `L[0]`, `L[2]`, `L[-1]` et `len(L)` ?

Correction :

`L[0]` vaut 3, `L[2]` vaut 1, `L[-1]` vaut 4, `len(L)` vaut 5.

### Exercice 2 — Faire tourner un programme

Durée : 10 min

```
L = []
for k in range(1, 5):
    L.append(2 * k + 1)
```

Que contient `L` à la fin ?

Indice : `range(1, 5)` donne 1, 2, 3, 4 (le 5 est exclu).

Correction :

$k = 1, 2, 3, 4$ donne `L = [3, 5, 7, 9]`.

### Exercice 3 — Maximum d'une liste

Durée : 10 min

Complète la fonction qui renvoie le plus grand élément d'une liste non vide :

```
def maximum(L):
    m = L[0]
    for x in L:
        if ... :
            m = ...
    return m
```

Correction :

```
def maximum(L):
    m = L[0]
    for x in L:
        if x > m:
            m = x
    return m
```

### Exercice 4 — Liste en compréhension

Durée : 10 min

1. Que contient `[3 * k for k in range(5)]` ?
2. Écris en compréhension la liste des $\frac{1}{n}$ pour $n$ de 1 à 10.

Correction :

1. `[0, 3, 6, 9, 12]`.
2. `[1 / n for n in range(1, 11)]`.

### Exercice 5 — Suite géométrique ⭐

Durée : 15 min

Écris une fonction `geo(u0, q, n)` qui renvoie la liste $[u_0, u_1, \ldots, u_n]$ des termes de la suite géométrique de premier terme `u0` et de raison `q`, puis une fonction qui renvoie la somme de ces termes.

Correction :

```
def geo(u0, q, n):
    L = [u0]
    for k in range(n):
        L.append(L[-1] * q)
    return L

def somme_geo(u0, q, n):
    return sum(geo(u0, q, n))
```

Par exemple, `somme_geo(1, 2, 10)` renvoie $2^{11} - 1 = 2047$.

## QCM

? Si `L = [5, 8, 2]`, que vaut `L[1]` ?
- 5
+ 8
- 2
> Les indices commencent à 0.

? Si `L = [5, 8, 2]`, que vaut `len(L)` ?
- 2
+ 3
- 4
> Il y a 3 éléments.

? Que fait `L.append(7)` ?
+ ajoute 7 à la fin de la liste
- ajoute 7 au début de la liste
- remplace le dernier élément par 7
> `append` signifie « ajouter à la fin ».

? `list(range(4))` vaut :
+ `[0, 1, 2, 3]`
- `[1, 2, 3, 4]`
- `[0, 1, 2, 3, 4]`
> `range(4)` va de 0 à 3.

? `L[-1]` désigne :
- le premier élément
+ le dernier élément
- une erreur
> Les indices négatifs partent de la fin.

? Que vaut `[k**2 for k in range(4)]` ?
+ `[0, 1, 4, 9]`
- `[1, 4, 9, 16]`
- `[0, 2, 4, 6]`
> `**` est la puissance, $k$ va de 0 à 3.

? Pour une liste de 10 éléments, le dernier indice est :
- 10
+ 9
- 11
> On compte à partir de 0.

? `sum([2, 3, 5])` vaut :
+ 10
- 30
- `[2, 3, 5]`
> `sum` additionne les éléments.

? Pour parcourir les indices d'une liste `L`, on écrit :
+ `for i in range(len(L)):`
- `for i in L:`
- `for i in range(L):`
> `for x in L` parcourt les valeurs, pas les indices.

## Flashcards

Créer une liste :: `L = [3, 5, 8]`
Nombre d'éléments :: `len(L)`
Premier élément :: `L[0]` (on compte à partir de 0)
Dernier élément :: `L[-1]` ou `L[len(L) - 1]`
Ajouter à la fin :: `L.append(x)`
Parcourir les valeurs :: `for x in L:`
Liste en compréhension :: `[expression for k in range(n)]`
Somme des éléments :: `sum(L)`
`range(a, b)` :: Les entiers de $a$ à $b - 1$

## Textes à trous

### Indices

Dans une liste Python, le premier élément a l'indice [[0]]. Si la liste a $n$ éléments, le dernier a l'indice [[n-1]]. La fonction [[len]] donne le nombre d'éléments.

### Modifier

Pour ajouter un élément à la fin d'une liste, on utilise la méthode [[append]]. On peut aussi construire une liste en une ligne, en [[compréhension]].

### Suites

Pour stocker les termes $u_0$ à $u_n$ d'une suite, on part de la liste $[u_0]$ et on ajoute un terme à chaque tour de [[boucle]]. À la fin, la liste contient [[n+1]] termes.

## Feynman

### Parcourir une liste
Mots : for ; indices / range(len(L)) ; valeurs ; à partir de 0 ; append
Aide : Explique la différence entre `for x in L` et `for i in range(len(L))`.
