titre: Métropole et La Réunion, 8 septembre 2026 · Exercice 1 : probabilités, loi binomiale, Bienaymé-Tchebychev (livraisons)
consigne: Exercice 1 (5 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié. Donne les valeurs exactes quand c'est possible, sinon arrondis au dixième.
contexte: Une entreprise livre des colis. **60 %** des livraisons sont faites par un livreur expérimenté, les autres par un débutant. Un livreur expérimenté respecte le délai pour **95 %** des colis, un débutant pour **75 %**. On choisit une livraison au hasard : $E$ est l'évènement « le livreur est expérimenté » et $R$ « le délai est respecté ». Les parties A, B et C sont indépendantes.
---
### Partie A · Probabilités conditionnelles (1,5 pts)
Q : 1. Calculer $P(E\cap R)$.
Q : 2. Justifier que $P(R)=0{,}87$ et interpréter ce résultat.
Q : 3. Un colis est arrivé dans les délais. Quelle est la probabilité que son livreur soit expérimenté ?
Repère : des pourcentages donnés **pour une catégorie** de livreurs : ce sont des probabilités conditionnelles, donc on fait un **arbre**.
1. Place 0,6 et 0,4 sur les premières branches, puis 0,95 et 0,75 sur les branches qui mènent à $R$.
2. Le long d'un chemin, on **multiplie**. Pour $P(R)$, on **ajoute** les chemins qui mènent à $R$ (probabilités totales).
3. « Sachant que » $R$ est réalisé : $P_R(E)=\frac{P(E\cap R)}{P(R)}$.
- $P(E\cap R)=0{,}6\times0{,}95=0{,}57$
- $P(R)=0{,}57+0{,}4\times0{,}75=0{,}87$ (formule des probabilités totales)
- Interprétation : 87 % des livraisons de l'entreprise respectent le délai
- $P_R(E)=\frac{0{,}57}{0{,}87}\approx0{,}655$, soit environ 0,7
> Ne confonds pas $P_E(R)=0{,}95$ (donnée) et $P_R(E)$ (question 3).

### Partie B · Loi binomiale (1,5 pts)
Q : On étudie 200 livraisons faites par des livreurs expérimentés (choix assimilé à un tirage avec remise). $X$ compte les colis arrivés dans les délais.
Q : 1. Justifier que $X$ suit une loi binomiale et donner ses paramètres.
Q : 2. L'évènement « les 200 colis arrivent dans les délais » est-il impossible ?
Q : 3. Donner $P(X\geqslant190)$ et interpréter.
Repère : on **répète** la même expérience à deux issues et on **compte** les succès : loi binomiale.
1. Cite les trois arguments : deux issues (succès ou échec), répétitions **identiques et indépendantes**, $X$ compte les succès.
2. « Impossible » veut dire probabilité **exactement** égale à 0. Une probabilité minuscule n'est pas nulle.
3. À la calculatrice : $P(X\geqslant190)=1-P(X\leqslant189)$.
- On répète 200 fois, de façon identique et indépendante, une épreuve à deux issues (succès : délai respecté, probabilité 0,95)
- $X$ compte les succès : $X$ suit la loi binomiale de paramètres $n=200$ et $p=0{,}95$
- $P(X=200)=0{,}95^{200}\approx0{,}000035>0$ : très peu probable, mais **pas impossible**
- $P(X\geqslant190)\approx0{,}583$, soit environ 0,6 : il y a à peu près 6 chances sur 10 qu'au moins 190 colis arrivent dans les délais
> Attention au décalage : le contraire de « au moins 190 » est « au plus 189 ».

### Partie C.1 à C.3 · Somme de deux variables (1 pt)
Q : On observe 120 livraisons en zone A et 80 en zone B ; une zone n'a pas d'effet sur l'autre. $X_A$ et $X_B$ comptent les colis arrivés dans les délais dans chaque zone. On admet que $X_A$ suit la loi $\mathcal B(120\,;0{,}85)$ et $X_B$ la loi $\mathcal B(80\,;0{,}9)$. On pose $S=X_A+X_B$.
Q : 1. Calculer l'espérance et la variance de $X_A$ et de $X_B$.
Q : 2. Calculer $E(S)$.
Q : 3. Quelle condition permet d'affirmer que $V(S)=22{,}5$ ?
Repère : une **somme** de variables aléatoires, avec espérance et variance.
1. Pour une loi binomiale : $E=np$ et $V=np(1-p)$.
2. L'espérance d'une somme est **toujours** la somme des espérances.
3. La variance d'une somme est la somme des variances **si les variables sont indépendantes**.
- $E(X_A)=120\times0{,}85=102$ et $V(X_A)=102\times0{,}15=15{,}3$
- $E(X_B)=80\times0{,}9=72$ et $V(X_B)=72\times0{,}1=7{,}2$
- $E(S)=102+72=174$ (linéarité de l'espérance)
- $V(S)=15{,}3+7{,}2=22{,}5$ parce que $X_A$ et $X_B$ sont **indépendantes**
> Le mot attendu à la question 3 est « indépendantes ». Il n'est pas nécessaire pour l'espérance.

### Partie C.4 · Inégalité de Bienaymé-Tchebychev (1 pt)
Q : Minorer $P(S\in[165;183])$ et interpréter le résultat.
Repère : « **minorer** » la probabilité d'un intervalle **centré sur l'espérance** : Bienaymé-Tchebychev.
1. Vérifie que l'intervalle est centré sur $E(S)=174$ : $174-9=165$ et $174+9=183$.
2. L'inégalité porte sur l'évènement **contraire** : $P(|S-E(S)|\geqslant a)\leqslant\frac{V(S)}{a^2}$.
3. $S$ est un nombre entier : sortir de l'intervalle, c'est s'écarter de 174 d'au moins **10**. On prend donc $a=10$.
4. Reviens à l'évènement de départ avec $1-\dots$
- $S\in[165;183]$ équivaut à $|S-174|<10$, car $S$ ne prend que des valeurs entières
- $P(|S-174|\geqslant10)\leqslant\frac{22{,}5}{10^2}=0{,}225$
- $P(S\in[165;183])\geqslant1-0{,}225=0{,}775$ : il y a **au moins** 77,5 % de chances que 165 à 183 colis sur 200 arrivent dans les délais
> Avec $a=9$, tu obtiens $1-\frac{22{,}5}{81}\approx0{,}72$ : c'est juste aussi (cela minore $P(166\leqslant S\leqslant182)$, donc la probabilité cherchée), mais moins précis. Et n'arrondis jamais un minorant vers le haut.
