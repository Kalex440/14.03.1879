titre: Vocabulaire ensembliste et logique
niveau: Terminale
résumé: Ensembles, appartenance, inclusion, intersection, réunion, complémentaire ; implication, équivalence, réciproque, contraposée, négation, quantificateurs.
---
## Cours

### 1. Ensembles

- $x \in E$ : $x$ **appartient** à $E$. $x \notin E$ : il n'appartient pas.
- $A \subset E$ : $A$ est **inclus** dans $E$ (tout élément de $A$ est dans $E$).
- $\varnothing$ : l'**ensemble vide**.
- Ensembles de nombres : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$.

### 2. Opérations sur les ensembles

- **Intersection** $A \cap B$ : les éléments qui sont dans $A$ **et** dans $B$.
- **Réunion** $A \cup B$ : les éléments qui sont dans $A$ **ou** dans $B$ (ou dans les deux).
- **Complémentaire** $\overline{A}$ (dans $E$) : les éléments de $E$ qui ne sont **pas** dans $A$.
- **Produit cartésien** $A \times B$ : les couples $(a ; b)$ avec $a \in A$ et $b \in B$.

> 💡 En mathématiques, « ou » est **inclusif** : « $A$ ou $B$ » est vrai aussi quand les deux sont vrais.

Lois de De Morgan : $\overline{A \cap B} = \overline{A} \cup \overline{B}$ et $\overline{A \cup B} = \overline{A} \cap \overline{B}$.

### 3. Implication

« $P \Rightarrow Q$ » se lit « **si** $P$, **alors** $Q$ ». Elle est fausse seulement quand $P$ est vraie et $Q$ est fausse.

- $P$ est une **condition suffisante** pour $Q$.
- $Q$ est une **condition nécessaire** pour $P$.

Exemple : « si $x = 2$, alors $x^2 = 4$ » est vraie.

### 4. Réciproque et contraposée

- La **réciproque** de $P \Rightarrow Q$ est $Q \Rightarrow P$. Elle peut être fausse ! (« si $x^2 = 4$, alors $x = 2$ » est fausse : $x$ peut valoir $-2$.)
- La **contraposée** de $P \Rightarrow Q$ est $\text{non } Q \Rightarrow \text{non } P$. Elle est **toujours équivalente** à l'implication de départ.

> 💡 « S'il pleut, le sol est mouillé » a pour contraposée « si le sol n'est pas mouillé, il ne pleut pas » (vraie), mais pour réciproque « si le sol est mouillé, il pleut » (fausse : quelqu'un a pu arroser).

### 5. Équivalence

« $P \iff Q$ » signifie $P \Rightarrow Q$ **et** $Q \Rightarrow P$. On dit « $P$ si et seulement si $Q$ », ou « condition nécessaire et suffisante ».

> 💡 Ne pas abuser de $\iff$ entre deux lignes de calcul : on l'écrit seulement si on peut **remonter** le calcul. Sinon, on écrit « donc ».

### 6. Négation et quantificateurs

- $\forall$ : « **pour tout** ». $\exists$ : « **il existe** ».
- La négation de « $P$ et $Q$ » est « non $P$ **ou** non $Q$ ».
- La négation de « $P$ ou $Q$ » est « non $P$ **et** non $Q$ ».
- La négation de « $\forall x,\ P(x)$ » est « $\exists x,\ \text{non } P(x)$ ».
- La négation de « $\exists x,\ P(x)$ » est « $\forall x,\ \text{non } P(x)$ ».

### 7. Types de raisonnement

- **Contre-exemple** : pour montrer qu'une phrase « pour tout » est fausse, un seul exemple qui ne marche pas suffit.
- **Par l'absurde** : on suppose le contraire et on aboutit à une contradiction.
- **Par contraposée** : pour montrer $P \Rightarrow Q$, on montre $\text{non } Q \Rightarrow \text{non } P$.
- **Par récurrence** : pour les propriétés qui dépendent d'un entier $n$.

### Sujets de bac

- « Vrai ou faux ? Justifier » : un contre-exemple pour réfuter, une démonstration pour prouver.
- « La réciproque est-elle vraie ? »
- Questions de QCM avec « condition nécessaire », « condition suffisante ».

## Exercices

### Exercice 1 — Opérations sur les ensembles

Durée : 5 min

Dans $E = \{1, 2, 3, 4, 5, 6\}$, on pose $A = \{1, 2, 3\}$ et $B = \{2, 4, 6\}$. Donne $A \cap B$, $A \cup B$, $\overline{A}$ et $\overline{A \cup B}$.

Correction :

$A \cap B = \{2\}$, $A \cup B = \{1, 2, 3, 4, 6\}$, $\overline{A} = \{4, 5, 6\}$, $\overline{A \cup B} = \{5\}$.

### Exercice 2 — Réciproque et contraposée

Durée : 10 min

On considère : « Si un entier $n$ est multiple de 4, alors il est pair. »

1. Cette implication est-elle vraie ?
2. Énonce sa réciproque. Est-elle vraie ?
3. Énonce sa contraposée. Est-elle vraie ?

Correction :

1. Vraie : $n = 4k = 2(2k)$ est pair.
2. Réciproque : « si $n$ est pair, alors il est multiple de 4 ». Fausse : contre-exemple $n = 6$.
3. Contraposée : « si $n$ est impair, alors il n'est pas multiple de 4 ». Vraie (comme l'implication de départ).

### Exercice 3 — Nécessaire ou suffisante ?

Durée : 10 min

Complète par « nécessaire », « suffisante » ou « nécessaire et suffisante » :

1. « $x > 3$ » est une condition … pour « $x > 1$ ».
2. « $f$ est continue sur $[a ; b]$ » est une condition … pour « $f$ est dérivable sur $[a ; b]$ ».
3. « $\Delta > 0$ » est une condition … pour qu'un trinôme ait deux racines distinctes.

Correction :

1. Suffisante (si $x > 3$, alors $x > 1$ ; mais $x = 2$ montre qu'elle n'est pas nécessaire).
2. Nécessaire (dérivable implique continue, mais pas l'inverse).
3. Nécessaire et suffisante.

### Exercice 4 — Négations

Durée : 10 min

Écris la négation de :

1. « Tous les élèves de la classe ont la moyenne. »
2. « Il existe un réel $x$ tel que $x^2 = -1$. »
3. « $x \geq 0$ et $y \geq 0$. »

Correction :

1. « Il existe un élève de la classe qui n'a pas la moyenne. »
2. « Pour tout réel $x$, $x^2 \neq -1$. » (C'est la négation qui est vraie.)
3. « $x < 0$ ou $y < 0$. »

### Exercice 5 — Raisonnement par l'absurde ⭐

Durée : 15 min

Montre par l'absurde que $\sqrt{2}$ n'est pas un nombre rationnel.

Indice : Suppose $\sqrt{2} = \frac{p}{q}$ avec une fraction **irréductible**, élève au carré, et montre que $p$ et $q$ sont tous les deux pairs.

Correction :

Supposons $\sqrt{2} = \frac{p}{q}$ avec $p$, $q$ entiers et la fraction irréductible. Alors $p^2 = 2q^2$, donc $p^2$ est pair, donc $p$ est pair (car le carré d'un impair est impair) : $p = 2k$.

Alors $4k^2 = 2q^2$, soit $q^2 = 2k^2$ : $q^2$ est pair, donc $q$ est pair. Donc $p$ et $q$ sont pairs : la fraction n'est pas irréductible. C'est une contradiction, donc $\sqrt{2}$ est irrationnel.

## QCM

? $A \cap B$ contient les éléments qui sont :
+ dans $A$ et dans $B$
- dans $A$ ou dans $B$
- ni dans $A$ ni dans $B$
> Intersection = « et ».

? En mathématiques, « $A$ ou $B$ » est vrai quand :
+ au moins une des deux est vraie
- exactement une des deux est vraie
- les deux sont vraies
> Le « ou » mathématique est inclusif.

? La contraposée de « $P \Rightarrow Q$ » est :
- $Q \Rightarrow P$
+ $\text{non } Q \Rightarrow \text{non } P$
- $\text{non } P \Rightarrow \text{non } Q$
> $Q \Rightarrow P$ est la réciproque.

? Une implication et sa contraposée :
+ sont toujours toutes les deux vraies ou toutes les deux fausses
- n'ont aucun rapport
- sont toujours vraies
> Elles sont équivalentes.

? La négation de « pour tout $x$, $f(x) > 0$ » est :
- « pour tout $x$, $f(x) < 0$ »
+ « il existe $x$ tel que $f(x) \leq 0$ »
- « il existe $x$ tel que $f(x) < 0$ »
> On échange $\forall$ et $\exists$, et on nie la propriété : le contraire de $>$ est $\leq$.

? Pour montrer qu'une affirmation « pour tout $n$… » est fausse, il suffit :
+ d'un contre-exemple
- de dix exemples
- d'une récurrence
> Un seul cas qui ne marche pas suffit.

? « $x = 3$ » est, pour « $x^2 = 9$ », une condition :
+ suffisante mais pas nécessaire
- nécessaire mais pas suffisante
- nécessaire et suffisante
> $x = -3$ donne aussi $x^2 = 9$.

? La négation de « $P$ et $Q$ » est :
- « non $P$ et non $Q$ »
+ « non $P$ ou non $Q$ »
- « $P$ ou $Q$ »
> Loi de De Morgan.

? Le complémentaire de $A \cup B$ est :
+ $\overline{A} \cap \overline{B}$
- $\overline{A} \cup \overline{B}$
- $A \cap B$
> Loi de De Morgan.

? On écrit $\iff$ entre deux lignes de calcul seulement si :
+ on peut passer de chaque ligne à l'autre dans les deux sens
- le calcul est long
- on va de la première à la deuxième
> Sinon, on écrit « donc ».

## Flashcards

$A \cap B$ :: Éléments dans $A$ et dans $B$
$A \cup B$ :: Éléments dans $A$ ou dans $B$ (ou inclusif)
Lois de De Morgan :: $\overline{A \cap B} = \overline{A} \cup \overline{B}$ et $\overline{A \cup B} = \overline{A} \cap \overline{B}$
Réciproque de $P \Rightarrow Q$ :: $Q \Rightarrow P$ (pas forcément vraie)
Contraposée de $P \Rightarrow Q$ :: $\text{non } Q \Rightarrow \text{non } P$ (équivalente)
Condition suffisante :: $P$ suffit pour $Q$ : $P \Rightarrow Q$
Condition nécessaire :: $Q$ est nécessaire pour $P$ : $P \Rightarrow Q$
Négation de « pour tout $x$, $P(x)$ » :: « Il existe $x$ tel que non $P(x)$ »
Raisonnement par l'absurde :: Supposer le contraire et aboutir à une contradiction
Réfuter un « pour tout » :: Un contre-exemple suffit

## Textes à trous

### Ensembles

L'[[intersection]] de $A$ et $B$ contient les éléments communs. La [[réunion]] contient les éléments de $A$ ou de $B$. Le [[complémentaire]] de $A$ contient les éléments qui ne sont pas dans $A$.

### Implication

La [[réciproque]] de « si $P$ alors $Q$ » est « si $Q$ alors $P$ » : elle peut être fausse. La [[contraposée]] est « si non $Q$ alors non $P$ » : elle est toujours [[équivalente]] à l'implication.

### Négation

La négation de « pour tout » est « il [[existe]] ». La négation de « et » est « [[ou]] ».

### Raisonnements

Pour montrer qu'une affirmation générale est fausse, il suffit d'un [[contre-exemple]]. Dans un raisonnement par l'[[absurde]], on suppose le contraire pour aboutir à une [[contradiction]].

## Feynman

### Réciproque et contraposée
Mots : si alors / implication ; réciproque ; contraposée ; équivalente ; contre-exemple
Aide : Explique avec « s'il pleut, le sol est mouillé ».
