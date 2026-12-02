titre: Métropole 2025 (jour 2) · Exercice 4, partie B : équation différentielle et étude de la vitesse
consigne: Exercice 4, partie B seulement. Fais-la sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
---
### B.1 · Équation différentielle (1,5 pts)
- Solutions de $y'+0{,}6y=0$ : $y(t)=Ce^{-0,6t}$ avec $C$ réel
- $g'(t)=e^{-0,6t}-0{,}6t\,e^{-0,6t}$, donc $g'(t)+0{,}6g(t)=e^{-0,6t}$ : $g$ est solution de (E)
- Solutions de (E) : $y(t)=Ce^{-0,6t}+t\,e^{-0,6t}$
- $v(0)=12$ donne $C=12$, donc $v(t)=(12+t)e^{-0,6t}$
> Solution générale = solution particulière + solutions de l'équation sans second membre.

### B.2.a et B.2.b · Dérivée et limite (1 pt)
- $v'(t)=1\times e^{-0,6t}+(12+t)\times(-0{,}6)e^{-0,6t}=(-6{,}2-0{,}6t)e^{-0,6t}$
- $12e^{-0,6t}\to0$ et $\frac{0,6t}{e^{0,6t}}\to0$ (croissances comparées, $\frac{X}{e^X}\to0$), donc $\lim_{t\to+\infty}v(t)=0$
> Revois la dérivée d'un produit et les croissances comparées.

### B.2.c et B.2.d · Variations et solution unique (1,5 pts)
- $-6{,}2-0{,}6t<0$ pour $t\geqslant0$ et $e^{-0,6t}>0$, donc $v'(t)<0$ : $v$ strictement décroissante
- Tableau complet : $v(0)=12$, puis $v$ décroît vers $0$ en $+\infty$
- $v$ **continue** et **strictement décroissante**, $1\in\,]0;12]$ : $v(t)=1$ a une **unique** solution $\alpha$
- Valeur approchée : $\alpha\approx4{,}7$ (à la calculatrice)
> Même rédaction que le théorème des valeurs intermédiaires, avec la limite comme borne.

### B.3 · Interprétation (0,5 pt)
- $v$ est décroissante, donc $v(t)\leqslant1\iff t\geqslant\alpha$ : le système s'enclenche au bout d'environ 4,7 secondes
> Termine toujours par une phrase qui répond à la question posée, avec l'unité.
