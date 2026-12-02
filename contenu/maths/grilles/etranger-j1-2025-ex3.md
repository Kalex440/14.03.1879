titre: Centres étrangers 2025 (jour 1) · Exercice 3 : étude de fonction, valeurs intermédiaires, suite
consigne: Exercice 3 (6 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
contexte: On étudie la fonction $f(x)=4\ln(x+1)-\frac{x^2}{25}$ sur $]-1;+\infty[$ (dérivable), puis la suite $u_0=2$, $u_{n+1}=f(u_n)$.
---
### Partie A.1 et A.2 · Limite et dérivée (1,5 pts)
Q : 1. Trouver la limite de $f$ en $-1$.
Q : 2. Montrer que $f'(x)=\frac{100-2x-2x^2}{25(x+1)}$.
Repère : une **limite en une borne ouverte** ($-1$), puis « montrer que $f'(x)=\dots$ ».
1. Limite : étudie **chaque terme séparément**. $x+1\to0^+$, donc $\ln(x+1)\to-\infty$ ; $\frac{x^2}{25}\to\frac1{25}$.
2. Pas de forme indéterminée : conclus **par somme**.
3. Dérivée : $(\ln u)'=\frac{u'}{u}$ et $(x^2)'=2x$.
4. La forme demandée est une seule fraction : **réduis au même dénominateur** $25(x+1)$ et développe le numérateur.
- En $-1$ : $x+1\to0^+$ donc $\ln(x+1)\to-\infty$, et $\frac{x^2}{25}\to\frac1{25}$, donc $f(x)\to-\infty$
- $f'(x)=\frac{4}{x+1}-\frac{2x}{25}$
- Mise au même dénominateur : $f'(x)=\frac{100-2x(x+1)}{25(x+1)}=\frac{100-2x-2x^2}{25(x+1)}$
> Revois la dérivée de $\ln(u)$ : $\frac{u'}{u}$.

### Partie A.3 · Variations (1,5 pts)
Q : 3. Étudier les variations de $f$ sur $]-1;+\infty[$, puis en déduire que $f$ est strictement croissante sur $[2;6{,}5]$.
Repère : « étudier les **variations** » d'une fonction dont la dérivée est une fraction.
1. Repère le **dénominateur toujours positif** sur l'intervalle : le signe de $f'$ est celui du numérateur.
2. Le numérateur est un trinôme : calcule $\Delta$ et les racines, puis **garde seulement celles de l'intervalle** $]-1;+\infty[$.
3. Trinôme : signe de $a$ à l'extérieur des racines. Fais le tableau de signes de $f'$ puis le tableau de variations de $f$.
4. Pour conclure sur $[2;6{,}5]$ : vérifie que cet intervalle est **inclus** dans une zone où $f$ est croissante ($6{,}5<x_0$).
- $25(x+1)>0$ sur $]-1;+\infty[$, donc $f'(x)$ a le signe de $-2x^2-2x+100$
- Racines : $\Delta=804$, $x=\frac{-1-\sqrt{201}}{2}$ (hors intervalle) et $x_0=\frac{-1+\sqrt{201}}{2}\approx6{,}59$
- $f$ croissante sur $]-1;x_0]$, décroissante sur $[x_0;+\infty[$
- Comme $6{,}5<x_0$, $f$ est strictement croissante sur $[2;6{,}5]$
> Le signe d'un trinôme : « signe de $a$ à l'extérieur des racines ».

### Partie A.4 et A.5 · Solution unique et algorithme (1,5 pts)
Q : 4. On pose $h(x)=f(x)-x$ sur $[2;6{,}5]$. D'après le tableau donné, $h$ croît de $h(2)$ jusqu'à un maximum $M\approx2{,}265$ atteint en $m\approx2{,}364$, puis décroît jusqu'à $h(6{,}5)$. Montrer que $h(x)=0$ a une unique solution $\alpha$ dans $[2;6{,}5]$.
Q : 5. Un script Python part de $x=6$ et ajoute un pas $p=10^{-n}$ tant que $f(x)-x>0$, puis renvoie $(x-p\,;x)$. a. Donner (arrondies au centième) les valeurs renvoyées par bornes(2). b. Les interpréter.
Repère : « montrer que l'équation $h(x)=0$ admet une **unique solution** », puis un **algorithme** à interpréter.
1. Découpe l'intervalle selon les **variations** de $h$.
2. Sur la partie où $h$ reste positive (minimum $>0$), il n'y a **aucune** solution.
3. Sur la partie strictement monotone, applique le **théorème des valeurs intermédiaires** avec ses 3 conditions : continue, strictement monotone, $0$ compris entre les valeurs aux bornes.
4. Algorithme : fais-le tourner (à la main ou à la calculatrice) et dis ce que représentent les valeurs renvoyées : un **encadrement** de $\alpha$ d'amplitude $10^{-2}$.
- Sur $[2;m]$, $h(x)\geqslant h(2)=4\ln3-\frac{4}{25}-2\approx2{,}23>0$ : pas de solution
- Sur $[m;6{,}5]$ : $h$ **continue** et **strictement décroissante**, $M>0$ et $h(6{,}5)\approx-0{,}13<0$
- Donc (théorème des valeurs intermédiaires) $h(x)=0$ a une **unique** solution $\alpha$ sur $[2;6{,}5]$
- bornes(2) renvoie environ $(6{,}36 ; 6{,}37)$ : c'est un encadrement de $\alpha$ à $10^{-2}$ près
> Au bac, cite toujours les trois conditions : continue, strictement monotone, 0 compris entre les valeurs aux bornes.

### Partie B · Suite et limite (1,5 pts)
Q : 1. Montrer par récurrence que pour tout $n$ : $2\leqslant u_n\leqslant u_{n+1}<6{,}5$.
Q : 2. En déduire que $(u_n)$ converge vers une limite $\ell$.
Q : 3. Justifier que $\ell=\alpha$.
Repère : une suite $u_{n+1}=f(u_n)$, un encadrement « pour tout $n$ » à prouver, puis la limite.
1. « Pour tout entier $n$ » : **raisonnement par récurrence**. Initialisation : calcule $u_0$ et $u_1$.
2. Hérédité : pars de l'hypothèse $2\leqslant u_n\leqslant u_{n+1}<6{,}5$ et **applique $f$**, croissante sur $[2;6{,}5]$ : l'ordre est conservé.
3. Croissante et majorée, donc **convergente** (théorème de convergence monotone).
4. Limite : $f$ continue, donc $\ell=f(\ell)$ (point fixe). Reconnais l'équation de la partie A.4 et utilise l'**unicité** de $\alpha$.
- Initialisation : $u_0=2$ et $u_1=f(2)=4\ln3-0{,}16\approx4{,}23$, donc $2\leqslant u_0\leqslant u_1<6{,}5$
- Hérédité : $f$ croissante sur $[2;6{,}5]$ appliquée à $2\leqslant u_n\leqslant u_{n+1}<6{,}5$ donne $f(2)\leqslant u_{n+1}\leqslant u_{n+2}<f(6{,}5)\approx6{,}37<6{,}5$
- $(u_n)$ est croissante et majorée par $6{,}5$, donc elle converge (théorème de convergence monotone)
- $f$ est continue, donc $\ell=f(\ell)$, soit $h(\ell)=0$ avec $\ell\in[2;6{,}5]$ ; par unicité, $\ell=\alpha$
> Revois le raisonnement par récurrence et le théorème du point fixe.
