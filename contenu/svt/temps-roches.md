titre: Le temps et les roches
niveau: Terminale spé
résumé: Chronologie relative (superposition, recoupement, inclusion, fossiles stratigraphiques) et datation absolue (radiochronomètres, Rb/Sr).
---
## Cours

### Introduction : lire les archives de la Terre

Rares sont les phénomènes géologiques observables à l'échelle d'une vie humaine : les processus qui affectent les roches se comptent en **millions d'années (Ma)**. Pour reconstituer le passé, on utilise deux approches complémentaires :

- la **chronologie relative** : **classer** les événements les uns par rapport aux autres (avant / après) ;
- la **datation absolue** : donner un **âge chiffré** aux roches.

> **Problème :** par quels moyens peut-on reconstituer l'enchaînement des phénomènes géologiques ?

### 1. La chronologie relative : les principes

La chronologie relative identifie des événements et les **classe dans l'ordre** où ils se sont produits. On utilise plusieurs principes :

- **Principe de superposition :** une couche est **plus ancienne** que celle qui la recouvre. Il s'applique aux roches **sédimentaires** (empilement de strates) et aux roches **volcaniques** (empilement de coulées de lave, comme au Piton de la Fournaise).
- **Principe de recoupement :** un événement (intrusion magmatique, faille, plissement) qui **déforme ou recoupe** une structure lui est **postérieur** (plus récent).
- **Principe d'inclusion :** un élément **inclus** dans une roche (un galet, une enclave) est **plus ancien** que la roche qui l'entoure.

<div data-anim="chronologie-relative"></div>

### 2. Les fossiles stratigraphiques

Un autre principe est utilisé : le **principe d'identité paléontologique**. Il repose sur des **fossiles stratigraphiques**, qui doivent :

- être présents en **grande abondance** ;
- avoir une **grande répartition géographique** ;
- avoir eu une **courte existence** à l'échelle géologique.

Si deux roches contiennent les **mêmes associations de fossiles stratigraphiques**, elles ont le **même âge**, même si elles sont très éloignées. On peut ainsi faire des **corrélations** sur de grandes distances.

### 3. L'échelle stratigraphique

L'**apparition** et la **disparition** de groupes et d'espèces fossiles ont permis de découper les temps géologiques en **ères**, **périodes** et **étages**. Exemple : la disparition des dinosaures non aviens et des ammonites marque la limite entre l'ère **secondaire** (Mésozoïque) et l'ère **tertiaire** (Cénozoïque), vers 66 Ma. L'**échelle stratigraphique** a été construite ainsi, en complément de la datation absolue qui donne l'âge des limites.

### 4. La datation absolue : le principe

> **Problème :** comment donner un âge chiffré aux événements géologiques ?

La datation absolue utilise des **isotopes radioactifs** contenus dans les roches ou les restes à dater.

- Un **isotope père** radioactif est instable : il se **désintègre**, de façon continue et irréversible, en un **isotope fils** (dit radiogénique). Le rythme est fixé par une **constante de désintégration λ**, mesurée en laboratoire et indépendante des conditions (température, pression).
- Chaque isotope a une **période** T (ou **demi-vie**) : le temps pour que la quantité d'isotope père soit **divisée par deux**. Après 1 T il en reste 50 %, après 2 T 25 %, après 3 T 12,5 %…

Cette régularité fait des isotopes radioactifs de véritables **chronomètres**. On a $T = \frac{\ln 2}{\lambda}$.

<div data-anim="radioactivite"></div>

### 5. La fermeture du système

L'âge mesuré est celui de la **fermeture du système** : le moment où l'objet daté **n'échange plus** d'isotope père ni d'isotope fils avec l'extérieur. C'est par exemple :

- la **cristallisation complète** d'un magma ;
- la **mort** d'un organisme (pour le carbone 14).

### 6. Choisir son chronomètre

Il existe plusieurs **géochronomètres**, qui se distinguent par la **période** de l'isotope père. On choisit celui qui est adapté à l'**âge supposé** de l'objet, estimé grâce à la chronologie relative.

| Chronomètre | Période | Usage |
|---|---|---|
| ¹⁴C → ¹⁴N | 5 730 ans | Restes organiques de moins de ~50 000 ans |
| ⁴⁰K → ⁴⁰Ar | 1,3 Ga | Presque tous les âges ; roches volcaniques |
| ²³⁵U → ²⁰⁷Pb | 704 Ma | Roches magmatiques, réouverture du système (métamorphisme) |
| ⁸⁷Rb → ⁸⁷Sr | 48,8 Ga | Roches magmatiques anciennes (granites) : méthode de l'isochrone |

**Méthode K/Ar.** Le potassium est abondant dans des minéraux courants (feldspaths, micas). L'**argon est un gaz** : lors d'une éruption, la lave le perd. À la fermeture du système, il y a donc **0 argon**. Tout l'argon mesuré vient de la désintégration du potassium, ce qui simplifie le calcul.

**Méthode U/Pb.** Très utilisée pour dater la mise en place des roches magmatiques, mais aussi la **réouverture du système** quand une roche est chauffée lors du **métamorphisme**.

**Méthode Rb/Sr (isochrone).** Au départ, tous les minéraux d'une roche ont le même rapport ⁸⁷Sr/⁸⁶Sr, mais des quantités de rubidium différentes. Avec le temps, plus un minéral a de ⁸⁷Rb, plus il gagne de ⁸⁷Sr. Sur un graphique ⁸⁷Sr/⁸⁶Sr en fonction de ⁸⁷Rb/⁸⁶Sr, les points s'alignent sur une **droite isochrone** de coefficient directeur $a$ :

$$a = e^{\lambda t} - 1 \quad \Longrightarrow \quad t = \frac{\ln(a + 1)}{\lambda}$$

avec $\lambda = 1{,}42 \times 10^{-11}\ \text{an}^{-1}$. Plus la droite est **pentue**, plus la roche est **ancienne**.

<div data-anim="isochrone"></div>

Les datations sont faites sur des roches **magmatiques** et **métamorphiques**, en analysant la roche totale ou ses minéraux séparés.

### À retenir en 6 lignes

- Chronologie relative : superposition, recoupement, inclusion, identité paléontologique.
- Fossiles stratigraphiques : abondants, répandus, courte durée de vie.
- Échelle stratigraphique : ères, périodes, étages, limites marquées par des crises biologiques.
- Datation absolue : isotope père → isotope fils, période T, constante λ.
- Âge = fermeture du système (cristallisation, mort).
- Choix du chronomètre selon l'âge supposé ; Rb/Sr : $t = \ln(a+1)/\lambda$.

### Sujets de bac : à toi de jouer

**Exercice type ECE.** On dispose des rapports isotopiques de 5 minéraux d'un granite. Expliquez la démarche pour obtenir son âge et calculez-le pour une isochrone de coefficient directeur a = 0,0050.

<details><summary>💡 Éléments de réponse</summary>

Placer les points (⁸⁷Rb/⁸⁶Sr en abscisse, ⁸⁷Sr/⁸⁶Sr en ordonnée), vérifier leur alignement (système fermé au même moment), tracer la droite de régression, lire a. Puis t = ln(1,0050) / 1,42×10⁻¹¹ ≈ 0,004988 / 1,42×10⁻¹¹ ≈ **351 Ma**.
</details>

## Exercices

### Exercice 1 — Ordonner une coupe

Durée : 10 min

Une coupe montre de bas en haut : un calcaire A, un grès B, une argile C. Un filon de basalte F traverse A et B mais s'arrête sous C. Une faille G décale A, B, C et F.

Classe les événements du plus ancien au plus récent et nomme les principes utilisés.

Indice : Ce qui recoupe est plus récent que ce qui est recoupé.

Correction :

**A → B → F → C → G**. Superposition : A < B < C. Recoupement : F recoupe A et B mais pas C, donc F est entre B et C. G recoupe tout : c'est le plus récent.

### Exercice 2 — Un bon fossile stratigraphique ?

Durée : 5 min

Pour chaque fossile, dis s'il ferait un bon fossile stratigraphique.

1. Une ammonite qui a vécu 1 Ma, présente sur tous les océans, très abondante.
2. Un requin qui existe depuis 400 Ma.
3. Une plante qui n'a existé que sur une petite île.

Indice : Il faut les trois critères en même temps.

Correction :

1. **Oui** : courte existence, large répartition, abondance.
2. **Non** : existence trop longue, il ne permet pas de dater précisément.
3. **Non** : répartition trop limitée, pas de corrélation possible à grande distance.

### Exercice 3 — Calculs de demi-vie

Durée : 10 min

1. Un morceau de charbon de bois contient 25 % du ¹⁴C qu'il avait à la mort de l'arbre. Quel est son âge ?
2. Une lave contient 12,5 % du ⁴⁰K initial. Quel âge a-t-elle ?

Indice : 25 % = (1/2)², 12,5 % = (1/2)³.

Correction :

1. 2 périodes : 2 × 5 730 = **11 460 ans**.
2. 3 périodes : 3 × 1,3 Ga = **3,9 Ga**.

### Exercice 4 — Calculer avec l'isochrone ⭐

Durée : 15 min

L'isochrone Rb/Sr d'un granite a pour coefficient directeur a = 0,0045 et pour ordonnée à l'origine 0,706.

1. Que représente l'ordonnée à l'origine ?
2. Calcule l'âge du granite ($\lambda = 1{,}42 \times 10^{-11}\ \text{an}^{-1}$).
3. Un autre granite donne a = 0,0090. Est-il plus vieux ou plus jeune ?

Indice : $\ln(1{,}0045) \approx 0{,}00449$.

Correction :

1. Le **rapport ⁸⁷Sr/⁸⁶Sr initial**, le même pour tous les minéraux au moment de la cristallisation.
2. $t = \frac{\ln(1{,}0045)}{1{,}42 \times 10^{-11}} \approx \frac{0{,}00449}{1{,}42 \times 10^{-11}} \approx 3{,}16 \times 10^{8}$ ans, soit **environ 316 Ma**.
3. Pente plus forte → **plus vieux** (environ 630 Ma).

## QCM

? Le principe de superposition dit que :
+ une couche est plus ancienne que celle qui la recouvre
- une couche est plus récente que celle qui la recouvre
- toutes les couches ont le même âge
> Valable pour les strates sédimentaires et les coulées de lave.

? Une faille qui recoupe des couches est :
+ plus récente que ces couches
- plus ancienne que ces couches
- du même âge
> Principe de recoupement.

? Un galet de granite dans un conglomérat montre que :
+ le granite est plus ancien que le conglomérat
- le conglomérat est plus ancien que le granite
- les deux ont le même âge
> Principe d'inclusion.

? Un bon fossile stratigraphique a :
+ une courte existence et une large répartition
- une très longue existence
- une répartition très locale
> Et il doit être abondant.

? La période (demi-vie) d'un isotope est :
+ le temps pour que la quantité d'isotope père soit divisée par 2
- le temps pour que tout l'isotope disparaisse
- l'âge de la Terre
> Après 2 périodes il reste 25 %.

? L'âge obtenu en datation absolue est celui :
+ de la fermeture du système
- de la découverte de la roche
- de l'érosion de la roche
> Cristallisation d'un magma, mort d'un organisme…

? Pour dater un os de 20 000 ans, on utilise :
+ le ¹⁴C
- le Rb/Sr
- l'U/Pb
> Les autres ont des périodes trop longues.

? Dans la méthode K/Ar, la quantité initiale d'argon est :
+ nulle, car l'argon s'échappe de la lave
- égale à celle du potassium
- impossible à connaître
> Ce qui simplifie le calcul.

? Dans la méthode Rb/Sr, l'âge se calcule avec :
+ t = ln(a + 1) / λ
- t = a × λ
- t = λ / a
> a est le coefficient directeur de l'isochrone.

? Plus la pente de l'isochrone est forte :
+ plus la roche est ancienne
- plus la roche est jeune
- moins la roche contient de rubidium
> Le ⁸⁷Sr s'accumule avec le temps.

? On choisit le chronomètre selon :
+ l'âge supposé de l'objet, estimé par chronologie relative
- la couleur de la roche
- le hasard
> La période doit être adaptée à l'âge.

? La méthode U/Pb permet aussi de dater :
+ la réouverture du système lors du métamorphisme
- uniquement les os
- les fossiles de moins de 1 000 ans
> Une forte chaleur peut « remettre à zéro » le chronomètre.

? Les processus géologiques se mesurent souvent en :
+ millions d'années (Ma)
- jours
- siècles seulement
> Rares sont les phénomènes visibles à l'échelle d'une vie.

? La chronologie relative permet :
+ de classer des événements dans l'ordre
- de donner un âge en années
- de mesurer la radioactivité
> Avant / après.

? La datation absolue permet :
+ de donner un âge chiffré
- seulement de classer les événements
- de trouver des fossiles
> Grâce aux isotopes radioactifs.

? Le principe de superposition s'applique aux roches :
+ sédimentaires et aux coulées volcaniques
- uniquement aux granites
- uniquement aux fossiles
> Empilement de strates ou de coulées.

? Un filon qui traverse trois couches est :
+ plus récent que les trois couches
- plus ancien que les trois couches
- du même âge que la couche du milieu
> Recoupement.

? Un plissement qui déforme des couches est :
+ postérieur à ces couches
- antérieur à ces couches
- contemporain de la plus jeune
> Il faut que les couches existent avant d'être plissées.

? Une enclave de basalte dans un granite montre que :
+ le basalte est plus ancien que le granite
- le granite est plus ancien que le basalte
- ils ont le même âge
> Inclusion.

? Deux roches éloignées avec les mêmes fossiles stratigraphiques :
+ ont le même âge
- ont des âges très différents
- sont forcément identiques
> Principe d'identité paléontologique.

? Les corrélations à grande distance utilisent :
+ les fossiles stratigraphiques
- les isotopes du carbone uniquement
- la couleur des roches
> Ils permettent de relier des terrains éloignés.

? Les limites de l'échelle stratigraphique sont surtout marquées par :
+ l'apparition et la disparition de groupes fossiles
- des éruptions précises datées au jour près
- la couleur des strates
> Les grandes crises biologiques.

? L'échelle des temps géologiques se découpe en :
+ ères, périodes et étages
- siècles et années
- heures et minutes
> Du plus long au plus court.

? Un isotope radioactif :
+ se désintègre de façon continue et irréversible
- est stable
- se reforme avec le temps
> Isotope père → isotope fils.

? La constante de désintégration λ :
+ ne dépend pas de la température ni de la pression
- change avec le climat
- est la même pour tous les isotopes
> C'est ce qui fait un bon chronomètre.

? Après 3 périodes, il reste :
+ 12,5 % de l'isotope père
- 25 %
- 0 %
> (1/2)³ = 1/8.

? La relation entre période et constante est :
+ T = ln 2 / λ
- T = λ × 2
- T = 1 / λ²
> Plus λ est grand, plus T est court.

? Pour un organisme, la fermeture du système correspond :
+ à sa mort
- à sa naissance
- à sa fossilisation complète
> Il n'échange plus de carbone avec l'environnement.

? Pour une roche magmatique, la fermeture du système correspond :
+ à la cristallisation totale du magma
- à la fusion de la roche
- à son érosion
> Les minéraux n'échangent plus d'éléments.

? La période du ¹⁴C est d'environ :
+ 5 730 ans
- 1,3 milliard d'années
- 48,8 milliards d'années
> Adaptée aux objets récents.

? Le potassium de la méthode K/Ar est abondant dans :
+ les feldspaths et les micas
- les coquilles
- l'eau de mer uniquement
> Minéraux communs des roches magmatiques.

? Dans la méthode Rb/Sr, l'ordonnée à l'origine de l'isochrone est :
+ le rapport ⁸⁷Sr/⁸⁶Sr initial
- l'âge de la roche
- la quantité de rubidium
> La même pour tous les minéraux au départ.

? Dans la méthode Rb/Sr, les points des minéraux sont alignés si :
+ le système est resté fermé depuis la cristallisation
- la roche est très jeune
- il n'y a pas de rubidium
> Sinon la datation n'est pas fiable.

? Les datations absolues sont réalisées surtout sur des roches :
+ magmatiques et métamorphiques
- sédimentaires uniquement
- sur l'eau
> On analyse la roche totale ou ses minéraux.

? L'âge d'une roche estimé par chronologie relative sert à :
+ choisir le bon chronomètre
- remplacer la datation absolue
- calculer λ
> La période doit être adaptée à l'âge.

## Textes à trous

### Les principes de chronologie relative

D'après le principe de [[superposition]], une couche est plus ancienne que celle qui la recouvre. D'après le principe de [[recoupement]], une faille est plus récente que ce qu'elle recoupe. D'après le principe d'[[inclusion]], un galet est plus ancien que la roche qui le contient.

### Les fossiles stratigraphiques

Un fossile stratigraphique doit être [[abondant]], avoir une grande répartition [[géographique]] et une [[courte]] existence. Deux roches qui ont les mêmes fossiles ont le même [[âge]].

### La datation absolue

Un isotope [[père]] se désintègre en isotope [[fils]]. La [[période]] est le temps pour que sa quantité soit divisée par deux. L'âge obtenu est celui de la [[fermeture]] du système.

## Flashcards

Chronologie relative :: Classer les événements géologiques les uns par rapport aux autres.
Datation absolue :: Donner un âge chiffré grâce aux isotopes radioactifs.
Principe de superposition :: Une couche est plus ancienne que celle qui la recouvre.
Principe de recoupement :: Ce qui recoupe ou déforme est plus récent que ce qui est recoupé.
Principe d'inclusion :: Ce qui est inclus est plus ancien que ce qui l'entoure.
Fossile stratigraphique :: Fossile abondant, très répandu, à courte existence : sert à dater et corréler.
Échelle stratigraphique :: Découpage des temps géologiques en ères, périodes, étages.
Période (demi-vie) :: Temps pour que la quantité d'isotope père soit divisée par 2.
Fermeture du système :: Moment où l'objet n'échange plus d'isotopes avec l'extérieur ; départ du chronomètre.
¹⁴C :: Période 5 730 ans ; restes organiques de moins de ~50 000 ans.
K/Ar :: Période 1,3 Ga ; argon initial nul car gaz perdu par la lave.
Rb/Sr :: Isochrone : t = ln(a + 1) / λ, λ = 1,42×10⁻¹¹ an⁻¹.

## TP

### Activité 4 — Dater un granite par la méthode Rb/Sr (type ECE)
Type : ECE
Durée : 1 h
Problème : Quel est l'âge de ce granite ?
Objectif : Construire la droite isochrone à partir des mesures de plusieurs minéraux, en déduire l'âge de la roche.

#### Matériel
- Ordinateur avec un tableur (ou un logiciel de géochimie fourni)
- Tableau des rapports isotopiques ⁸⁷Rb/⁸⁶Sr et ⁸⁷Sr/⁸⁶Sr des minéraux (biotite, feldspaths, roche totale…)
- Fiche technique : tracer un nuage de points et une courbe de tendance
- Calculatrice (fonction ln)
- Valeur de la constante : λ = 1,42 × 10⁻¹¹ an⁻¹

#### Étapes
1. Saisir les deux colonnes de données dans le tableur (une ligne par minéral).
2. Tracer le **nuage de points** : ⁸⁷Rb/⁸⁶Sr en abscisse, ⁸⁷Sr/⁸⁶Sr en ordonnée.
3. Vérifier que les points sont **alignés**.
4. Ajouter une **courbe de tendance linéaire** et afficher son équation y = a·x + b.
5. Donner un titre au graphique et nommer les axes.
6. **Appeler le professeur** pour vérifier le graphique.
7. Relever le coefficient directeur a et l'ordonnée à l'origine b.
8. Calculer l'âge : t = ln(a + 1) / λ, et le convertir en Ma.
9. Rédiger la réponse au problème en expliquant la démarche.

#### Pièges à éviter
- Inverser les axes : l'abscisse est ⁸⁷Rb/⁸⁶Sr.
- Arrondir a trop tôt : garder au moins 3 chiffres significatifs.
- Oublier de convertir en Ma (diviser par 10⁶).
- Taper « log » au lieu de « ln » sur la calculatrice.

#### Correction
**Exemple chiffré (données d'exemple) :** les points sont alignés ; la droite a pour équation y = 0,00566 x + 0,7072.

**Interprétation :** l'alignement montre que tous les minéraux ont **le même âge** et le même rapport ⁸⁷Sr/⁸⁶Sr initial (b = 0,7072) : le système s'est fermé au même moment, à la **cristallisation** du granite.

**Calcul :** t = ln(1 + 0,00566) / 1,42 × 10⁻¹¹ = 0,005644 / 1,42 × 10⁻¹¹ ≈ 3,97 × 10⁸ ans, soit **environ 397 Ma**.

**Conclusion :** le granite a cristallisé il y a environ 400 Ma. On choisit Rb/Sr car sa période (48,8 Ga) est adaptée à des roches magmatiques anciennes.

#### Sujets similaires
##### Sujet A — Deux granites à comparer
Le granite X donne a = 0,0040, le granite Y a = 0,0070. Lequel est le plus ancien ? Calcule les deux âges.
Pistes : Y est plus ancien (pente plus forte). X ≈ 281 Ma ; Y ≈ 491 Ma.

##### Sujet B — Des points mal alignés
Les points d'une roche ne sont pas alignés. Que peut-on conclure ?
Pistes : Le système **n'est pas resté fermé** (échanges de Rb ou de Sr, par exemple pendant un métamorphisme ou une altération) : la datation Rb/Sr n'est pas fiable pour cet échantillon.

##### Sujet C — Dater une coulée récente
Une coulée de lave du Piton de la Fournaise doit être datée. Quel chronomètre choisir et pourquoi ?
Pistes : **K/Ar** : roche volcanique, argon perdu à l'éruption (argon initial nul) ; méthode adaptée à des âges récents comme anciens. Le ¹⁴C est possible seulement si on trouve du bois carbonisé sous la coulée.

### Activité 1 — Sortie volcan : lire un affleurement
Type : Sortie de terrain
Durée : une demi-journée
Problème : Comment reconstituer l'ordre des événements à partir d'un affleurement ?
Objectif : Observer un empilement de coulées, repérer les principes de chronologie relative sur le terrain et réaliser un croquis géologique.

#### Matériel
- Carnet de terrain, crayon, gomme
- Appareil photo ou téléphone
- Un objet pour l'échelle (règle, crayon, sac)
- Carte topographique ou géologique du site
- Chaussures fermées, vêtements chauds et de pluie, eau, protection solaire
- Loupe de poche

#### Étapes
1. Avant de partir : lire les consignes de sécurité (rester sur les sentiers, ne pas approcher des bords).
2. Sur place, observer l'affleurement de loin pour voir l'ensemble.
3. Repérer les **limites entre coulées** (couches de scories, de cendres ou de sol ancien).
4. Repérer s'il y a un **dyke** (filon vertical) qui recoupe des coulées.
5. Photographier avec un objet pour l'échelle.
6. Faire un **croquis** : titre, lieu, orientation, échelle, légende.
7. Numéroter les coulées et les dykes du plus ancien au plus récent.
8. Écrire, pour chaque relation, le principe utilisé.

#### Pièges à éviter
- Photographier sans échelle : impossible d'estimer les épaisseurs.
- Confondre un dyke (recoupe les coulées) et une coulée (s'étale à plat).
- Faire un dessin artistique au lieu d'un croquis simple et légendé.

#### Correction
On observe un **empilement de coulées** séparées par des niveaux de scories : d'après la **superposition**, la coulée du bas est la plus ancienne. Un dyke qui traverse les coulées inférieures mais pas la coulée sommitale est **postérieur** aux premières et **antérieur** à la dernière (**recoupement**). Des fragments d'anciennes laves emballés dans une coulée sont plus anciens qu'elle (**inclusion**).

#### Sujets similaires
##### Sujet A — Une photo de falaise
À partir d'une photo de falaise sédimentaire avec une faille, faire le croquis et ordonner les événements.
Pistes : Strates par superposition, faille postérieure aux strates qu'elle décale, couches non décalées au-dessus postérieures à la faille.

## Animations

<div data-anim="chronologie-relative"></div>

<div data-anim="radioactivite"></div>

<div data-anim="isochrone"></div>
