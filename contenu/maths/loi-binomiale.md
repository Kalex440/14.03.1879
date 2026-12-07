titre: Schéma de Bernoulli et loi binomiale
niveau: Terminale
résumé: Épreuves indépendantes, épreuve et loi de Bernoulli, schéma de Bernoulli, loi binomiale, espérance et variance.
---
## Cours

### 1. Succession d'épreuves indépendantes

Quand on répète des expériences **indépendantes** (le résultat de l'une n'influence pas les autres), la probabilité d'une liste de résultats est le **produit** des probabilités.

Exemple : on lance un dé puis une pièce. La probabilité d'obtenir « 6 » puis « pile » est $\frac{1}{6} \times \frac{1}{2} = \frac{1}{12}$.

> 💡 Sur un arbre : on **multiplie** le long d'un chemin, on **additionne** les chemins qui mènent à l'événement.

### 2. Épreuve et loi de Bernoulli

Une **épreuve de Bernoulli** est une expérience à **deux issues** : **succès** (probabilité $p$) et **échec** (probabilité $1 - p$).

La variable $X$ qui vaut 1 en cas de succès et 0 sinon suit la **loi de Bernoulli** de paramètre $p$ :

$$E(X) = p \qquad V(X) = p(1 - p)$$

### 3. Schéma de Bernoulli

Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**, de même paramètre $p$.

> 💡 Dans un arbre de $n$ étapes, le nombre de chemins qui contiennent exactement $k$ succès est $\binom{n}{k}$.

### 4. La loi binomiale

Si $X$ compte le **nombre de succès** dans un schéma de Bernoulli de paramètres $n$ et $p$, alors $X$ suit la **loi binomiale** $\mathcal{B}(n ; p)$ et, pour $k$ entre 0 et $n$ :

$$P(X = k) = \binom{n}{k}\, p^k\, (1 - p)^{n - k}$$

Explication : $\binom{n}{k}$ chemins, chacun avec $k$ succès (probabilité $p^k$) et $n - k$ échecs (probabilité $(1-p)^{n-k}$).

### 5. Espérance, variance, écart type

Si $X$ suit $\mathcal{B}(n ; p)$ :

$$E(X) = np \qquad V(X) = np(1 - p) \qquad \sigma(X) = \sqrt{np(1 - p)}$$

Exemple : on lance 60 fois un dé ; le nombre de 6 suit $\mathcal{B}\left(60 ; \frac{1}{6}\right)$ et $E(X) = 10$ : en moyenne, 10 six.

### 6. À la calculatrice

- $P(X = k)$ : « binomFdp » (ou « BinomPdf »).
- $P(X \leq k)$ : « binomFRép » (ou « BinomCdf »).
- $P(X \geq k) = 1 - P(X \leq k - 1)$.

### Sujets de bac

- « Justifier que $X$ suit une loi binomiale dont on précisera les paramètres » : répétition de $n$ épreuves identiques et indépendantes à deux issues, $X$ compte les succès.
- « Calculer $P(X = 3)$, $P(X \leq 2)$, $P(X \geq 1)$. »
- « Combien de tirages faut-il pour que la probabilité d'au moins un succès dépasse 0,99 ? » : $1 - (1-p)^n \geq 0{,}99$, puis logarithme.

## Exercices

### Exercice 1 — Reconnaître une loi binomiale

Durée : 10 min

Dans chaque cas, dis si $X$ suit une loi binomiale et donne ses paramètres :

1. On lance 10 fois une pièce équilibrée ; $X$ = nombre de « pile ».
2. On tire **sans remise** 3 boules dans une urne de 5 boules (2 rouges) ; $X$ = nombre de boules rouges.
3. Un QCM a 20 questions à 4 réponses dont une juste ; un élève répond au hasard ; $X$ = nombre de bonnes réponses.

Correction :

1. Oui : $\mathcal{B}(10 ; 0{,}5)$.
2. Non : sans remise, les tirages ne sont pas indépendants (la composition de l'urne change).
3. Oui : $\mathcal{B}(20 ; 0{,}25)$.

### Exercice 2 — Calculs de probabilités

Durée : 15 min

$X$ suit $\mathcal{B}(5 ; 0{,}3)$.

1. Calcule $P(X = 2)$.
2. Calcule $P(X = 0)$ puis $P(X \geq 1)$.
3. Calcule $E(X)$ et $V(X)$.

Correction :

1. $P(X = 2) = \binom{5}{2} \times 0{,}3^2 \times 0{,}7^3 = 10 \times 0{,}09 \times 0{,}343 = 0{,}3087$.
2. $P(X = 0) = 0{,}7^5 \approx 0{,}168$, donc $P(X \geq 1) = 1 - 0{,}7^5 \approx 0{,}832$.
3. $E(X) = 5 \times 0{,}3 = 1{,}5$ et $V(X) = 5 \times 0{,}3 \times 0{,}7 = 1{,}05$.

### Exercice 3 — Contrôle qualité

Durée : 15 min

Une machine produit 4 % de pièces défectueuses. On prélève 50 pièces (la production est assez grande pour assimiler le prélèvement à un tirage avec remise). $X$ = nombre de pièces défectueuses.

1. Quelle est la loi de $X$ ?
2. Calcule $P(X = 0)$ et $P(X \leq 2)$ (à $10^{-3}$ près).
3. Combien de pièces défectueuses en moyenne ?

Correction :

1. $X$ suit $\mathcal{B}(50 ; 0{,}04)$ : 50 épreuves identiques et indépendantes, succès = « défectueuse », $p = 0{,}04$.
2. $P(X = 0) = 0{,}96^{50} \approx 0{,}130$. À la calculatrice, $P(X \leq 2) \approx 0{,}677$.
3. $E(X) = 50 \times 0{,}04 = 2$ pièces.

### Exercice 4 — Au moins un succès ⭐

Durée : 15 min

La probabilité de gagner à un jeu de grattage est 0,1. On achète $n$ tickets (parties indépendantes). Combien faut-il en acheter pour que la probabilité de gagner au moins une fois dépasse 0,95 ?

Indice : $P(\text{au moins un gain}) = 1 - P(\text{aucun gain}) = 1 - 0{,}9^n$.

Correction :

$1 - 0{,}9^n \geq 0{,}95 \iff 0{,}9^n \leq 0{,}05 \iff n\ln(0{,}9) \leq \ln(0{,}05)$.

Comme $\ln(0{,}9) < 0$ : $n \geq \frac{\ln(0{,}05)}{\ln(0{,}9)} \approx 28{,}4$. Il faut au moins **29** tickets.

### Exercice 5 — Arbre et coefficient binomial

Durée : 10 min

On lance 3 fois un dé équilibré. Le succès est « obtenir 6 ». Sans formule, en pensant à l'arbre, calcule la probabilité d'obtenir exactement deux 6.

Correction :

Les chemins avec exactement deux 6 : (6, 6, non-6), (6, non-6, 6), (non-6, 6, 6). Il y en a $3 = \binom{3}{2}$, chacun de probabilité $\left(\frac{1}{6}\right)^2 \times \frac{5}{6} = \frac{5}{216}$. Donc $P = 3 \times \frac{5}{216} = \frac{15}{216} = \frac{5}{72}$.

## QCM

? Une épreuve de Bernoulli a :
+ deux issues
- trois issues
- une infinité d'issues
> Succès ou échec.

? Si $X$ suit $\mathcal{B}(n ; p)$, $X$ compte :
+ le nombre de succès
- le nombre d'épreuves
- la probabilité de succès
> $X$ prend les valeurs $0, 1, \ldots, n$.

? Si $X$ suit $\mathcal{B}(n ; p)$, $P(X = k)$ vaut :
+ $\binom{n}{k}p^k(1-p)^{n-k}$
- $p^k(1-p)^{n-k}$
- $\binom{n}{k}p^{n-k}(1-p)^k$
> Nombre de chemins × probabilité d'un chemin.

? L'espérance de $\mathcal{B}(20 ; 0{,}3)$ est :
- $0{,}3$
+ $6$
- $4{,}2$
> $E = np = 20 \times 0{,}3$.

? La variance de $\mathcal{B}(20 ; 0{,}3)$ est :
- $6$
+ $4{,}2$
- $0{,}21$
> $V = np(1-p) = 20 \times 0{,}3 \times 0{,}7$.

? Si $X$ suit $\mathcal{B}(4 ; 0{,}5)$, $P(X = 0)$ vaut :
+ $0{,}0625$
- $0$
- $0{,}5$
> $0{,}5^4 = \frac{1}{16}$.

? $P(X \geq 1)$ est égal à :
+ $1 - P(X = 0)$
- $P(X = 1)$
- $1 - P(X = 1)$
> « Au moins un » est le contraire de « aucun ».

? Tirer 3 boules **sans remise** dans une petite urne :
- donne toujours une loi binomiale
+ ne donne pas une loi binomiale
- donne une loi de Bernoulli
> Les tirages ne sont pas indépendants.

? L'espérance d'une loi de Bernoulli de paramètre $p$ est :
+ $p$
- $1 - p$
- $p(1-p)$
> $E = 1 \times p + 0 \times (1-p)$.

? Pour calculer $P(X \leq 3)$ à la calculatrice, on utilise :
- binomFdp
+ binomFRép (cumulée)
- la loi normale
> La fonction « répartition » cumule les probabilités jusqu'à $k$.

## Flashcards

Épreuve de Bernoulli :: Expérience à deux issues : succès ($p$) et échec ($1-p$)
Loi de Bernoulli : espérance et variance :: $E = p$, $V = p(1-p)$
Schéma de Bernoulli :: $n$ épreuves de Bernoulli identiques et indépendantes
Loi binomiale $\mathcal{B}(n;p)$ :: Loi du nombre de succès dans un schéma de Bernoulli
$P(X = k)$ pour $\mathcal{B}(n;p)$ :: $\binom{n}{k}p^k(1-p)^{n-k}$
Espérance de $\mathcal{B}(n;p)$ :: $np$
Variance de $\mathcal{B}(n;p)$ :: $np(1-p)$
$P(X \geq 1)$ :: $1 - (1-p)^n$
Justifier une loi binomiale :: Répétition de $n$ épreuves identiques, indépendantes, à deux issues ; $X$ compte les succès

## Textes à trous

### Bernoulli

Une épreuve de [[Bernoulli]] a deux issues : le [[succès]], de probabilité $p$, et l'[[échec]], de probabilité $1 - p$.

### Schéma

Un schéma de Bernoulli est la répétition de $n$ épreuves de Bernoulli [[identiques]] et [[indépendantes]]. La variable qui compte les succès suit la loi [[binomiale]].

### Formule

$P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$ : le coefficient $\binom{n}{k}$ compte les [[chemins]] de l'arbre qui contiennent exactement $k$ [[succès]].

### Espérance

L'espérance d'une loi binomiale $\mathcal{B}(n;p)$ est [[np]] et sa variance est [[np(1-p)]].

## Feynman

### La loi binomiale
Mots : succès ; indépendantes ; identiques ; chemins / coefficient binomial ; np
Aide : Explique d'où vient chaque morceau de la formule $\binom{n}{k}p^k(1-p)^{n-k}$.
