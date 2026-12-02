titre: Centres étrangers 2025 (jour 1) · Exercice 3 : étude de fonction, valeurs intermédiaires, suite
consigne: Exercice 3 (6 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
---
### Partie A.1 et A.2 · Limite et dérivée (1,5 pts)
- En $-1$ : $x+1\to0^+$ donc $\ln(x+1)\to-\infty$, et $\frac{x^2}{25}\to\frac1{25}$, donc $f(x)\to-\infty$
- $f'(x)=\frac{4}{x+1}-\frac{2x}{25}$
- Mise au même dénominateur : $f'(x)=\frac{100-2x(x+1)}{25(x+1)}=\frac{100-2x-2x^2}{25(x+1)}$
> Revois la dérivée de $\ln(u)$ : $\frac{u'}{u}$.

### Partie A.3 · Variations (1,5 pts)
- $25(x+1)>0$ sur $]-1;+\infty[$, donc $f'(x)$ a le signe de $-2x^2-2x+100$
- Racines : $\Delta=804$, $x=\frac{-1-\sqrt{201}}{2}$ (hors intervalle) et $x_0=\frac{-1+\sqrt{201}}{2}\approx6{,}59$
- $f$ croissante sur $]-1;x_0]$, décroissante sur $[x_0;+\infty[$
- Comme $6{,}5<x_0$, $f$ est strictement croissante sur $[2;6{,}5]$
> Le signe d'un trinôme : « signe de $a$ à l'extérieur des racines ».

### Partie A.4 et A.5 · Solution unique et algorithme (1,5 pts)
- Sur $[2;m]$, $h(x)\geqslant h(2)=4\ln3-\frac{4}{25}-2\approx2{,}23>0$ : pas de solution
- Sur $[m;6{,}5]$ : $h$ **continue** et **strictement décroissante**, $M>0$ et $h(6{,}5)\approx-0{,}13<0$
- Donc (théorème des valeurs intermédiaires) $h(x)=0$ a une **unique** solution $\alpha$ sur $[2;6{,}5]$
- bornes(2) renvoie environ $(6{,}36 ; 6{,}37)$ : c'est un encadrement de $\alpha$ à $10^{-2}$ près
> Au bac, cite toujours les trois conditions : continue, strictement monotone, 0 compris entre les valeurs aux bornes.

### Partie B · Suite et limite (1,5 pts)
- Initialisation : $u_0=2$ et $u_1=f(2)=4\ln3-0{,}16\approx4{,}23$, donc $2\leqslant u_0\leqslant u_1<6{,}5$
- Hérédité : $f$ croissante sur $[2;6{,}5]$ appliquée à $2\leqslant u_n\leqslant u_{n+1}<6{,}5$ donne $f(2)\leqslant u_{n+1}\leqslant u_{n+2}<f(6{,}5)\approx6{,}37<6{,}5$
- $(u_n)$ est croissante et majorée par $6{,}5$, donc elle converge (théorème de convergence monotone)
- $f$ est continue, donc $\ell=f(\ell)$, soit $h(\ell)=0$ avec $\ell\in[2;6{,}5]$ ; par unicité, $\ell=\alpha$
> Revois le raisonnement par récurrence et le théorème du point fixe.
