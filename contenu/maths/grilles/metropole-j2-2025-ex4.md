titre: Métropole 2025 (jour 2) · Exercice 4, partie B : équation différentielle et étude de la vitesse
consigne: Exercice 4, partie B seulement. Fais-la sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
contexte: Un chariot de manège entre dans une zone de freinage. On note $t$ le temps (en secondes) depuis son arrivée dans cette zone. Sa vitesse (en m/s) est une fonction $v$, dérivable, solution de l'équation différentielle $(E) : y'+0{,}6y=e^{-0,6t}$, avec $v(0)=12$.
---
### B.1 · Équation différentielle (1,5 pts)
Q : a. Trouver les solutions de $(E') : y'+0{,}6y=0$.
Q : b. Vérifier que $g(t)=t\,e^{-0,6t}$ est solution de $(E)$.
Q : c. En déduire les solutions de $(E)$.
Q : d. En déduire que $v(t)=(12+t)e^{-0,6t}$.
Repère : une **équation différentielle** $y'+0{,}6y=\dots$ et une fonction $g$ « dont on vérifie qu'elle est solution ».
1. Résous d'abord l'équation **sans second membre** $y'+0{,}6y=0$ : $y=Ce^{-0,6t}$.
2. Pour vérifier que $g$ est solution : calcule $g'$, **remplace** dans le membre de gauche et retrouve le second membre.
3. Solution générale = **solution particulière + solutions sans second membre**.
4. Utilise la **condition initiale** $v(0)=12$ pour trouver $C$.
- Solutions de $y'+0{,}6y=0$ : $y(t)=Ce^{-0,6t}$ avec $C$ réel
- $g'(t)=e^{-0,6t}-0{,}6t\,e^{-0,6t}$, donc $g'(t)+0{,}6g(t)=e^{-0,6t}$ : $g$ est solution de (E)
- Solutions de (E) : $y(t)=Ce^{-0,6t}+t\,e^{-0,6t}$
- $v(0)=12$ donne $C=12$, donc $v(t)=(12+t)e^{-0,6t}$
> Solution générale = solution particulière + solutions de l'équation sans second membre.

### B.2.a et B.2.b · Dérivée et limite (1 pt)
Q : a. Montrer que $v'(t)=(-6{,}2-0{,}6t)e^{-0,6t}$.
Q : b. Sachant que $v(t)=12e^{-0,6t}+\frac{1}{0{,}6}\times\frac{0{,}6t}{e^{0,6t}}$, trouver la limite de $v$ en $+\infty$.
Repère : dériver un **produit** avec une exponentielle, puis une **limite en $+\infty$**.
1. $(uv)'=u'v+uv'$ avec $(e^{kt})'=ke^{kt}$. **Factorise par l'exponentielle** pour lire facilement le signe.
2. Limite : sépare $v(t)=12e^{-0,6t}+t\,e^{-0,6t}$.
3. Écris $t\,e^{-0,6t}=\frac{t}{e^{0,6t}}$ : c'est une forme « $\frac{\infty}{\infty}$ » réglée par les **croissances comparées** ($\frac{X}{e^X}\to0$).
- $v'(t)=1\times e^{-0,6t}+(12+t)\times(-0{,}6)e^{-0,6t}=(-6{,}2-0{,}6t)e^{-0,6t}$
- $12e^{-0,6t}\to0$ et $\frac{0,6t}{e^{0,6t}}\to0$ (croissances comparées, $\frac{X}{e^X}\to0$), donc $\lim_{t\to+\infty}v(t)=0$
> Revois la dérivée d'un produit et les croissances comparées.

### B.2.c et B.2.d · Variations et solution unique (1,5 pts)
Q : c. Étudier le sens de variation de $v$ et dresser son tableau de variations complet.
Q : d. Montrer que $v(t)=1$ a une unique solution $\alpha$ ; en donner une valeur approchée au dixième.
Repère : « dresser le **tableau de variations** » puis « montrer que $v(t)=1$ a une **unique solution** ».
1. Signe de $v'$ : l'exponentielle est toujours positive, étudie seulement le **facteur affine**.
2. Tableau complet : valeur en $0$ et **limite** en $+\infty$.
3. Corollaire du TVI : $v$ continue, strictement décroissante, et $1$ compris entre la limite $0$ et $v(0)=12$.
4. Valeur approchée de $\alpha$ par **balayage** à la calculatrice (table de valeurs).
- $-6{,}2-0{,}6t<0$ pour $t\geqslant0$ et $e^{-0,6t}>0$, donc $v'(t)<0$ : $v$ strictement décroissante
- Tableau complet : $v(0)=12$, puis $v$ décroît vers $0$ en $+\infty$
- $v$ **continue** et **strictement décroissante**, $1\in\,]0;12]$ : $v(t)=1$ a une **unique** solution $\alpha$
- Valeur approchée : $\alpha\approx4{,}7$ (à la calculatrice)
> Même rédaction que le théorème des valeurs intermédiaires, avec la limite comme borne.

### B.3 · Interprétation (0,5 pt)
Q : Quand la vitesse devient inférieure ou égale à 1 m/s, un système d'arrêt se déclenche. Au bout de combien de temps ? Justifier.
Repère : une question **concrète** (« au bout de combien de temps… »).
1. Traduis la phrase en **inéquation** : $v(t)\leqslant1$.
2. Résous-la grâce au **sens de variation** de $v$ et à $\alpha$.
3. Réponds par une **phrase**, avec l'unité (secondes).
- $v$ est décroissante, donc $v(t)\leqslant1\iff t\geqslant\alpha$ : le système s'enclenche au bout d'environ 4,7 secondes
> Termine toujours par une phrase qui répond à la question posée, avec l'unité.
