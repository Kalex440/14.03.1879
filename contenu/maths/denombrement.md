titre: Combinatoire et dénombrement
niveau: Terminale
résumé: Principes additif et multiplicatif, k-uplets, arrangements, permutations, combinaisons et triangle de Pascal.
---
## Cours

### 1. Compter, c'est choisir la bonne méthode

Dénombrer, c'est **compter le nombre d'éléments** d'un ensemble fini $E$. Ce nombre s'appelle le **cardinal** de $E$, noté $\text{Card}(E)$.

> 💡 Avant tout calcul, pose-toi deux questions : **l'ordre compte-t-il ?** et **les répétitions sont-elles possibles ?**

### 2. Principe additif et principe multiplicatif

- **Principe additif** : si $A$ et $B$ sont **disjoints** (sans élément commun), $\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B)$. C'est le « OU ».
- **Principe multiplicatif** : $\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)$. C'est le « ET PUIS ».

Exemple : un menu avec 3 entrées et 4 plats donne $3 \times 4 = 12$ menus.

### 3. Les k-uplets (ordre qui compte, répétitions permises)

Un **k-uplet** de $E$ est une liste ordonnée de $k$ éléments de $E$, pas forcément distincts. Si $\text{Card}(E)=n$, il y en a :

$$n^k$$

Exemple : un code de carte bancaire à 4 chiffres : $10^4 = 10\,000$ codes.

> 💡 Un ensemble à $n$ éléments a $2^n$ **parties** (pour chaque élément : « je le prends » ou « je ne le prends pas »).

### 4. Arrangements et permutations (ordre qui compte, sans répétition)

Le nombre de k-uplets d'éléments **distincts** (arrangements) d'un ensemble à $n$ éléments est :

$$n \times (n-1) \times \cdots \times (n-k+1) = \frac{n!}{(n-k)!}$$

Une **permutation** est un arrangement de tous les éléments ($k=n$). Il y en a $n! = n \times (n-1) \times \cdots \times 2 \times 1$ (« factorielle $n$ »), avec la convention $0! = 1$.

Exemple : podium (1er, 2e, 3e) parmi 10 coureurs : $10 \times 9 \times 8 = 720$.

### 5. Combinaisons (ordre qui ne compte pas, sans répétition)

Une **combinaison** de $k$ éléments est une **partie** à $k$ éléments (un « paquet », sans ordre). Leur nombre est le **coefficient binomial** :

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$

Exemple : choisir 3 délégués (sans rôle) parmi 10 élèves : $\binom{10}{3} = \frac{720}{6} = 120$.

> 💡 On divise les arrangements par $k!$ car chaque paquet de $k$ éléments a été compté $k!$ fois (une fois par ordre possible).

### 6. Propriétés et triangle de Pascal

- $\binom{n}{0} = \binom{n}{n} = 1$ et $\binom{n}{1} = n$.
- **Symétrie** : $\binom{n}{k} = \binom{n}{n-k}$ (choisir ceux qu'on prend = choisir ceux qu'on laisse).
- **Relation de Pascal** : $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$.
- $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

| $n$ | | | | | |
|---|---|---|---|---|---|
| 0 | 1 | | | | |
| 1 | 1 | 1 | | | |
| 2 | 1 | 2 | 1 | | |
| 3 | 1 | 3 | 3 | 1 | |
| 4 | 1 | 4 | 6 | 4 | 1 |

### 7. Résumé : quelle formule ?

| Situation | Ordre ? | Répétition ? | Nombre |
|---|---|---|---|
| k-uplet | oui | oui | $n^k$ |
| Arrangement | oui | non | $\frac{n!}{(n-k)!}$ |
| Permutation | oui | non, tous | $n!$ |
| Combinaison | non | non | $\binom{n}{k}$ |

### Sujets de bac

- « Combien de mots de passe / codes / tirages successifs avec remise ? » → k-uplets.
- « Combien de mains de $k$ cartes ? » → combinaisons.
- « Combien de tirages contenant au moins un… ? » → passer par le contraire : total moins « aucun ».
- Démontrer la relation de Pascal ou $\sum \binom{n}{k} = 2^n$ (parfois par récurrence ou en comptant de deux façons).

## Exercices

### Exercice 1 — Menus et tenues

Durée : 5 min

1. Un restaurant propose 4 entrées, 5 plats et 3 desserts. Combien de menus « entrée + plat + dessert » ?
2. Un élève a 6 t-shirts et 3 pantalons. Combien de tenues ?

Indice : C'est le principe multiplicatif : on multiplie les nombres de choix.

Correction :

1. $4 \times 5 \times 3 = 60$ menus.
2. $6 \times 3 = 18$ tenues.

### Exercice 2 — Codes et mots

Durée : 10 min

1. Combien de codes de 4 chiffres (de 0 à 9) existe-t-il ?
2. Combien de ces codes ont 4 chiffres tous différents ?
3. Combien de codes contiennent au moins un 7 ?

Indice : Pour la question 3, compte d'abord les codes **sans aucun 7**.

Correction :

1. 4-uplets de $\{0,\dots,9\}$ : $10^4 = 10\,000$.
2. Arrangements : $10 \times 9 \times 8 \times 7 = 5\,040$.
3. Codes sans 7 : $9^4 = 6\,561$. Donc codes avec au moins un 7 : $10\,000 - 6\,561 = 3\,439$.

### Exercice 3 — Anagrammes

Durée : 10 min

1. Combien d'anagrammes du mot MATHS (avec ou sans sens) ?
2. Combien d'anagrammes du mot ANANAS ?

Indice : Pour ANANAS, des lettres se répètent : on divise par le nombre de façons d'échanger les lettres identiques.

Correction :

1. 5 lettres distinctes : $5! = 120$ anagrammes.
2. 6 lettres dont 3 A, 2 N, 1 S : $\frac{6!}{3!\,2!\,1!} = \frac{720}{12} = 60$ anagrammes.

### Exercice 4 — Mains de cartes

Durée : 15 min

On tire simultanément 5 cartes d'un jeu de 32 cartes (4 couleurs, 8 cartes par couleur, dont 4 as).

1. Combien de mains possibles ?
2. Combien de mains contiennent exactement 2 as ?
3. Combien de mains contiennent au moins un as ?

Indice : « Simultanément » : l'ordre ne compte pas, on utilise $\binom{n}{k}$.
Indice : Exactement 2 as : choisir 2 as parmi 4 ET 3 autres cartes parmi 28.

Correction :

1. $\binom{32}{5} = 201\,376$ mains.
2. $\binom{4}{2} \times \binom{28}{3} = 6 \times 3\,276 = 19\,656$ mains.
3. Mains sans as : $\binom{28}{5} = 98\,280$. Donc $201\,376 - 98\,280 = 103\,096$ mains avec au moins un as.

### Exercice 5 — Triangle de Pascal

Durée : 10 min

1. Complète la ligne $n=5$ du triangle de Pascal.
2. Vérifie que la somme des termes de cette ligne vaut $2^5$.
3. Calcule $\binom{20}{18}$ sans calculatrice.

Indice : Pour la question 3, utilise la symétrie $\binom{n}{k} = \binom{n}{n-k}$.

Correction :

1. Ligne 5 : $1,\ 5,\ 10,\ 10,\ 5,\ 1$ (chaque terme est la somme des deux termes au-dessus).
2. $1+5+10+10+5+1 = 32 = 2^5$.
3. $\binom{20}{18} = \binom{20}{2} = \frac{20 \times 19}{2} = 190$.

### Exercice 6 — Démontrer la relation de Pascal ⭐

Durée : 15 min

Démontre, avec la formule des factorielles, que pour $1 \leq k \leq n-1$ :

$$\binom{n-1}{k-1} + \binom{n-1}{k} = \binom{n}{k}$$

Indice : Mets les deux fractions au même dénominateur $k!\,(n-k)!$.

Correction :

$\binom{n-1}{k-1} = \frac{(n-1)!}{(k-1)!\,(n-k)!} = \frac{(n-1)! \times k}{k!\,(n-k)!}$ et $\binom{n-1}{k} = \frac{(n-1)!}{k!\,(n-1-k)!} = \frac{(n-1)! \times (n-k)}{k!\,(n-k)!}$.

Donc la somme vaut $\frac{(n-1)!\,(k + n - k)}{k!\,(n-k)!} = \frac{n \times (n-1)!}{k!\,(n-k)!} = \frac{n!}{k!\,(n-k)!} = \binom{n}{k}$.

## QCM

? Combien de façons de choisir une entrée parmi 3 et un plat parmi 5 ?
- 8
+ 15
- 35
> Principe multiplicatif : $3 \times 5 = 15$.

? Combien de mots de 3 lettres (avec ou sans sens) peut-on écrire avec les 26 lettres ?
- $26 \times 25 \times 24$
+ $26^3$
- $\binom{26}{3}$
> L'ordre compte et les lettres peuvent se répéter : ce sont des 3-uplets.

? Combien vaut $4!$ ?
- 10
- 16
+ 24
> $4! = 4 \times 3 \times 2 \times 1 = 24$.

? Combien vaut $0!$ ?
- 0
+ 1
- Ce n'est pas défini
> Par convention, $0! = 1$.

? Combien de façons de ranger 6 livres différents sur une étagère ?
- 36
- 6
+ 720
> Ce sont les permutations de 6 éléments : $6! = 720$.

? $\binom{5}{2}$ vaut :
- 20
+ 10
- 25
> $\binom{5}{2} = \frac{5 \times 4}{2} = 10$.

? Pour choisir 3 délégués (sans rôle) parmi 25 élèves, on utilise :
- $25^3$
- $25 \times 24 \times 23$
+ $\binom{25}{3}$
> L'ordre ne compte pas et on ne choisit pas deux fois le même élève : c'est une combinaison.

? Pour attribuer les postes de président, trésorier et secrétaire parmi 25 élèves, on compte :
- $\binom{25}{3}$
+ $25 \times 24 \times 23$
- $3^{25}$
> Les rôles sont différents, donc l'ordre compte, sans répétition : arrangement.

? Combien de parties a un ensemble à 4 éléments ?
- 4
- 8
+ 16
> Un ensemble à $n$ éléments a $2^n$ parties : $2^4 = 16$.

? $\binom{n}{k}$ est égal à :
+ $\binom{n}{n-k}$
- $\binom{k}{n}$
- $\binom{n-1}{k}$
> C'est la symétrie : choisir $k$ éléments revient à choisir les $n-k$ qu'on laisse.

? La relation de Pascal s'écrit :
+ $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$
- $\binom{n}{k} + \binom{n}{k+1} = \binom{n}{k+2}$
- $\binom{n}{k} \times \binom{n}{k+1} = \binom{n+1}{k+1}$
> Dans le triangle, chaque nombre est la somme des deux nombres juste au-dessus.

? Pour compter les codes contenant « au moins un 0 », le plus simple est de :
- additionner les codes avec un 0, deux 0, etc.
+ calculer le total moins les codes sans aucun 0
- multiplier par 10
> « Au moins un » : on passe par l'événement contraire « aucun ».

## Flashcards

Principe multiplicatif :: $\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)$ : « et puis »
Principe additif :: Si $A$ et $B$ sont disjoints, $\text{Card}(A \cup B) = \text{Card}(A)+\text{Card}(B)$
Nombre de k-uplets d'un ensemble à $n$ éléments :: $n^k$ (ordre, répétitions)
Nombre d'arrangements de $k$ éléments parmi $n$ :: $\frac{n!}{(n-k)!}$ (ordre, sans répétition)
Nombre de permutations de $n$ éléments :: $n!$
Nombre de combinaisons de $k$ parmi $n$ :: $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ (sans ordre)
Nombre de parties d'un ensemble à $n$ éléments :: $2^n$
Symétrie des coefficients binomiaux :: $\binom{n}{k} = \binom{n}{n-k}$
Relation de Pascal :: $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$
Somme d'une ligne du triangle de Pascal :: $\sum_{k=0}^{n} \binom{n}{k} = 2^n$

## Textes à trous

### Les deux questions à se poser

Avant de compter, on se demande si l'[[ordre]] compte et si les [[répétitions]] sont possibles. Si l'ordre compte avec répétitions, on compte des [[k-uplets]]. Si l'ordre ne compte pas, on compte des [[combinaisons]].

### Factorielle et permutations

Le nombre de façons de ranger $n$ objets distincts est $n!$, qui se lit « [[factorielle]] $n$ ». Par convention, $0!$ vaut [[1]]. Ranger tous les objets s'appelle une [[permutation]].

### Coefficients binomiaux

$\binom{n}{k}$ est le nombre de [[parties]] à $k$ éléments d'un ensemble à $n$ éléments. On a $\binom{n}{k} = \binom{n}{n-k}$ : c'est la [[symétrie]]. Dans le triangle de [[Pascal]], chaque nombre est la [[somme]] des deux nombres au-dessus.

### Au moins un

Pour compter les tirages contenant « au moins un » objet, on calcule le [[total]] puis on retire les tirages qui n'en contiennent [[aucun]] : c'est le passage au [[contraire]].

## Feynman

### Combinaison ou arrangement ?
Mots : ordre ; répétition / remise ; arrangement ; combinaison / coefficient binomial ; diviser / k!
Aide : Explique pourquoi on divise le nombre d'arrangements par $k!$ pour obtenir $\binom{n}{k}$.
