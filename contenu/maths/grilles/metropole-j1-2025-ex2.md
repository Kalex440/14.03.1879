titre: Métropole 2025 (jour 1) · Exercice 2 : fonction avec logarithme, convexité, aire
consigne: Exercice 2 (6 points). Fais-le sur papier sans regarder le corrigé, puis coche seulement ce que tu as vraiment écrit et justifié.
contexte: On étudie une fonction $f$ définie et deux fois dérivable sur $]0;+\infty[$. Sur un graphique, on voit sa courbe $\mathcal{C}_f$ sur $]0;3]$ (elle monte jusqu'à un maximum, redescend jusqu'à un minimum, puis remonte), la tangente $T_A$ au point A(1 ; 2), qui passe aussi par C(3 ; 0), et la tangente $T_B$ au point B(e ; e).
---
### Partie A · Lectures graphiques (1,5 pts)
Q : Avec le graphique : donner le nombre dérivé $f'(1)$.
Q : Combien de solutions l'équation $f'(x)=0$ a-t-elle sur $]0;3]$ ?
Q : Quel est le signe de $f''(0{,}2)$ ?
Repère : on te demande de **lire sur le graphique** un nombre dérivé, un nombre de solutions de $f'(x)=0$ ou le signe de $f''$.
1. $f'(a)$ est le **coefficient directeur de la tangente** en $a$ : prends deux points bien lisibles de la tangente et calcule $\frac{y_2-y_1}{x_2-x_1}$.
2. $f'(x)=0$ veut dire **tangente horizontale** : compte les « sommets » (maximum, minimum) de la courbe sur l'intervalle.
3. Signe de $f''$ : regarde la forme de la courbe. En **bosse** (sous ses tangentes) : $f''<0$, concave. En **creux** (au-dessus) : $f''>0$, convexe.
- $f'(1)$ est le coefficient directeur de $T_A$ qui passe par A(1 ; 2) et C(3 ; 0) : $f'(1)=\frac{0-2}{3-1}=-1$
- $f'(x)=0$ a **2 solutions** sur $]0;3]$ : deux points où la tangente est horizontale (un maximum puis un minimum)
- $f''(0,2)<0$ : près de $x=0,2$ la courbe est en dessous de ses tangentes (fonction concave)
> Revois la lecture graphique : nombre dérivé = coefficient directeur de la tangente ; $f''<0$ = concave.

### Partie B.1 et B.2 · Signe et limite (1,5 pts)
Q : On sait maintenant que $f(x)=x\left[2(\ln x)^2-3\ln x+2\right]$.
Q : 1. Résoudre $2X^2-3X+2=0$, puis en déduire que $\mathcal{C}_f$ ne coupe pas l'axe des abscisses.
Q : 2. Trouver, en justifiant, la limite de $f$ en $+\infty$ (on admet que la limite en $0$ vaut $0$).
Repère : « montrer que la courbe ne coupe pas l'axe des abscisses » avec une expression en $(\ln x)^2$ et $\ln x$.
1. Pose $X=\ln x$ : tu reconnais un **trinôme** $2X^2-3X+2$.
2. Calcule $\Delta$. Si $\Delta<0$, le trinôme ne s'annule jamais et garde **le signe de $a$** pour tout $X$.
3. Conclus sur le signe de $f(x)$ en tenant compte des autres facteurs (ici $x>0$) : $f(x)>0$, donc jamais nul.
4. Limite en $+\infty$ : « $\infty-\infty$ » est une forme indéterminée. **Factorise par le terme le plus fort**, $(\ln x)^2$, puis conclus par produit.
- Discriminant de $2X^2-3X+2$ : $\Delta=9-16=-7<0$, donc pas de solution réelle
- Donc $2(\ln x)^2-3\ln x+2>0$ (signe de $a=2$) et comme $x>0$, $f(x)>0$ : $\mathcal{C}_f$ ne coupe pas l'axe des abscisses
- En $+\infty$ : $\ln x\to+\infty$, donc $2(\ln x)^2-3\ln x+2\to+\infty$ (on factorise par $(\ln x)^2$) et $f(x)\to+\infty$ par produit
> Pour une limite « $\infty-\infty$ », factorise par le terme le plus fort.

### Partie B.3 · Dérivée seconde et convexité (1,5 pts)
Q : On admet que $f'(x)=2(\ln x)^2+\ln x-1$.
Q : a. Montrer que $f''(x)=\frac1x(4\ln x+1)$.
Q : b. Étudier la convexité de $f$ et donner la valeur exacte de l'abscisse du point d'inflexion.
Q : c. Montrer que $\mathcal{C}_f$ est au-dessus de $T_B$ sur $]1;+\infty[$.
Repère : « étudier la **convexité** », « point d'**inflexion** », « position de la courbe par rapport à une **tangente** ».
1. Dérive $f'$ pour obtenir $f''$, puis **factorise** (ici par $\frac1x$).
2. Étudie le signe de chaque facteur : $\frac1x>0$, et $4\ln x+1\geqslant0$ se résout en isolant $\ln x$ puis en appliquant l'exponentielle (croissante).
3. $f''\geqslant0$ : convexe ; $f''\leqslant0$ : concave ; **changement de signe** de $f''$ : point d'inflexion.
4. Position par rapport à une tangente : sur un intervalle où $f$ est convexe, la courbe est **au-dessus de toutes ses tangentes**. Vérifie que l'intervalle demandé est bien inclus dans la zone convexe.
- Dérivée de $f'$ : $(2(\ln x)^2)'=\frac{4\ln x}{x}$ et $(\ln x)'=\frac1x$, d'où $f''(x)=\frac{1}{x}(4\ln x+1)$
- Signe : $\frac1x>0$ et $4\ln x+1\geqslant0 \iff x\geqslant e^{-1/4}$ ; $f$ concave sur $]0;e^{-1/4}]$, convexe sur $[e^{-1/4};+\infty[$
- Point d'inflexion d'abscisse exacte $e^{-1/4}$ (car $f''$ s'annule en changeant de signe)
- $]1;+\infty[$ est inclus dans l'intervalle où $f$ est convexe, donc $\mathcal{C}_f$ est au-dessus de ses tangentes, en particulier de $T_B$
> Revois « Convexité et point d'inflexion » dans le cours, et la propriété « convexe ⇒ courbe au-dessus de ses tangentes ».

### Partie C · Tangente et aire (1,5 pts)
Q : 1. Justifier que $T_B$ a pour équation $y=2x-e$.
Q : 2. Avec une intégration par parties, montrer que $\int_1^e x\ln x\,dx=\frac{e^2+1}{4}$.
Q : 3. On admet que $\int_1^e x(\ln x)^2\,dx=\frac{e^2-1}{4}$. En déduire la valeur exacte de l'aire $\mathcal{A}$ du domaine compris entre $\mathcal{C}_f$, $T_B$ et les droites $x=1$ et $x=e$.
Repère : « équation de la tangente » puis « calculer l'**aire** entre la courbe et la droite ».
1. Tangente en $a$ : $y=f'(a)(x-a)+f(a)$. Calcule $f(e)$ et $f'(e)$ en utilisant $\ln e=1$.
2. Aire entre deux courbes sur $[a;b]$ : $\int_a^b(\text{dessus}-\text{dessous})\,dx$. Le « dessus » est justifié par la partie B.3.
3. Un produit $x\ln x$ à intégrer : **intégration par parties**, avec $u=\ln x$ (qui devient simple en dérivant) et $v'=x$.
4. Assemble par **linéarité**, donne la valeur exacte, puis une valeur approchée, en unités d'aire (u.a.).
- $f(e)=e$ et $f'(e)=2+1-1=2$, donc $T_B : y=2(x-e)+e=2x-e$
- Intégration par parties avec $u=\ln x$, $v'=x$ : $\int_1^e x\ln x\,dx=\left[\frac{x^2}{2}\ln x\right]_1^e-\int_1^e\frac x2\,dx=\frac{e^2+1}{4}$
- Aire $=\int_1^e\big(f(x)-(2x-e)\big)dx$ (la courbe est au-dessus de $T_B$)
- Résultat : $\mathcal{A}=2\cdot\frac{e^2-1}{4}-3\cdot\frac{e^2+1}{4}+e(e-1)=\frac{3e^2-4e-5}{4}$ u.a. (environ 1,57)
> Pour une aire entre deux courbes : intégrale de « celle du dessus moins celle du dessous ».
