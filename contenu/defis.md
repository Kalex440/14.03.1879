# Défis de la semaine
# Un défi par bloc « ### titre ». Lignes de réglage au début :
#   id: identifiant court (sans espace)   debut: AAAA-MM-JJ (le lundi où il apparaît)
#   matiere: maths, physique-chimie, svt ou philosophie   piments: 1 à 5
#   reponse: empreinte(s) SHA-256 de la bonne réponse (un nombre), séparées par des virgules
#   format: ce que l'élève doit taper   Indice : … (une ligne par indice)
# Puis l'énoncé, une ligne « Correction : » et la correction.
# Pour calculer l'empreinte d'une réponse : voir GUIDE.md (« Défis de la semaine »).

### La tangente qui passe par A
id: tangente-a
debut: 2026-11-30
matiere: maths
piments: 3
reponse: 615bdd17c2556f82f384392ea8557f8cc88b03501c759e23093ab0b2a9b5cd48
format: un nombre entier
Indice : Écris l'équation de la tangente à la courbe de $f(x)=x^2$ au point d'abscisse $a$, en fonction de $a$.
Indice : Exprime que le point $A(1\,;-3)$ est sur cette tangente : tu obtiens une équation du second degré en $a$.

On considère la fonction $f(x)=x^2$ et le point $A(1\,;-3)$, situé **sous** la parabole.

Depuis $A$, on peut tracer **deux** tangentes à la courbe de $f$. Elles touchent la courbe aux points d'abscisses $a_1$ et $a_2$.

**Que vaut le produit $a_1 \times a_2$ ?**

Correction :

La tangente au point d'abscisse $a$ a pour équation $y=f'(a)(x-a)+f(a)=2a(x-a)+a^2$, soit $y=2ax-a^2$.

Elle passe par $A(1\,;-3)$ si et seulement si $-3=2a\times1-a^2$, c'est-à-dire $a^2-2a-3=0$.

$\Delta=4+12=16$, donc $a_1=\dfrac{2-4}{2}=-1$ et $a_2=\dfrac{2+4}{2}=3$.

Le produit vaut $a_1\times a_2=-1\times3=\mathbf{-3}$.

> 💡 Astuce de pro : pour $a^2-2a-3=0$, le produit des racines est directement $\dfrac{c}{a}=-3$, sans calculer $\Delta$.

### Combien de molécules dans un sucre ?
id: sucre-molecules
debut: 2026-12-07
matiere: physique-chimie
piments: 2
reponse: 19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7, d407614cd54fa931f11705a69ffd9d9c44a3d777fce29a43c62880f34fd6fec6
format: le nombre a, arrondi à l'unité
Indice : Commence par calculer la masse molaire du saccharose en additionnant les masses molaires des atomes.
Indice : Puis $n=\dfrac{m}{M}$ et enfin $N=n\times N_A$.

Un morceau de sucre contient $5{,}13$ g de saccharose, de formule $\text{C}_{12}\text{H}_{22}\text{O}_{11}$.

Données : $M(\text{C})=12{,}0$ ; $M(\text{H})=1{,}0$ ; $M(\text{O})=16{,}0\ \text{g}\cdot\text{mol}^{-1}$ ; $N_A=6{,}02\times10^{23}\ \text{mol}^{-1}$.

Le nombre de molécules de saccharose s'écrit $N=a\times10^{21}$. **Que vaut $a$, arrondi à l'unité ?**

Correction :

1. Masse molaire : $M=12\times12{,}0+22\times1{,}0+11\times16{,}0=144+22+176=342\ \text{g}\cdot\text{mol}^{-1}$.
2. Quantité de matière : $n=\dfrac{m}{M}=\dfrac{5{,}13}{342}=0{,}0150\ \text{mol}$.
3. Nombre de molécules : $N=n\times N_A=0{,}0150\times6{,}02\times10^{23}\approx9{,}03\times10^{21}$.

Donc $a\approx\mathbf{9}$ : environ neuf mille milliards de milliards de molécules dans un seul sucre !

### La plus grande boîte
id: boite-max
debut: 2026-12-14
matiere: maths
piments: 3
reponse: 81a83544cf93c245178cbc1620030f1123f435af867c79d87135983c52ab39d9
format: le volume en cm³, un nombre entier
Indice : Le fond de la boîte est un carré de côté $30-2x$ et sa hauteur vaut $x$.
Indice : Étudie $V(x)=x(30-2x)^2$ sur $]0\,;15[$ : dérive, factorise $V'(x)$, puis fais un tableau de signes.

Dans un carré de carton de $30$ cm de côté, on découpe un petit carré de côté $x$ (en cm) à **chaque coin**, puis on replie les bords pour fabriquer une boîte **sans couvercle**.

**Quel est le plus grand volume possible de la boîte, en cm³ ?**

Correction :

Le fond est un carré de côté $30-2x$ et la hauteur vaut $x$, avec $0<x<15$. Donc $V(x)=x(30-2x)^2$.

On dérive avec $(uv)'=u'v+uv'$, où $u=x$ et $v=(30-2x)^2$, $v'=2\times(-2)\times(30-2x)=-4(30-2x)$ :

$V'(x)=(30-2x)^2-4x(30-2x)=(30-2x)(30-2x-4x)=(30-2x)(30-6x)$.

Sur $]0\,;15[$, $30-2x>0$, donc $V'(x)$ a le signe de $30-6x$ : positif avant $5$, négatif après. $V$ est croissante sur $]0\,;5]$ puis décroissante : **maximum en $x=5$**.

$V(5)=5\times20^2=\mathbf{2000}$ cm³ (soit 2 litres).

### Compter les bases
id: adn-bases
debut: 2026-12-21
matiere: svt
piments: 2
reponse: 48449a14a4ff7d79bb7a1b6f3d488eba397c36ef25634c111b49baf362511afc
format: un nombre entier
Indice : Dans l'ADN double brin, A est toujours associée à T, et C à G. Il y a donc autant de A que de T, et autant de C que de G.

Un fragment d'ADN **double brin** contient en tout $400$ nucléotides.

On mesure que $30\,\%$ de ces nucléotides portent la base **adénine (A)**.

**Combien de nucléotides de ce fragment portent la base guanine (G) ?**

Correction :

- Complémentarité : chaque A est en face d'un T, donc $\%T=\%A=30\,\%$.
- Il reste $100-30-30=40\,\%$ pour C et G, et chaque C est en face d'un G, donc $\%G=\%C=20\,\%$.
- Nombre de G : $20\,\%\times400=\mathbf{80}$ nucléotides.

### Deux solutions, pas une de plus
id: deux-solutions
debut: 2026-12-28
matiere: maths
piments: 5
reponse: 347effe255a4e184f77baf14637aa83fb2db1f9d66b4eb1940937f626894de15, 7d0feca7c504ef49b5d5d12a7e6bf6939abec5b6e5ebf9775d557628ce11e6f7
format: un nombre décimal, arrondi au centième
Indice : Tout est dans le chapitre « Étude de fonction » : on y étudie justement $f(x)=x\,e^{-x}$.
Indice : Dresse le tableau de variations complet de $f$, avec ses limites. Puis trace mentalement la droite horizontale $y=k$ : combien de fois coupe-t-elle la courbe ?

Soit $k$ un nombre réel et l'équation $x\,e^{-x}=k$.

L'ensemble des valeurs de $k$ pour lesquelles cette équation a **exactement deux solutions** est un intervalle ouvert $]\alpha\,;\beta[$.

**Que vaut $\beta$, arrondi au centième ?**

Correction :

Avec $f(x)=x\,e^{-x}$ : $f'(x)=(1-x)e^{-x}$. Donc $f$ est **croissante** sur $]-\infty\,;1]$, de $-\infty$ jusqu'à $f(1)=\dfrac1e$, puis **décroissante** sur $[1\,;+\infty[$, de $\dfrac1e$ vers $0$ (sans jamais l'atteindre, car $f(x)>0$ pour $x>0$).

La droite $y=k$ coupe la courbe :
- une seule fois si $k\le0$ (sur la partie croissante seulement) ;
- **deux fois** si $0<k<\dfrac1e$ (une fois de chaque côté du maximum) ;
- une fois si $k=\dfrac1e$ (au sommet) ; jamais si $k>\dfrac1e$.

Donc l'intervalle est $\left]0\,;\dfrac1e\right[$ et $\beta=\dfrac1e\approx\mathbf{0{,}37}$.

> 💡 Pour la rédaction, on applique le théorème des valeurs intermédiaires sur chacun des deux intervalles où $f$ est strictement monotone.

### Les atomes d'hydrogène d'un verre d'eau
id: eau-hydrogene
debut: 2027-01-04
matiere: physique-chimie
piments: 3
reponse: e7f6c011776e8db7cd330b54174fd76f7d0216b612387a5ffcfb81e6f0919683, ac9f70932d24fbaf0eafa132f776f008a73622c98a83db86a79087e456272687
format: le nombre a, arrondi au dixième
Indice : Attention : la question porte sur les **atomes** d'hydrogène, pas sur les molécules d'eau.

On dispose de $9{,}0$ g d'eau $\text{H}_2\text{O}$.

Données : $M(\text{H})=1{,}0$ ; $M(\text{O})=16{,}0\ \text{g}\cdot\text{mol}^{-1}$ ; $N_A=6{,}02\times10^{23}\ \text{mol}^{-1}$.

Le nombre d'**atomes d'hydrogène** contenus dans cette eau s'écrit $a\times10^{23}$. **Que vaut $a$ ?**

Correction :

1. $M(\text{H}_2\text{O})=2\times1{,}0+16{,}0=18{,}0\ \text{g}\cdot\text{mol}^{-1}$, donc $n=\dfrac{9{,}0}{18{,}0}=0{,}50$ mol de molécules.
2. Nombre de molécules : $0{,}50\times6{,}02\times10^{23}=3{,}01\times10^{23}$.
3. Chaque molécule contient **2** atomes d'hydrogène : $2\times3{,}01\times10^{23}=6{,}02\times10^{23}$.

Donc $a\approx\mathbf{6{,}0}$. Le piège : s'arrêter aux molécules et répondre $3{,}0$.
