titre: Métropole 2026 (jour 1) · Exercice 3 : équation différentielle, suite et Python (chauffage d'une pièce)
consigne: Exercice 3 (6 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
contexte: Un chauffage s'allume quand la pièce est à 18 °C ou moins, et s'éteint à 20 °C. **Partie A (il chauffe)** : la température $T(t)$, avec $t$ en **dizaines de minutes**, est solution de $(E) : y'=-0{,}035y+0{,}91$ sur $[0;+\infty[$, avec $T(0)=18$. **Partie B (il est éteint)** : la température après $n$ dizaines de minutes est $u_n$, avec $u_0=20$ et $u_{n+1}=0{,}965u_n+0{,}35+0{,}07e^{-0,1n}$.
---
### A.1 et A.2 · Équation différentielle (1 pt)
Q : 1. Donner toutes les solutions de $(E)$.
Q : 2. En déduire que $T(t)=26-8e^{-0,035t}$.
Repère : une équation de la forme $y'=ay+b$, puis une **condition initiale**.
1. Repère $a$ et $b$. Ici $a=-0{,}035$ et $b=0{,}91$.
2. Les solutions sont $t\mapsto Ce^{at}-\frac ba$, avec $C$ réel. Attention au signe de $-\frac ba$.
3. Remplace $t$ par $0$ : comme $e^0=1$, tu trouves $C$ tout de suite.
- Solution constante : $-\frac ba=\frac{0{,}91}{0{,}035}=26$
- Solutions de $(E)$ : $t\mapsto Ce^{-0,035t}+26$, avec $C$ réel
- $T(0)=18$ donne $C+26=18$, donc $C=-8$ et $T(t)=26-8e^{-0,035t}$
> Écris toujours « avec $C$ réel » : sans cette précision, tu ne donnes pas toutes les solutions.

### A.3 et A.4 · Utiliser le modèle (1,5 pts)
Q : 3. Au bout de combien de temps la pièce atteint-elle 20 °C ? Répondre en heures et minutes.
Q : 4. Si le chauffage tombe en panne et ne s'éteint plus, la pièce peut-elle dépasser 28 °C ?
Repère : « au bout de combien de temps » = **résoudre une équation** ; « peut-elle dépasser » = chercher un **majorant**.
1. Isole l'exponentielle, puis applique $\ln$ aux deux membres.
2. Relis l'unité de $t$ avant de conclure : ici, ce sont des dizaines de minutes.
3. Pour un majorant, pars de ce que tu sais : une exponentielle est **toujours strictement positive**.
- $T(t)=20\iff e^{-0,035t}=0{,}75\iff t=\frac{\ln(0{,}75)}{-0{,}035}\approx8{,}22$
- Conversion : $8{,}22$ dizaines de minutes, c'est environ 82 minutes, soit **1 h 22 min**
- $e^{-0,035t}>0$, donc $T(t)<26$ pour tout $t\geqslant0$ : la pièce ne dépassera jamais 28 °C
> L'erreur classique : répondre « 8,22 minutes ». Vérifie l'unité dans l'énoncé.

### B.1 et B.2 · Calcul et récurrence (1 pt)
Q : 1. Montrer que $u_1=19{,}72$.
Q : 2. Montrer par récurrence que $u_n>10$ pour tout entier naturel $n$.
Repère : « montrer **par récurrence** » : trois étapes attendues, initialisation, hérédité, conclusion.
1. Pour $u_1$, remplace $n$ par $0$ dans la formule : $e^{-0,1\times0}=1$.
2. Hérédité : suppose $u_n>10$, puis reconstruis $u_{n+1}$ pas à pas (multiplie par $0{,}965$, ajoute $0{,}35$).
3. Il reste le terme $0{,}07e^{-0,1n}$ : il est positif, donc il ne peut qu'augmenter le résultat.
- $u_1=0{,}965\times20+0{,}35+0{,}07=19{,}72$
- Initialisation : $u_0=20>10$
- Hérédité : si $u_n>10$, alors $0{,}965u_n+0{,}35>9{,}65+0{,}35=10$, et $0{,}07e^{-0,1n}>0$, donc $u_{n+1}>10$
- Conclusion : la propriété est vraie au rang 0 et héréditaire, donc $u_n>10$ pour tout entier naturel $n$
> Écris la phrase de conclusion : elle rapporte des points et on l'oublie souvent.

### B.3 et B.4 · Convergence et limite (1,5 pts)
Q : 3. On admet que $(u_n)$ est décroissante. Montrer qu'elle converge.
Q : 4. Justifier que sa limite $\ell$ vérifie $x=0{,}965x+0{,}35$, la calculer et l'interpréter.
Repère : « décroissante » et « minorée » dans la même partie : **théorème de convergence monotone**.
1. Cite les **deux** hypothèses du théorème : décroissante **et** minorée.
2. Passe à la limite dans la relation de récurrence : $u_{n+1}$ et $u_n$ ont la même limite $\ell$.
3. Termine par une phrase sur la température de la pièce.
- $(u_n)$ est décroissante et minorée par 10, donc elle converge
- $u_n\to\ell$, donc $u_{n+1}\to\ell$ aussi ; comme $e^{-0,1n}\to0$, on obtient en passant à la limite : $\ell=0{,}965\ell+0{,}35$
- $0{,}035\ell=0{,}35$, donc $\ell=10$
- Interprétation : si le chauffage restait éteint très longtemps, la température se rapprocherait de 10 °C
> « Minorée par 10 » ne prouve pas que la limite vaut 10 : c'est l'équation qui le montre.

### B.5 · Programme Python (1 pt)
Q : a. La fonction `marche()` renvoie le nombre de dizaines de minutes au bout duquel le chauffage se remet en marche. Elle part de `n = 0` (ligne 2) et `u = 20` (ligne 3), et finit par `return n` (ligne 7). Compléter la ligne 4 : `while … :`, la ligne 5 : `u = …` et la ligne 6 : `n = …` (la fonction `exp` est déjà importée).
Q : b. Donner ce nombre.
Repère : une boucle `while` qui cherche un **seuil**.
1. La boucle tourne **tant que le seuil n'est pas atteint** : écris la condition contraire de celle qu'on attend.
2. Calcule `u` **avant** d'augmenter `n`, car la formule de $u_{n+1}$ utilise $n$.
3. Pour la valeur, fais défiler la suite à la calculatrice jusqu'au premier terme inférieur ou égal à 18.
- Ligne 4 : `while u > 18:`
- Ligne 5 : `u = 0.965*u + 0.35 + 0.07*exp(-0.1*n)` et ligne 6 : `n = n + 1`
- $u_7\approx18{,}12>18$ et $u_8\approx17{,}87\leqslant18$, et la suite est décroissante : le chauffage se remet en marche au bout de **8** dizaines de minutes
> Donne les deux termes qui entourent le seuil ($u_7$ et $u_8$) : c'est ta justification.
