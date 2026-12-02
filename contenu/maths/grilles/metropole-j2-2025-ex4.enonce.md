**Exercice 4 (6 points), partie B**

L'objet de cet exercice est l'étude de l'arrêt d'un chariot sur un manège, à partir du moment où il entre dans la zone de freinage en fin de parcours. On note $t$ le temps écoulé, exprimé en seconde, à partir du moment où le chariot arrive sur la zone de freinage.

*(La partie A, lectures graphiques, et la partie C, calcul de distance, ne sont pas traitées ici : voir le sujet complet.)*

**Partie B**

On modélise la vitesse instantanée du chariot, en mètre par seconde ($\mathrm{m.s^{-1}}$), en fonction de $t$, par une fonction $v$ définie sur $[0;+\infty[$. On admet que :

- la fonction $v$ est dérivable sur son ensemble de définition, et on note $v'$ sa fonction dérivée ;
- la fonction $v$ est une solution de l'équation différentielle $(E) : y'+0{,}6y=\mathrm{e}^{-0,6t}$, où $y$ est une fonction inconnue et où $y'$ est la fonction dérivée de $y$.

On précise de plus que, lors de son arrivée sur la zone de freinage, la vitesse du chariot est égale à $12\ \mathrm{m.s^{-1}}$, c'est-à-dire $v(0)=12$.

1. Résolution de l'équation différentielle.
   - a. On considère l'équation différentielle $(E') : y'+0{,}6y=0$. Déterminer les solutions de l'équation différentielle $(E')$ sur $[0;+\infty[$.
   - b. Soit $g$ la fonction définie sur $[0;+\infty[$ par $g(t)=t\,\mathrm{e}^{-0,6t}$. Vérifier que la fonction $g$ est une solution de l'équation différentielle $(E)$.
   - c. En déduire les solutions de l'équation différentielle $(E)$ sur $[0;+\infty[$.
   - d. En déduire que pour tout réel $t$ appartenant à l'intervalle $[0;+\infty[$, on a : $v(t)=(12+t)\,\mathrm{e}^{-0,6t}$.
2. Dans cette question, on étudie la fonction $v$ sur $[0;+\infty[$.
   - a. Montrer que pour tout réel $t\in[0;+\infty[$, $v'(t)=(-6{,}2-0{,}6t)\,\mathrm{e}^{-0,6t}$.
   - b. En admettant que $v(t)=12\,\mathrm{e}^{-0,6t}+\dfrac{1}{0{,}6}\times\dfrac{0{,}6t}{\mathrm{e}^{0,6t}}$, déterminer la limite de $v$ en $+\infty$.
   - c. Étudier le sens de variation de la fonction $v$ et dresser son tableau de variation complet. Justifier.
   - d. Montrer que l'équation $v(t)=1$ admet une solution unique $\alpha$, dont on donnera une valeur approchée au dixième.
3. Lorsque la vitesse du chariot est inférieure ou égale à 1 mètre par seconde, un système mécanique se déclenche permettant son arrêt complet. Déterminer au bout de combien de temps ce système entre en action. Justifier.
