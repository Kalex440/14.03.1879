titre: Concentration et loi des grands nombres
niveau: Terminale
résumé: Inégalité de Bienaymé-Tchebychev, inégalité de concentration, loi faible des grands nombres.
---
## Cours

### 1. L'idée

Plus on répète une expérience, plus la **moyenne** des résultats se rapproche de l'**espérance**. Ce chapitre donne des outils pour **mesurer** ce rapprochement.

> 💡 Image : lance une pièce 10 fois, tu peux avoir 7 piles (70 %). Lance-la 10 000 fois, tu seras presque sûrement très proche de 50 %.

### 2. Inégalité de Bienaymé-Tchebychev

Pour toute variable aléatoire $X$ d'espérance $\mu$ et de variance $V$, et pour tout réel $\delta > 0$ :

$$P\big(\lvert X - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{\delta^2}$$

Elle **majore** la probabilité que $X$ s'éloigne de son espérance d'au moins $\delta$.

Version « intervalle » : $P\big(\lvert X - \mu \rvert < \delta\big) \geq 1 - \frac{V(X)}{\delta^2}$, c'est-à-dire $P(\mu - \delta < X < \mu + \delta) \geq 1 - \frac{V(X)}{\delta^2}$.

> 💡 Avec $\delta = k\sigma$ : $P\big(\lvert X - \mu \rvert \geq k\sigma\big) \leq \frac{1}{k^2}$. Par exemple, $X$ s'écarte de plus de $2\sigma$ de sa moyenne avec une probabilité d'au plus 25 %.

### 3. Inégalité de concentration

Soit $M_n$ la moyenne d'un échantillon de taille $n$ de la loi de $X$ (espérance $\mu$, variance $V$). Comme $E(M_n) = \mu$ et $V(M_n) = \frac{V}{n}$ :

$$P\big(\lvert M_n - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{n\delta^2}$$

### 4. Loi (faible) des grands nombres

Pour tout $\delta > 0$ :

$$\lim_{n\to+\infty} P\big(\lvert M_n - \mu \rvert \geq \delta\big) = 0$$

> 💡 Traduction : la probabilité que la moyenne s'éloigne de l'espérance (même un tout petit peu) devient aussi petite qu'on veut quand l'échantillon grandit. C'est ce qui justifie les **sondages** et les **simulations**.

### 5. Choisir la taille d'un échantillon

Pour que $P\big(\lvert M_n - \mu \rvert \geq \delta\big) \leq \alpha$, il **suffit** que $\frac{V(X)}{n\delta^2} \leq \alpha$, c'est-à-dire :

$$n \geq \frac{V(X)}{\alpha\,\delta^2}$$

> 💡 Ces inégalités sont souvent **larges** (pessimistes) : la vraie probabilité est en général bien plus petite que la borne.

### Sujets de bac

- « À l'aide de l'inégalité de Bienaymé-Tchebychev, minorer $P(10 < X < 30)$ » : reconnaître un intervalle centré en $\mu$.
- « Déterminer une taille d'échantillon $n$ pour laquelle la probabilité que la moyenne soit dans $]\mu - 0{,}1 ; \mu + 0{,}1[$ est au moins 0,95. »
- « Interpréter la loi des grands nombres dans le contexte. »

## Exercices

### Exercice 1 — Appliquer Bienaymé-Tchebychev

Durée : 10 min

$X$ a pour espérance 50 et pour variance 16.

1. Majore $P\big(\lvert X - 50 \rvert \geq 10\big)$.
2. Minore $P(40 < X < 60)$.

Correction :

1. $P\big(\lvert X - 50 \rvert \geq 10\big) \leq \frac{16}{10^2} = 0{,}16$.
2. $P(40 < X < 60) = P\big(\lvert X - 50 \rvert < 10\big) \geq 1 - 0{,}16 = 0{,}84$.

### Exercice 2 — Avec une loi binomiale

Durée : 15 min

$X$ suit $\mathcal{B}(100 ; 0{,}5)$.

1. Calcule $E(X)$ et $V(X)$.
2. Avec l'inégalité de Bienaymé-Tchebychev, minore $P(40 < X < 60)$.
3. Compare avec la valeur donnée par la calculatrice, $P(41 \leq X \leq 59) \approx 0{,}943$.

Correction :

1. $E(X) = 50$ et $V(X) = 100 \times 0{,}5 \times 0{,}5 = 25$.
2. $P(40 < X < 60) = P\big(\lvert X - 50 \rvert < 10\big) \geq 1 - \frac{25}{100} = 0{,}75$.
3. La vraie probabilité ($\approx 0{,}943$) est bien supérieure à 0,75 : l'inégalité est vraie mais large.

### Exercice 3 — Taille d'un échantillon

Durée : 15 min

On lance $n$ fois un dé équilibré et on note $M_n$ la moyenne des résultats. On rappelle que $E(X) = 3{,}5$ et $V(X) = \frac{35}{12}$.

Quelle valeur de $n$ suffit pour que $P\big(\lvert M_n - 3{,}5 \rvert \geq 0{,}1\big) \leq 0{,}05$ ?

Indice : Utilise l'inégalité de concentration et résous $\frac{V(X)}{n\delta^2} \leq 0{,}05$.

Correction :

Il suffit que $\frac{35/12}{n \times 0{,}01} \leq 0{,}05$, soit $n \geq \frac{35/12}{0{,}0005} = \frac{35}{0{,}006} \approx 5833{,}3$. Donc $n = 5834$ lancers suffisent.

### Exercice 4 — Fréquence de pile

Durée : 15 min

On lance $n$ fois une pièce équilibrée. $F_n$ est la fréquence de pile (c'est la moyenne d'un échantillon de la loi de Bernoulli de paramètre 0,5).

1. Donne $E(F_n)$ et $V(F_n)$.
2. Majore $P\big(\lvert F_n - 0{,}5 \rvert \geq 0{,}05\big)$ pour $n = 1000$.
3. Que dit la loi des grands nombres ?

Correction :

1. $E(F_n) = 0{,}5$ et $V(F_n) = \frac{0{,}25}{n}$.
2. $P\big(\lvert F_n - 0{,}5 \rvert \geq 0{,}05\big) \leq \frac{0{,}25}{1000 \times 0{,}0025} = 0{,}1$.
3. Quand $n \to +\infty$, la probabilité que $F_n$ s'écarte de 0,5 d'au moins $\delta$ tend vers 0 : la fréquence de pile se rapproche de 0,5.

### Exercice 5 — Vrai ou faux ? ⭐

Durée : 10 min

1. L'inégalité de Bienaymé-Tchebychev donne la valeur exacte de $P\big(\lvert X - \mu \rvert \geq \delta\big)$.
2. Si $V(X) = 4$, alors $P\big(\lvert X - \mu \rvert \geq 1\big) \leq 4$ est une information utile.
3. La loi des grands nombres dit qu'après 5 « pile » de suite, « face » est plus probable.

Correction :

1. Faux : elle donne seulement une **majoration**.
2. Faux : une probabilité est toujours $\leq 1$, donc la borne 4 n'apprend rien. Il faut prendre $\delta$ plus grand que $\sigma$ pour avoir une information.
3. Faux : les lancers sont indépendants, la pièce n'a pas de mémoire. La loi des grands nombres parle de la **moyenne** sur un très grand nombre de lancers.

## QCM

? L'inégalité de Bienaymé-Tchebychev s'écrit :
+ $P\big(\lvert X - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{\delta^2}$
- $P\big(\lvert X - \mu \rvert \geq \delta\big) \geq \frac{V(X)}{\delta^2}$
- $P\big(\lvert X - \mu \rvert \geq \delta\big) = \frac{V(X)}{\delta}$
> C'est une majoration, avec $\delta$ au carré.

? Si $V(X) = 9$, $P\big(\lvert X - \mu \rvert \geq 6\big)$ est au plus :
+ $0{,}25$
- $1{,}5$
- $0{,}5$
> $\frac{9}{36} = 0{,}25$.

? $P(\mu - \delta < X < \mu + \delta)$ est au moins :
+ $1 - \frac{V(X)}{\delta^2}$
- $\frac{V(X)}{\delta^2}$
- $\delta^2$
> On passe à l'événement contraire.

? L'inégalité de concentration concerne :
- une seule variable
+ la moyenne d'un échantillon
- la variance d'un échantillon
> $P\big(\lvert M_n - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{n\delta^2}$.

? Quand $n$ augmente, la borne $\frac{V(X)}{n\delta^2}$ :
+ diminue
- augmente
- reste la même
> $n$ est au dénominateur.

? La loi des grands nombres dit que :
+ la moyenne d'un échantillon se rapproche de l'espérance quand $n$ grandit
- chaque résultat se rapproche de l'espérance
- après une série de succès, un échec est plus probable
> C'est la moyenne qui se stabilise, pas chaque résultat.

? Pour que $P\big(\lvert M_n - \mu \rvert \geq \delta\big) \leq \alpha$, il suffit que :
+ $n \geq \frac{V(X)}{\alpha\delta^2}$
- $n \leq \frac{V(X)}{\alpha\delta^2}$
- $n \geq \alpha\delta^2$
> On résout $\frac{V(X)}{n\delta^2} \leq \alpha$.

? $P\big(\lvert X - \mu \rvert \geq 2\sigma\big)$ est au plus :
- $0{,}5$
+ $0{,}25$
- $0{,}05$
> $\frac{\sigma^2}{4\sigma^2} = \frac{1}{4}$.

? Les bornes de Bienaymé-Tchebychev sont souvent :
+ larges (pessimistes)
- exactes
- fausses
> La vraie probabilité est souvent bien plus favorable.

## Flashcards

Inégalité de Bienaymé-Tchebychev :: $P\big(\lvert X - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{\delta^2}$
Version intervalle :: $P\big(\lvert X - \mu \rvert < \delta\big) \geq 1 - \frac{V(X)}{\delta^2}$
Avec $\delta = k\sigma$ :: $P\big(\lvert X - \mu \rvert \geq k\sigma\big) \leq \frac{1}{k^2}$
Inégalité de concentration :: $P\big(\lvert M_n - \mu \rvert \geq \delta\big) \leq \frac{V(X)}{n\delta^2}$
Loi des grands nombres :: $\lim_{n\to+\infty} P\big(\lvert M_n - \mu \rvert \geq \delta\big) = 0$
Taille d'échantillon suffisante :: $n \geq \frac{V(X)}{\alpha\delta^2}$
Ce que ne dit pas la loi des grands nombres :: Qu'un résultat « doit » compenser les précédents (pas de mémoire)

## Textes à trous

### Bienaymé-Tchebychev

L'inégalité de Bienaymé-Tchebychev donne une [[majoration]] de la probabilité que $X$ s'éloigne de son [[espérance]] d'au moins $\delta$. La borne est $\frac{V(X)}{\delta^2}$ : plus la [[variance]] est petite, plus $X$ reste proche de sa moyenne.

### Concentration

Pour la moyenne $M_n$ d'un échantillon, la borne devient $\frac{V(X)}{n\delta^2}$ : elle [[diminue]] quand la taille $n$ de l'échantillon augmente.

### Grands nombres

La loi des grands [[nombres]] dit que la probabilité que la [[moyenne]] s'écarte de l'espérance tend vers [[0]] quand $n$ tend vers l'infini.

## Feynman

### La loi des grands nombres
Mots : moyenne ; espérance ; échantillon grand / n grand ; probabilité tend vers 0 ; indépendants
Aide : Explique pourquoi un sondage sur 10 000 personnes est plus fiable qu'un sondage sur 10 personnes.
