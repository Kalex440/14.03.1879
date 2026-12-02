titre: Métropole 2025 (jour 1) · Exercice 2 : fonction avec logarithme, convexité, aire
consigne: Exercice 2 (6 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
---
### Partie A · Lectures graphiques (1,5 pts)
- $f'(1)$ est le coefficient directeur de $T_A$ qui passe par A(1 ; 2) et C(3 ; 0) : $f'(1)=\frac{0-2}{3-1}=-1$
- $f'(x)=0$ a **2 solutions** sur $]0;3]$ : deux points où la tangente est horizontale (un maximum puis un minimum)
- $f''(0,2)<0$ : près de $x=0,2$ la courbe est en dessous de ses tangentes (fonction concave)
> Revois la lecture graphique : nombre dérivé = coefficient directeur de la tangente ; $f''<0$ = concave.

### Partie B.1 et B.2 · Signe et limite (1,5 pts)
- Discriminant de $2X^2-3X+2$ : $\Delta=9-16=-7<0$, donc pas de solution réelle
- Donc $2(\ln x)^2-3\ln x+2>0$ (signe de $a=2$) et comme $x>0$, $f(x)>0$ : $\mathcal{C}_f$ ne coupe pas l'axe des abscisses
- En $+\infty$ : $\ln x\to+\infty$, donc $2(\ln x)^2-3\ln x+2\to+\infty$ (on factorise par $(\ln x)^2$) et $f(x)\to+\infty$ par produit
> Pour une limite « $\infty-\infty$ », factorise par le terme le plus fort.

### Partie B.3 · Dérivée seconde et convexité (1,5 pts)
- Dérivée de $f'$ : $(2(\ln x)^2)'=\frac{4\ln x}{x}$ et $(\ln x)'=\frac1x$, d'où $f''(x)=\frac{1}{x}(4\ln x+1)$
- Signe : $\frac1x>0$ et $4\ln x+1\geqslant0 \iff x\geqslant e^{-1/4}$ ; $f$ concave sur $]0;e^{-1/4}]$, convexe sur $[e^{-1/4};+\infty[$
- Point d'inflexion d'abscisse exacte $e^{-1/4}$ (car $f''$ s'annule en changeant de signe)
- $]1;+\infty[$ est inclus dans l'intervalle où $f$ est convexe, donc $\mathcal{C}_f$ est au-dessus de ses tangentes, en particulier de $T_B$
> Revois « Convexité et point d'inflexion » dans le cours, et la propriété « convexe ⇒ courbe au-dessus de ses tangentes ».

### Partie C · Tangente et aire (1,5 pts)
- $f(e)=e$ et $f'(e)=2+1-1=2$, donc $T_B : y=2(x-e)+e=2x-e$
- Intégration par parties avec $u=\ln x$, $v'=x$ : $\int_1^e x\ln x\,dx=\left[\frac{x^2}{2}\ln x\right]_1^e-\int_1^e\frac x2\,dx=\frac{e^2+1}{4}$
- Aire $=\int_1^e\big(f(x)-(2x-e)\big)dx$ (la courbe est au-dessus de $T_B$)
- Résultat : $\mathcal{A}=2\cdot\frac{e^2-1}{4}-3\cdot\frac{e^2+1}{4}+e(e-1)=\frac{3e^2-4e-5}{4}$ u.a. (environ 1,57)
> Pour une aire entre deux courbes : intégrale de « celle du dessus moins celle du dessous ».
