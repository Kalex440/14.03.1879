titre: ECE · Les manipulations de physique
niveau: Terminale
résumé: Lunette astronomique, diffraction et interférences, condensateur, signaux et pointage vidéo.
---
## Cours

### 1. Lentilles et lunette astronomique

- **Relation de conjugaison** : $\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'}$, avec des distances **algébriques** (sens de la lumière positif).
- **Grandissement** : $\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$.
- Mesurer $f'$ simplement : faire l'image d'un objet **très lointain** sur un écran : l'image se forme au **foyer image**, donc la distance lentille-écran vaut $f'$.
- **Lunette afocale** : le foyer image de l'objectif $F'_1$ est **confondu** avec le foyer objet de l'oculaire $F_2$. Un objet à l'infini donne une image à l'infini (l'œil n'accommode pas).
- **Grossissement** : $G = \frac{\theta'}{\theta} = \frac{f'_1}{f'_2}$.

### 2. Diffraction

Une onde de longueur d'onde $\lambda$ traverse une fente (ou rencontre un fil) de largeur $a$ :

$$\theta = \frac{\lambda}{a}$$

Sur un écran à la distance $D$, la tache centrale a une largeur $L$ et, pour de petits angles, $\tan\theta \approx \theta = \frac{L}{2D}$. Donc :

$$L = \frac{2\lambda D}{a}$$

- Tracer $L$ en fonction de $\frac{1}{a}$ : une **droite** de coefficient directeur $2\lambda D$. On en déduit $\lambda$, ou la largeur d'un **cheveu** inconnu.
- Mesurer $L$ **entre les deux premières extinctions** (milieux des zones sombres), au réglet.

### 3. Interférences (fentes d'Young)

Deux fentes séparées de $b$ donnent des franges régulières. **Interfrange** :

$$i = \frac{\lambda D}{b}$$

Mesurer **plusieurs interfranges** d'un coup (par exemple $10\,i$), puis diviser : l'incertitude relative diminue.

### 4. Le condensateur (circuit RC)

- **Charge** sous la tension $E$ : $u_C(t) = E\,(1 - e^{-t/\tau})$.
- **Décharge** : $u_C(t) = E\,e^{-t/\tau}$.
- **Constante de temps** : $\tau = R \times C$ (en s, avec R en Ω et C en F).
- Lire $\tau$ sur la courbe : à $t = \tau$, $u_C = 0{,}63\,E$ (charge) ou $0{,}37\,E$ (décharge). Ou : la **tangente à l'origine** coupe l'asymptote à $t = \tau$.
- Le condensateur est **chargé** au bout d'environ $5\tau$.

### 5. Signaux et ondes

- **Période** : mesurer **plusieurs périodes** à l'oscilloscope ou avec l'interface, puis diviser. $f = \frac{1}{T}$.
- **Longueur d'onde** : $\lambda = \frac{v}{f}$, soit $v = \lambda \times f$. Pour les ultrasons, on déplace un récepteur et on mesure la distance correspondant à **plusieurs** longueurs d'onde (signaux de nouveau en phase).
- **Célérité** par un retard : $v = \frac{d}{\Delta t}$.

### 6. Le pointage vidéo

1. Ouvrir la vidéo dans le logiciel (Tracker, Aviméca, Python…).
2. Placer l'**étalon de longueur** (une règle filmée) et l'**origine du repère** ; orienter les axes.
3. Pointer **le même point** de l'objet sur chaque image.
4. Exporter $x(t)$ et $y(t)$ ; calculer les vitesses : $v_x \approx \frac{x_{i+1} - x_{i-1}}{t_{i+1} - t_{i-1}}$.
5. Exploiter : modéliser une trajectoire, vérifier la 2e loi de Newton, étudier les énergies ($E_c = \frac{1}{2}mv^2$, $E_{pp} = mgy$).

> 💡 Souvent, on te demande de **compléter un programme Python** : repère les listes (`x`, `y`, `t`), la boucle et la formule de la vitesse ou de l'accélération.

### 7. Les vidéos e-profs

- [Lunette astronomique afocale](https://www.youtube.com/watch?v=lkCSKM1H1gU)
- [Diffraction : schématiser le montage](https://www.youtube.com/watch?v=xnVA1SFsS_8)
- [Diffraction et modélisation d'une courbe](https://www.youtube.com/watch?v=LuJ9Rl6Ofro)
- [Diffraction par un cheveu, ECE « Phanères »](https://www.youtube.com/watch?v=iSEenSI2ufY)
- [Diffraction et interférences, ECE « Mesures de longueur d'onde »](https://www.youtube.com/watch?v=ipP2X1NqqmM)
- [Circuit RC : déterminer τ, incertitude et z-score](https://www.youtube.com/watch?v=0yOkKwtvgTY)
- [Méthode du pointage vidéo](https://www.youtube.com/watch?v=6GINaYuXX0U)

## Exercices

### Exercice 1 — Grossissement

Une lunette afocale a un objectif de $f'_1 = 50$ cm et un oculaire de $f'_2 = 5{,}0$ cm. Calcule son grossissement et la distance entre les deux lentilles.

Correction :

$G = f'_1/f'_2 = 50/5{,}0 = 10$. Lunette afocale : $F'_1 = F_2$, donc la distance $O_1O_2 = f'_1 + f'_2 = 55$ cm.

### Exercice 2 — Diamètre d'un cheveu

Avec un laser de $\lambda = 650$ nm et un écran à $D = 2{,}00$ m, un cheveu donne une tache centrale de $L = 3{,}6$ cm. Calcule son diamètre.

Correction :

$a = \frac{2\lambda D}{L} = \frac{2 \times 650 \times 10^{-9} \times 2{,}00}{3{,}6 \times 10^{-2}} = 7{,}2 \times 10^{-5}$ m $= 72\ \mu$m.

### Exercice 3 — Constante de temps

Un condensateur de $C = 100\ \mu$F se charge à travers $R = 10$ kΩ sous $E = 5{,}0$ V. Calcule τ, la tension à $t = \tau$, et la durée de charge.

Correction :

$\tau = RC = 10 \times 10^{3} \times 100 \times 10^{-6} = 1{,}0$ s. À $t = \tau$ : $u_C = 0{,}63 \times 5{,}0 = 3{,}2$ V. Charge quasi complète après $5\tau = 5{,}0$ s.

### Exercice 4 — Interfrange

On mesure 10 interfranges sur 2,6 cm avec $D = 1{,}50$ m et $b = 0{,}40$ mm. Calcule λ.

Correction :

$i = 2{,}6/10 = 0{,}26$ cm. $\lambda = \frac{i \times b}{D} = \frac{2{,}6 \times 10^{-3} \times 0{,}40 \times 10^{-3}}{1{,}50} = 6{,}9 \times 10^{-7}$ m $= 690$ nm (laser rouge).

## QCM

? Dans une lunette afocale :
+ le foyer image de l'objectif est confondu avec le foyer objet de l'oculaire
- les deux lentilles sont collées
- l'objectif a une plus petite distance focale que l'oculaire
- l'image finale est sur un écran
> C'est la définition d'un système afocal : objet et image à l'infini.

? Le grossissement d'une lunette afocale vaut :
+ $f'_1 / f'_2$
- $f'_2 / f'_1$
- $f'_1 \times f'_2$
- $f'_1 + f'_2$
> Objectif de grande focale, oculaire de petite focale : grossissement élevé.

? Comment mesurer rapidement la distance focale d'une lentille convergente ?
+ En formant l'image d'un objet très lointain sur un écran
- En mesurant son diamètre
- En la pesant
- En la plaçant contre l'œil
> L'image d'un objet à l'infini se forme au foyer image.

? Quand la largeur de la fente diminue, la tache centrale de diffraction :
+ s'élargit
- rétrécit
- ne change pas
- disparaît
> $L = 2\lambda D / a$ : L est inversement proportionnel à a.

? On trace L en fonction de 1/a. On obtient :
+ une droite passant par l'origine, de pente $2\lambda D$
- une hyperbole
- une droite horizontale
- une parabole
> C'est pour cela qu'on choisit 1/a en abscisse.

? Pour mesurer un interfrange précisément, on :
+ mesure plusieurs interfranges et on divise
- mesure une seule frange à l'œil
- rapproche l'écran au maximum
- éteint le laser
> L'incertitude relative est divisée par le nombre d'interfranges.

? La constante de temps d'un circuit RC vaut :
+ $\tau = RC$
- $\tau = R/C$
- $\tau = C/R$
- $\tau = 1/(RC)$
> En secondes, avec R en ohms et C en farads.

? Pendant la charge, à $t = \tau$, la tension aux bornes du condensateur vaut :
+ 63 % de E
- 37 % de E
- 50 % de E
- 100 % de E
> $1 - e^{-1} \approx 0{,}63$.

? Pour mesurer une période avec précision, on :
+ mesure la durée de plusieurs périodes et on divise
- mesure une seule période
- lit la fréquence au hasard
- double la tension
> Même idée que pour l'interfrange.

? Dans un pointage vidéo, l'étalon de longueur sert à :
+ convertir les pixels en mètres
- régler la vitesse de la vidéo
- choisir la couleur des points
- placer l'origine du temps
> Sans étalon, les positions sont fausses.

? La vitesse à l'instant $t_i$ se calcule souvent par :
+ $(x_{i+1} - x_{i-1}) / (t_{i+1} - t_{i-1})$
- $x_i / t_i$
- $x_{i+1} + x_{i-1}$
- $(t_{i+1} - t_{i-1}) / (x_{i+1} - x_{i-1})$
> On encadre le point par ses deux voisins.

## Flashcards

Relation de conjugaison :: $1/\overline{OA'} - 1/\overline{OA} = 1/f'$
Lunette afocale :: $F'_1$ confondu avec $F_2$ ; grossissement $G = f'_1/f'_2$
Diffraction :: $\theta = \lambda/a$ et $L = 2\lambda D/a$
Interfrange :: $i = \lambda D/b$
Constante de temps :: $\tau = RC$ ; 63 % de E à la charge, 37 % à la décharge
Condensateur chargé :: Au bout d'environ 5τ
Longueur d'onde :: $\lambda = v/f$
Pointage vidéo :: Étalon de longueur, origine, même point pointé sur chaque image
Mesurer précisément une période ou un interfrange :: En mesurer plusieurs et diviser

## TP

### TP 1 — Mesurer le diamètre d'un cheveu par diffraction (type ECE)
Type : ECE
Durée : 45 min
Problème : Comment mesurer l'épaisseur d'un cheveu sans microscope ?
Objectif : Étalonner le montage avec des fentes connues, puis mesurer le diamètre d'un cheveu.

#### Matériel
- Laser (λ indiquée), lunettes adaptées si demandé
- Fentes de largeurs connues (40, 50, 70, 100, 120 µm), support de fente
- Écran, mètre ruban, réglet
- Un cheveu tendu sur un cadre, tableur ou Python

#### Étapes
1. Placer l'écran à environ 2 m de la fente, mesurer D.
2. Pour chaque fente, mesurer la largeur L de la tache centrale.
3. **Appeler l'examinateur** pour vérifier le montage et une mesure.
4. Tracer L en fonction de 1/a, modéliser par une droite passant par l'origine.
5. Remplacer la fente par le cheveu, mesurer L.
6. En déduire le diamètre du cheveu avec la droite d'étalonnage.

#### Pièges à éviter
- Regarder le faisceau laser directement, ou sa réflexion.
- Mesurer L entre les bords flous au lieu des milieux des extinctions.
- Tracer L en fonction de a (on n'obtient pas une droite).

#### Correction
La droite L = k × (1/a) a pour pente $k = 2\lambda D$. Pour le cheveu : $a = k / L$. Un cheveu mesure en général entre 50 et 100 µm. On peut comparer la pente à $2\lambda D$ calculée avec λ du laser (z-score).

#### Sujets similaires
##### Sujet A — Retrouver λ
Les fentes sont connues mais pas la longueur d'onde du laser. Comment la trouver ?
Pistes : Même graphique : $\lambda = \text{pente} / (2D)$.

##### Sujet B — Interférences
Avec des fentes d'Young de b connu, mesurer λ.
Pistes : Mesurer plusieurs interfranges, $\lambda = i \times b / D$, puis z-score avec la valeur du constructeur.

### TP 2 — Constante de temps d'un circuit RC (type ECE)
Type : ECE
Durée : 40 min
Problème : La constante de temps mesurée correspond-elle à RC ?
Objectif : Enregistrer la charge d'un condensateur et déterminer τ par deux méthodes.

#### Matériel
- Générateur de tension continue (ou créneaux), résistance, condensateur, interrupteur
- Interface d'acquisition ou oscilloscope, fils
- Ordinateur avec logiciel d'acquisition ou Python

#### Étapes
1. Réaliser le montage série générateur-interrupteur-R-C, mesurer $u_C$ aux bornes du condensateur.
2. **Appeler l'examinateur** pour vérifier le circuit avant de le fermer.
3. Régler l'acquisition sur une durée d'au moins $5\tau$ (calculer τ = RC avant).
4. Lancer l'acquisition et fermer l'interrupteur.
5. Déterminer τ : lecture à 63 % de E, puis méthode de la tangente à l'origine.
6. Comparer à RC avec un z-score.

#### Pièges à éviter
- Brancher un condensateur polarisé à l'envers.
- Choisir une durée d'acquisition trop courte : on ne voit pas le palier E.
- Oublier les puissances de 10 (µF, kΩ).

#### Correction
Avec $R = 10$ kΩ et $C = 100$ µF : $\tau = 1{,}0$ s, palier atteint vers 5 s. La lecture graphique donne une valeur proche de 1 s ; l'écart vient de la tolérance des composants (souvent ±5 à ±20 % pour C).

#### Sujets similaires
##### Sujet A — La décharge
Comment déterminer τ pendant la décharge ?
Pistes : Lire le temps où $u_C = 0{,}37\,E$, ou tracer $\ln(u_C)$ en fonction de t : droite de pente $-1/\tau$.

##### Sujet B — Pointage vidéo d'une chute
Étudier la chute d'une balle filmée et vérifier la conservation de l'énergie mécanique.
Pistes : Étalonner, pointer, calculer v, puis $E_c$, $E_{pp}$ et $E_m = E_c + E_{pp}$ ; sans frottements, $E_m$ reste constante.
