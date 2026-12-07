/* =====================================================================
   Banque des sujets ECE physique-chimie 2023 → 2026 (labo, page #labo/banque).
   Les sujets sont ceux de la banque nationale (sujets.examens-concours.gouv.fr) ;
   les PDF et les corrigés vidéo sont hébergés par e-profs (eprofs.fr). On fait
   des liens, on ne recopie aucun sujet.
   Une ligne par sujet : année | n° | titre | domaine (C, P ou CP) | manipulations | PDF | corrigé vidéo
   - PDF : nom du fichier dans le dossier d'e-profs de l'année, ou chemin « AAAA/MM/fichier ».
   - corrigé : identifiant de la vidéo YouTube (vide si aucun) ; sinon, lien vers la page e-profs de l'année.
   Pour ajouter une année : ajouter ses lignes et son dossier dans DOSSIERS / PAGES.
   ===================================================================== */
window.LaboBanque = (function () {
  "use strict";
  const DOSSIERS = { 2023: "2023/01/", 2024: "2024/03/", 2025: "2025/03/", 2026: "2026/03/" };
  const PAGES = { 2023: "https://eprofs.fr/sujets-des-ece-2023/", 2024: "https://eprofs.fr/sujets-ece-2024/", 2025: "https://eprofs.fr/sujets-ece-2025/", 2026: "https://eprofs.fr/sujets-ece-2026/" };
  const DONNEES = `
2026|01|Percarbonate de sodium|C|Dissolution ; titrage colorimétrique ; titrage pH-métrique (étude) ; Python|ece_26_pc_1.pdf|gUwoJJt1SuU
2026|02|Constante d'Avogadro|C|Pile de concentration ; tension à vide|ece_26_pc_2.pdf|7AQ4DryhGPM
2026|03|Titrage au curcuma|C|Dilution ; titrage colorimétrique ; Python|ece_26_pc_3.pdf|eszvntG0ScI
2026|04|Approvisionnement en énergie|P|Cellule photovoltaïque ; P = f(U) ; rendement ; tableur|ece_26_pc_4.pdf|F_g9PGSEItM
2026|05|Anode sacrificielle|C|Dissolution ; piles|ece_26_pc_5.pdf|3Ji8h27oMqI
2026|06|Capteur capacitif|P|Capacité d'un condensateur (Arduino)|ece_26_pc_6.pdf|
2026|07|Poissons de rivière|C|Dilution ; titrage colorimétrique|ece_26_pc_7-1.pdf|z4HwCjwHbpo
2026|08|Scorpion|C|Synthèse au bain-marie ; filtration ; lampe UV|ece_26_pc_8-1.pdf|d_uTkv3_724
2026|09|Volant de badminton|P|Énergie mécanique ; pointage vidéo ; Python|ece_26_pc_9.pdf|7Yw8Mrl5nPY
2026|10|Suivi cinétique colorimétrique|C|Suivi cinétique ; ordre 1 ; tableur|ece_26_pc_10.pdf|Tq0IrcoKIPY
2026|11|Hamilton et Doppler|P|Effet Doppler ; analyse spectrale ; Arduino|ece_26_pc_11.pdf|
2026|12|Auto-catalyse|C|Dilution ; suivi cinétique par spectrophotométrie|ece_26_pc_12.pdf|A25bhcdLH6Q
2026|13|Brossage dentaire|C|Dilution ; dissolution ; titrage conductimétrique|ece_26_pc_-13.pdf|YxDTXDUH3dI
2026|14|Un œuf frais… ou pas|CP|Dissolution ; masse volumique ; poussée d'Archimède|ece_26_pc_14.pdf|Ak7sD_OuhTc
2026|15|Grenadine|C|Mesure de pH ; extraction solide-liquide ; banc Kofler|ece_26_pc_15.pdf|mUt0SgC2b1w
2026|16|Vidéoprojecteur de salon|P|Distance focale ; tableur|ece_26_pc_16.pdf|ttlUdST1rLA
2026|17|Acide oxalique|C|Dissolution ; titrage colorimétrique ; choix de l'indicateur coloré|ece_26_pc_17.pdf|kadNBhapGzM
2026|18|Les phanères|P|Diffraction par un cheveu|ece_26_pc_18.pdf|iSEenSI2ufY
2026|19|Les fontaines de Versailles|P|Débit volumique ; relation de Bernoulli ; Python|ece_26_pc_19.pdf|8iDT8mAOpl0
2026|20|Mise au point|P|Distance focale ; relation de conjugaison ; Python|ece_26_pc_20.pdf|lkCSKM1H1gU
2026|21|Ferme verticale|P|Arduino ; image par une lentille ; diffraction par un réseau|ece_26_pc_21.pdf|6Ay4cWAYv_M
2026|22|Étalonnage d'un calorimètre|P|Capacité thermique ; incertitude ; Python|ece_26_pc_22.pdf|FXHGEmMuukY
2026|23|Une piscine bien entretenue ?|C|Dissolution, dilution ; électrolyse ; titrage colorimétrique|ece_26_pc_23.pdf|_0vf1cSpIXg
2026|24|Purification d'un conservateur|C|Chromatogramme ; recristallisation ; rendement|ece_26_pc_24.pdf|rh0qFYjlFro
2026|25|Lunette de Kepler|P|Œil réduit ; distance focale ; lunette afocale|ece_26_pc_25.pdf|7CzilzDGWh4
2026|26|Mécanochimie|C|Synthèse par broyage ; filtration Büchner ; CCM|ece_26_pc_-26.pdf|Jzix2eRYYvU
2026|27|Film alimentaire|P|Condensateur plan ; capacité|ece_26_pc_27.pdf|
2026|28|Un peu de menthe|C|Synthèse ; montage à reflux ; ampoule à décanter ; rendement|ece_26_pc_enonce_28.pdf|Zchb9GMf0tc
2026|29|Extraction(s) du diiode|C|Extraction liquide-liquide ; dosage spectrophotométrique|ece_26_pc_29.pdf|pdFBOncTkU8
2026|30|Condensateur artisanal|P|Charge d'un condensateur ; acquisition ; tableur|ece_26_pc_30.pdf|RmNbm4tzuRA
2026|31|Nettoyage des légumes|C|Dilution ; titrage colorimétrique|ece_26_pc_31.pdf|dd5ubqxXIvg
2026|32|La pile Volta|P|Caractéristique U = f(I) ; tableur|ece_26_pc_32.pdf|_bbpEgGew9A
2026|33|Coût de fabrication|C|Électrolyse ; titrage colorimétrique|ece_26_pc_33.pdf|6OjfR7UlQiU
2026|34|Record de plongeon|P|Analyse vidéo ; énergie mécanique ; Python|ece_26_pc_34.pdf|HUmGMtsLS1k
2026|35|Ascenseur à ballasts|P|Analyse vidéo ; tableur ; Python|ece_26_pc_35-1.pdf|
2026|36|Le benzile|C|Montage à reflux ; CCM|ece_26_pc_36.pdf|gyzZBlOA4wQ
2026|37|Constante de Faraday|C|Dissolution ; électrolyse ; titrage colorimétrique|ece_26_pc_37.pdf|h-ISl7Vn4xM
2026|38|Goûter d'anniversaire|P|Loi de Boyle-Mariotte ; tableur ; Python|ece_26_pc_38.pdf|6njvRjQDPqM
2026|39|Le rebond|P|Chute libre ; énergie mécanique ; pointage vidéo|ece_26_pc_39.pdf|-8AHaB-uac4
2026|40|Une pile au laboratoire|C|Dissolution ; pile cuivre-zinc|ece_26_pc_40.pdf|XAQX2OWWtE0
2026|41|Défibrillateur|P|Charge et décharge d'un condensateur|ece_26_pc_41.pdf|DDX9qVlhGnY
2026|42|Réduisons les décibels|P|Niveau d'intensité sonore ; atténuation|ece_26_pc_42-1.pdf|318dcOjYqI8
2026|43|Des nitrates dans l'eau|C|Dilution ; dosage par étalonnage spectrophotométrique|ece_26_pc_43.pdf|vEi-UPs94V4
2026|44|Vanilline|C|Mesure de pH ; dilution ; dosage spectrophotométrique ; tableur|ece_26_pc_44.pdf|EYzMjrtxRsE
2026|45|Sucre aromatisé à la vanille|C|Dissolution ; extraction liquide-liquide ; CCM|ece_26_pc_45.pdf|frGJzxY761k
2026|46|Finaliser le protocole|C|Montage à reflux ; filtration Büchner ; CCM|ece_26_pc_46.pdf|NNksqxAAjS4
2026|47|Viscosimètre|P|Masse volumique ; pointage vidéo ; Python|ece_26_pc_47.pdf|wSg773y8twc
2026|48|Lunette afocale|P|Distance focale (autocollimation) ; lunette afocale|ece_26_pc_48.pdf|PhERA2lkv-k
2026|49|Ordre de réaction|C|Dilution ; suivi cinétique par spectrophotométrie|ece_26_pc_49.pdf|QFzWnrQKzD0
2026|50|Distance focale de lentille|P|Méthodes de Silbermann et de Bessel ; distance focale|ece_26_pc_50.pdf|AdsX12Knb1U
2026|51|Réaction du magnésium|C|Suivi cinétique par volume de gaz|ece_26_pc_51.pdf|dvQbQ9zmBl8
2026|52|Photographie numérique|P|Diffraction (ouverture circulaire) ; Python|ece_26_pc_52.pdf|jSVxjQ4_oCI
2026|53|Protection de l'aluminium|C|Électrolyse ; test d'identification d'ion|ece_26_pc_53.pdf|_aGj-FtWDXc
2026|54|Témoins de charge|P|Charge d'un condensateur ; acquisition ; tableur|ece_26_pc_54.pdf|
2026|55|Anti-scorbut|C|Dissolution ; titrage colorimétrique|ece_26_pc_55.pdf|JadQzhtk_IY
2026|56|Électrozingage|C|Électrolyse (électrodéposition)|ece_26_pc_56.pdf|p0rGq53RAKo
2026|57|Écran de smartphone|P|Interférences ; tableur|ece_26_pc_57.pdf|kf5wHO7Kadw
2026|58|Arrosage d'un potager|P|Débit volumique ; loi de Poiseuille ; tableur|ece_26_pc_58.pdf|C_sU8ZONGTE
2026|59|Un brin trop épais ?|P|Diffraction par un fil ; Python|ece_26_pc_59.pdf|
2026|60|Poulailler automatisé|P|Rendement d'un panneau solaire ; puissance ; tableur|ece_26_pc_60.pdf|_o9VB2L5Hl8
2026|61|Ammoniaque|C|Dilution ; titrage conductimétrique ; tableur|ece_26_pc_61.pdf|Yh5BcNMfGxA
2026|62|Écran tactile capacitif|P|Circuit RC avec microcontrôleur|ece_26_pc_62_a.pdf|
2026|63|Éclairage piloté|P|Dipôle RC ; décharge d'un condensateur|ece_26_pc_63.pdf|ZAWl1tpkVAI
2026|64|Liquide de refroidissement|P|Capacité thermique ; calorimètre ; Python|ece_26_pc_64.pdf|1HuqnjmIsqM
2026|65|Liquide pour voiture|P|Loi de Newton ; calorimètre ; temps caractéristique ; Python|ece_26_pc_65.pdf|nFr40X2s0QM
2026|66|Radiateur à inertie sèche|P|Masse volumique ; capacité thermique massique|ece_26_pc_66.pdf|2TKoxabIhJI
2026|67|Focale d'un mobile multifonction|P|Grandissement ; distance focale|ece_26_pc_67.pdf|
2026|68|Terrain de golf|C|Titrage conductimétrique|ece_26_pc_68.pdf|oFyXQlgtxrA
2026|69|Senteur de jasmin|C|Montage à reflux ; extraction liquide-liquide ; CCM|ece_26_pc_69.pdf|rRMXzbwAGrY
2026|70|Atocas|C|Filtration ; titrage pH-métrique|ece_26_pc_70.pdf|jDzCHxziR28
2026|71|Top chrono !|P|Mesure de g ; plan incliné ; incertitude|ece_26_pc_71.pdf|cXaZekg85D0
2026|72|Transformation lente|C|Dilution ; suivi cinétique|ece_26_pc_72.pdf|7SAsDqswddc
2026|73|Force des acides|C|Mesure de pH ; tableur|ece_26_pc_73.pdf|NMWJJZU-VoI
2026|74|Pureté d'un échantillon|C|Dissolution ; titrage conductimétrique ; tableur|ece_26_pc_74.pdf|7UjCsAbKLo0
2026|75|L'heure du thé|C|Mesure de pH ; CCM|ece_26_pc_75.pdf|TKIKnqUx--0
2026|76|Décoloration de l'érythrosine|C|Suivi cinétique par spectrophotométrie ; temps de demi-réaction ; ordre 1|ece_26_pc_76.pdf|iCQISck4BQU
2026|77|Bleu de méthylène|C|Temps de demi-réaction ; absorbance ; catalyseur ; tableur|ece_26_pc_77.pdf|uLJwS59i_lA
2026|78|Mesure de longueur d'onde|P|Diffraction par une fente ; interférences ; Python|ece_26_pc_78.pdf|ipP2X1NqqmM
2026|79|Dismutation de l'ion thiosulfate|C|Dilution ; suivi cinétique par conductimétrie ; tableur|ece_26_pc_79.pdf|nAaRJH-Vnew
2026|80|Modélisation d'une vidange|P|Relation de Bernoulli ; Python|ece_26_pc_80.pdf|om5P3CvNZMM
2026|81|Optimiser un rendement|C|Montage à reflux ; titrage colorimétrique ; rendement|ece_26_pc_81.pdf|B2DyCKBHYeA
2026|82|Huile de lin|C|Extraction liquide-liquide ; conductivité ; titrage colorimétrique|ece_26_pc_82.pdf|ULbfVLKQh38
2026|83|Une sauce parfaite|P|Dynamique des fluides ; masse volumique ; viscosité|ece_26_pc_83.pdf|3oB3Vk39dc0
2026|84|Sirop à la loupe|C|Dosage par étalonnage spectrophotométrique ; tableur|ece_26_pc_84.pdf|MCKHTuwwbY8
2026|85|Atténuation d'une onde sonore|P|Ultrasons ; atténuation avec la distance|ece_26_pc_85.pdf|H22M7l0cbds
2026|86|Agrandisseur de négatif|P|Relation de conjugaison ; grandissement ; distance focale|ece_26_pc_86.pdf|XlzMGB5n5gk
2026|87|Trempes|P|Loi de Newton ; coefficient d'échange convectif|ece_26_pc_87.pdf|-OZ_gSh3XTA
2026|88|Source réelle de tension|CP|Pile Daniell ; résistance interne|ece_26_pc_88.pdf|qyweQLDC71g
2026|89|Fil de suture|P|Diffraction par un fil ou une fente ; Python|ece_26_pc_89a.pdf|RhDo4JkTZBM
2026|90|Jus de chou rouge|C|Chimie verte ; dilution ; titrage pH-métrique ; indicateur coloré|ece_26_pc_90.pdf|dBmolrc52go
2025|01|Ordre de réaction|C|Dilution ; suivi cinétique par spectrophotométrie|ece_25_pc_1.pdf|
2025|02|Bulles de champagne|P|Statique des fluides ; pression dans un liquide ; tableur|ece_25_pc_2.pdf|
2025|03|La bonne focale ?|P|Distance focale ; Python|ece_25_pc_3.pdf|
2025|04|Photographie numérique|P|Diffraction (ouverture circulaire) ; Python|ece_25_pc_4.pdf|
2025|05|Sel iodé|C|Dilution ; titrage colorimétrique|ece_25_pc_enonce_5.pdf|
2025|06|Huile de lin|C|Extraction liquide-liquide ; conductivité ; titrage colorimétrique|ece_25_pc_6.pdf|
2025|07|Trempes|P|Loi de Newton ; coefficient d'échange convectif|ece_25_pc_7.pdf|
2025|08|Purification d'un conservateur|C|Chromatogramme ; recristallisation ; rendement|ece_25_pc_8.pdf|
2025|09|Transformation lente|C|Dilution ; suivi cinétique|ece_25_pc_9.pdf|
2025|10|Alcool pour désinfecter|C|Masse volumique ; dilution|ece_25_pc_10.pdf|
2025|11|Un œuf frais… ou pas|CP|Dissolution ; masse volumique ; poussée d'Archimède|ece_25_pc_11.pdf|
2025|12|Solution antiseptique|C|Dilution ; dosage par étalonnage conductimétrique|ece_25_pc_enonce_12.pdf|
2025|13|Capacimètre|P|Capacité d'un condensateur (Arduino ou micro:bit)|ece_25_pc_13_a.pdf|
2025|14|Atténuation d'une onde sonore|P|Ultrasons ; atténuation avec la distance|ece_25_pc_enonce_14.pdf|
2025|15|Distance focale de lentille|P|Méthodes de Silbermann et de Bessel ; distance focale|ece_25_pc_15.pdf|
2025|16|Liquide de refroidissement|P|Capacité thermique ; calorimètre|ece_25_pc_enonce_16.pdf|
2025|17|Des nitrates dans l'eau|C|Dilution ; dosage par étalonnage spectrophotométrique|ece_25_pce_17.pdf|
2025|18|Titrage au curcuma|C|Dilution ; titrage colorimétrique ; Python|ece_25_pc_18.pdf|
2025|19|Éclairage piloté|P|Dipôle RC ; décharge d'un condensateur|ece_25_pc_enonce_19.pdf|
2025|20|Décoloration de l'érythrosine|C|Suivi cinétique par spectrophotométrie ; ordre 1|ece_25_pc_enonce_20.pdf|
2025|21|Constante de Faraday|C|Dissolution ; électrolyse ; titrage colorimétrique|ece_25_pc_21.pdf|
2025|22|Les fontaines de Versailles|P|Débit volumique ; relation de Bernoulli ; Python|ece_25_pc_22.pdf|
2025|23|Ferme verticale|P|Arduino ; image par une lentille ; diffraction par un réseau|ece_25_pc_enonce_23.pdf|
2025|24|Auto-catalyse|C|Dilution ; suivi cinétique par spectrophotométrie|2023/01/ece_23_pc_17.pdf|
2025|25|Masse de Jupiter|P|3ᵉ loi de Kepler ; pointage vidéo ; tableur|ece_25_pc25a.pdf|
2025|26|Tamis à microfossiles|P|Interférences (fentes d'Young) ; incertitudes|ece_25_pc_26.pdf|
2025|27|Radar de recul|P|Ultrasons ; célérité ; distance et durée|ece_25_pc_27_b.pdf|
2025|28|Chlore actif|C|Titrage par suivi de température ; Python|ece_25_pc_28.pdf|
2025|29|Top chrono !|P|Mesure de g ; plan incliné ; incertitudes|ece_25_pc_29-1.pdf|
2025|30|Poulailler automatisé|P|Rendement d'un panneau solaire ; puissance ; tableur|ece_25_pc_30.pdf|
2025|31|Réduisons les décibels|P|Niveau d'intensité sonore ; atténuation|ece_25_pc_31.pdf|
2025|32|Une sauce parfaite|P|Dynamique des fluides ; masse volumique ; viscosité|2024/03/ece_24_pc_32.pdf|
2025|33|Approvisionnement en énergie|P|Cellule photovoltaïque ; P = f(U) ; rendement|ece_25_pc_33.pdf|
2025|34|Optimiser un rendement|C|Montage à reflux ; rendement ; titrage colorimétrique|ece_25_pc_34.pdf|
2025|35|Halte aux poux|P|Diffraction ; tableur|ece_25_pc_35.pdf|
2025|36|Générateur photovoltaïque|P|Puissance ; éclairement ; P = f(U) ; tableur|ece_25_pc_36.pdf|
2025|37|Condensateur artisanal|P|Charge d'un condensateur ; acquisition ; tableur|ece_25_pc_37.pdf|
2025|38|Réaction du magnésium|C|Suivi cinétique par volume de gaz|ece_25_pc_38.pdf|
2025|39|Terrain de golf|C|Titrage pH-métrique|ece_25_pc_39.pdf|
2025|40|Effaceur|C|Titrage colorimétrique ; absorbance ; courbe d'étalonnage|ece_25_pc_40.pdf|
2025|41|Focométrie et lunette|P|Distance focale ; lunette afocale|ece_25_pc_enonce_41.pdf|
2025|42|Acide ascorbique|C|Dilution ; titrage pH-métrique|ece_25_pc_42.pdf|
2025|43|Témoins de charge|P|Charge d'un condensateur ; acquisition ; tableur|ece_25_pc_43.pdf|
2025|44|L'heure du thé|C|Mesure de pH ; CCM|ece_25_pc_44.pdf|
2025|45|Électrozingage|C|Électrolyse (électrodéposition)|ece_25_pc_45.pdf|
2025|46|Le rebond|P|Chute libre ; énergie mécanique ; tableur|ece_25_pc_46.pdf|
2025|47|Source réelle de tension|CP|Pile Daniell ; résistance interne|ece_25_pc_47.pdf|
2025|48|Perfusion|P|Pression en fonction de la hauteur|ece_25_pc_48.pdf|
2025|49|La pile Volta|P|Caractéristique U = f(I) ; tableur|ece_25_pc_49.pdf|
2025|50|Célérité du son|P|Interférences d'ultrasons ; fréquence et longueur d'onde|ece_25_pc_50.pdf|
2025|51|Sucre aromatisé à la vanille|C|Dissolution ; extraction liquide-liquide ; CCM|ece_25_pc_51.pdf|
2025|52|Suivi cinétique|C|Dilution ; suivi cinétique par mesure de pression|ece_25_pc_52.pdf|
2025|53|Vert, jaune et bleu|C|Préparation de solutions ; absorbance ; tableur ; Python|ece_25_pc_53.pdf|
2025|54|Scorpion|C|Synthèse au bain-marie ; filtration ; lampe UV|ece_25_pc_54.pdf|
2025|55|Étalonnage d'un calorimètre|P|Capacité thermique ; incertitudes ; Python|ece_25_pc_55.pdf|
2025|56|Masque apaisant « maison »|C|Titrage colorimétrique|ece_25_pc_56.pdf|
2025|57|Anti-mousse|C|Dosage par étalonnage spectrophotométrique ; dilution|ece_25_pc_57.pdf|
2025|58|Le benzile|C|Montage à reflux ; CCM|ece_25_pc_58.pdf|
2025|59|Une piscine bien entretenue ?|C|Dissolution, dilution ; électrolyse ; titrage colorimétrique|ece_25_pc_59.pdf|
2025|60|Suivi cinétique colorimétrique|C|Suivi cinétique ; ordre 1 ; tableur|ece_25_pc_60.pdf|
2025|61|Kachelofe|P|Masse volumique ; capacités thermiques|ece_25_pc_61.pdf|
2025|62|Force des acides|C|Mesure de pH ; tableur|ece_25_pc_62.pdf|
2025|63|Focale d'un mobile multifonction|P|Grandissement ; distance focale|ece_25_pc_63.pdf|
2025|64|Lunette de Kepler|P|Œil réduit ; distance focale ; lunette afocale|ece_25_pc_64.pdf|
2025|65|Spiruline|C|Dosage par étalonnage spectrophotométrique (photorésistance)|ece_25_pc_65.pdf|
2025|66|Mécanochimie|C|Synthèse par broyage ; filtration Büchner ; CCM|ece_25_pc_-66.pdf|
2025|67|Modélisation d'une vidange|P|Relation de Bernoulli ; Python|ece_25_pc_67.pdf|
2025|68|Plafonnier de voiture|P|Dipôle RC ; temps caractéristique|ece_25_pc_68.pdf|
2025|69|Écran tactile capacitif|P|Circuit RC avec microcontrôleur|ece_25_pc_69_a.pdf|
2025|70|Nettoyage des légumes|C|Dilution ; titrage colorimétrique|ece_25_pc_70.pdf|
2025|71|Senteur de jasmin|C|Montage à reflux ; extraction liquide-liquide ; CCM|ece_25_pc_71.pdf|
2025|72|Liquide pour voiture|P|Loi de Newton ; calorimètre ; temps caractéristique ; Python|ece_25_pc_72.pdf|
2025|73|Mise au point|P|Distance focale ; relation de conjugaison ; Python|ece_25_pc_73.pdf|
2025|74|Volant de badminton|P|Énergie mécanique ; pointage vidéo ; Python|ece_25_pc_74.pdf|
2025|75|Produit laitier à boire|C|Dilution ; titrage colorimétrique ; Python|ece_25_pc_75.pdf|
2025|76|Agrandisseur de négatif|P|Relation de conjugaison ; grandissement ; distance focale|ece_25_pc_76.pdf|
2025|77|L'ibis chauve|P|Interférences ; interfrange|ece_25_pc_77.pdf|
2025|78|Bleu de méthylène|C|Temps de demi-réaction ; absorbance ; catalyseur ; tableur|ece_25_pc_78.pdf|
2025|79|Constante d'Avogadro|C|Pile de concentration ; tension à vide|ece_25_pc_79.pdf|
2025|80|Amylase|C|Dilution ; suivi cinétique par spectrophotométrie|ece_25_pc_80.pdf|
2025|81|Stimulateur cardiaque|P|Tension en fonction du temps ; période|ece_25_pc_81a.pdf|
2025|82|Hamilton et Doppler|P|Effet Doppler ; analyse spectrale ; Arduino|ece_25_pc_82.pdf|
2025|83|Grenadine|C|Mesure de pH ; extraction solide-liquide ; banc Kofler|ece_25_pc_83.pdf|
2025|84|Galilée|P|Chute sur plan incliné ; capture vidéo|ece_25_pc_84.pdf|
2025|85|Loi et constante|C|Dilution ; conductivité ; tableur|ece_25_pc_85.pdf|
2025|86|Vanilline|C|Mesure de pH ; dilution ; dosage spectrophotométrique ; tableur|ece_25_pc_86.pdf|
2025|87|Un peu de menthe|C|Synthèse ; montage à reflux ; ampoule à décanter ; rendement|2024/03/ece_24_pc_20.pdf|
2025|88|Anode sacrificielle|C|Dissolution ; piles|ece_25_pc_88.pdf|
2025|89|Chlorure de magnésium|C|Dilution ; titrage conductimétrique|ece_25_pc_89.pdf|
2025|90|Lunette afocale|P|Distance focale (autocollimation) ; lunette afocale|ece_25_pc_90.pdf|
2024|01|Vert, jaune et bleu|C|Préparation de solutions ; absorbance ; tableur ; Python|ece_24_pc_01.pdf|
2024|02|Le rebond|P|Chute libre ; énergie mécanique ; tableur|ece_24_pc_02.pdf|
2024|03|Déplacement d'un robot|P|Période et longueur d'onde (ultrasons)|ece_24_pc_03.pdf|
2024|04|Effaceur|C|Titrage colorimétrique ; absorbance ; courbe d'étalonnage|ece_24_pc_04.pdf|
2024|05|Anti-mousse|C|Dosage par étalonnage spectrophotométrique ; dilution|ece_24_pc_05.pdf|
2024|06|Maen Vag|P|Poussée d'Archimède ; masse volumique|ece_24_pc_06.pdf|
2024|07|Suivi cinétique|C|Dilution ; suivi cinétique par mesure de pression|ece_24_pc_07.pdf|
2024|08|Alcool pour désinfecter|C|Masse volumique ; dilution|ece_24_pc_08.pdf|
2024|09|Ferme verticale|P|Arduino ; image par une lentille ; diffraction par un réseau|ece_24_pc_09.pdf|
2024|10|Des ultrasons dans l'eau|P|Interférences d'ultrasons dans l'eau|ece_24_pc_10.pdf|
2024|11|Casse ferrique|C|Dilution ; dosage par étalonnage spectrophotométrique|ece_24_pc_11.pdf|
2024|12|Décoloration de l'érythrosine|C|Suivi cinétique par spectrophotométrie ; ordre 1|ece_24_pc_12.pdf|
2024|13|Filtre RC|P|Circuit RC ; amplitude du courant|ece_24_pc_13a.pdf|
2024|14|Lithotripsie|P|Fréquence et longueur d'onde (oscilloscope) ; Python|ece_24_pc_14.pdf|
2024|15|Huile de lin|C|Extraction liquide-liquide ; conductivité ; titrage colorimétrique|ece_24_pc_15.pdf|
2024|16|Lanceur spatial|P|Cinématique ; Python|ece_24_pc_16.pdf|
2024|17|Éclairage piloté|P|Atténuation d'une onde sonore avec la distance|ece_24_pc_17.pdf|
2024|18|Suivi cinétique colorimétrique|C|Suivi cinétique ; ordre 1|ece_24_pc_18.pdf|
2024|19|Radar de recul|P|Ultrasons ; célérité du son (Arduino ou micro:bit)|ece_24_pc_19b.pdf|
2024|20|Un peu de menthe|C|Synthèse ; montage à reflux ; rendement|ece_24_pc_20.pdf|
2024|21|Photographie numérique|P|Diffraction (ouverture circulaire) ; Python|ece_24_pc_21.pdf|
2024|22|Mécanochimie|C|Synthèse par broyage ; filtration Büchner ; CCM|ece_24_pc_-22.pdf|
2024|23|« Ça chauffe »|P|Mesure de pH ; dilution ; calorimétrie|ece_24_pc_23.pdf|
2024|24|Nom de code : E297|C|Dilution ; titrage pH-métrique|ece_24_pc_24.pdf|
2024|25|Du cidre au calvados|C|Dilution ; distillation simple ; masse volumique ; Python|ece_24_pc_25.pdf|
2024|26|Viscosimètre|P|Masse volumique ; pointage vidéo ; Python|ece_24_pc_26.pdf|
2024|27|L'ibis chauve|P|Interférences ; interfrange|ece_24_pc_27.pdf|
2024|28|Tension et titrage|CP|Tension d'une pile ; titrage colorimétrique|ece_24_pc_28.pdf|
2024|29|Optimiser un rendement|C|Montage à reflux ; titrage colorimétrique ; rendement|ece_24_pc_29.pdf|
2024|30|Message secret|C|Suivi cinétique par spectrophotométrie|ece_24_pc_30.pdf|
2024|31|Titrage au curcuma|C|Dilution ; titrage colorimétrique ; Python|ece_24_pc_31.pdf|
2024|32|Capacimètre|P|Capacité d'un condensateur (Arduino ou micro:bit)|ece_24_pc_32a.pdf|
2024|33|Spectre d'une étoile|P|Spectre d'émission (prisme, réseau)|ece_24_pc_33.pdf|
2024|34|Perfusion|P|Pression en fonction de la hauteur|ece_24_pc_34.pdf|
2024|35|Le stimulateur cardiaque|P|Tension en fonction du temps ; période|ece_24_pc_35a.pdf|
2024|36|Atocas|C|Filtration ; titrage pH-métrique|ece_24_pc_36.pdf|
2024|37|Dismutation de l'ion thiosulfate|C|Dilution ; suivi cinétique par conductimétrie|ece_24_pc_37.pdf|
2024|38|Traitement du cuivre|C|Précipitation ; filtration ; absorbance|ece_24_pc_38.pdf|
2024|39|Film alimentaire|P|Condensateur plan ; capacité|ece_24_pc_39.pdf|
2024|40|Efficacité comparée|C|Extraction liquide-liquide ; dilution ; absorbance|ece_24_pc_40.pdf|
2024|41|Senteur de jasmin|C|Montage à reflux ; extraction liquide-liquide ; CCM|ece_24_pc_41.pdf|
2024|42|Lancer plus haut|P|Pointage vidéo ; énergies cinétique et potentielle ; Python|ece_24_pc_42.pdf|
2024|43|Un peu de limonade|C|Titrage colorimétrique ; choix de l'indicateur ; Python|ece_24_pc_43.pdf|
2024|44|Taille de spore|P|Diffraction ; modélisation|ece_24_pc_44.pdf|
2024|45|La dibenzalacétone|C|Synthèse ; filtration ; CCM|ece_24_pc_45.pdf|
2024|46|Écran tactile capacitif|P|Circuit RC avec microcontrôleur|ece_24_pc_46a.pdf|
2024|47|Vanilline|C|Mesure de pH ; dilution ; dosage par étalonnage spectrophotométrique|ece_24_pc_47.pdf|
2024|48|Focale d'un mobile multifonction|P|Grandissement ; distance focale|ece_24_pc_48.pdf|
2024|49|Régulateur de vitesse|P|Effet Doppler (vidéo et son)|ece_24_pc_49.pdf|
2024|50|Pureté de la cinnamone|C|Chromatogramme ; lavage ; CCM|ece_24_pc_50.pdf|
2024|51|Bulles de champagne|P|Statique des fluides ; pression dans un liquide ; tableur|ece_24_pc_51.pdf|
2024|52|L'heure du thé|C|Mesure de pH ; CCM|ece_24_pc_52.pdf|
2024|53|Célérité du son|P|Interférences d'ultrasons ; fréquence et longueur d'onde|ece_24_pc_53.pdf|
2024|54|Finaliser le protocole|C|Montage à reflux ; filtration Büchner ; CCM|ece_24_pc_54.pdf|
2024|55|Barre de contrôle|P|Photorésistance ; courbe d'étalonnage|ece_24_pc_55.pdf|
2024|56|Traitement d'un effluent industriel|CP|Dosage par étalonnage spectrophotométrique ; tableur|ece_24_pc_56.pdf|
2024|57|Loi et constante|C|Dilution ; conductivité ; tableur|ece_24_pc_57.pdf|
2024|58|Générateur photovoltaïque|P|Puissance ; éclairement ; P = f(U)|ece_24_pc_58.pdf|
2024|59|Fartage des skis|P|Thermistance ; courbe d'étalonnage|ece_24_pc_59.pdf|
2024|60|Cartouche de filtration|C|Dilution ; titrage colorimétrique|ece_24_pc_60.pdf|
2024|61|Tamis à microfossiles|P|Interférences (fentes d'Young) ; incertitude|ece_24_pc_61.pdf|
2024|62|Sucre aromatisé à la vanille|C|Dissolution ; extraction liquide-liquide ; CCM|ece_24_pc_enonce_62.pdf|
2024|63|Jus de chou rouge|C|Chimie verte ; dilution ; titrage pH-métrique ; indicateur coloré|ece_24_pc_63.pdf|
2024|64|Liquide de refroidissement|P|Capacité thermique ; calorimètre|ece_24_pc_64.pdf|
2024|65|Longue-vue|P|Maquette de lunette afocale|ece_24_pc_65.pdf|
2024|66|Focométrie et lunette|P|Distance focale ; lunette afocale|ece_24_pc_66.pdf|
2024|67|Chlore actif|C|Titrage par suivi de température ; Python|ece_24_pc_67.pdf|
2024|68|Purification d'un conservateur|C|Chromatogramme ; recristallisation ; rendement|ece_24_pc_68.pdf|
2024|69|Scorpion|C|Synthèse au bain-marie ; filtration ; lampe UV|ece_24_pc_69.pdf|
2024|70|Kachelofe|P|Masse volumique ; capacités thermiques|ece_24_pc_70.pdf|
2024|71|Approvisionnement en énergie|P|Cellule photovoltaïque ; P = f(U) ; rendement|ece_24_pc_71.pdf|
2024|72|Masse de la Terre|P|Équations horaires ; analyse graphique|ece_24_pc_72.pdf|
2024|73|Test de vue|P|Distance focale de deux lentilles ; incertitude|ece_24_pc_73.pdf|
2024|74|Lunette historique|P|Lunette afocale ; grossissement|ece_24_pc_74.pdf|
2024|75|Spiruline|C|Dosage par étalonnage spectrophotométrique (photorésistance)|ece_24_pc_75.pdf|
2024|76|Recouvrement d'un objet par un métal|CP|Électrolyse (électrodéposition)|ece_24_pc_76.pdf|
2024|77|L'ISS et Kepler|P|2ᵉ loi de Kepler ; Python|ece_24_pc_77.pdf|
2024|78|Crème hydratante|C|Titrage pH-métrique ; tableur|ece_24_pc_78.pdf|
2024|79|Amylase|C|Dilution ; suivi cinétique par spectrophotométrie|ece_24_pc_79.pdf|
2024|80|Antiseptique|C|Dilution ; dosage par étalonnage spectrophotométrique|ece_24_pc_80.pdf|
2023|01|Déplacement d'un robot|P|Période et longueur d'onde (ultrasons)|ece_23_pc_1.pdf|
2023|02|Fil de pêche|P|Diffraction ; droite d'étalonnage|ece_23_pc_2.pdf|
2023|03|Optimiser un rendement|C|Montage à reflux ; titrage colorimétrique|ece_23_pc_3.pdf|
2023|04|Temps de demi-réaction|C|Dilution ; suivi cinétique par spectrophotométrie|ece_23_pc_4.pdf|
2023|05|Capacimètre|P|Capacité d'un condensateur|ece_23_pc_5.pdf|
2023|06|Terrain de golf|C|Titrage pH-métrique|ece_23_pc_6.pdf|
2023|07|Galilée|P|Plan incliné ; capture vidéo|ece_23_pc_7.pdf|
2023|08|Effaceur|C|Titrage colorimétrique ; absorbance|ece_23_pc_8.pdf|
2023|09|Kachelofe|P|Masse volumique ; capacité thermique|ece_23_pc_9.pdf|
2023|10|Huile de lin|C|Extraction liquide-liquide ; conductivité ; titrage colorimétrique|ece_23_pc_10.pdf|
2023|11|Stimulateur cardiaque|P|Tension en fonction du temps ; période|ece_23_pc_11.pdf|
2023|12|Plafonnier de voiture|P|Dipôle RC ; temps caractéristique τ|ece_23_pc_12.pdf|
2023|13|Lunette historique|P|Lunette afocale|ece_23_pc_13.pdf|
2023|14|Filtre RC|P|Circuit RC ; amplitude du courant|ece_23_pc_14.pdf|
2023|15|Perfusion|P|Pression en fonction de la hauteur|ece_23_pc_15.pdf|
2023|16|Taille de spore|P|Diffraction|ece_23_pc_16.pdf|
2023|17|Auto-catalyse|C|Dilution ; suivi cinétique par spectrophotométrie|ece_23_pc_17.pdf|
2023|18|Vitesse de disparition d'un ester|C|Suivi cinétique (pH-métrie ou conductimétrie)|ece_23_pc_18.pdf|
2023|19|Réaction du magnésium|C|Suivi cinétique par volume de gaz|ece_23_pc_19.pdf|
2023|20|Atténuation d'une onde sonore|P|Atténuation avec la distance|ece_23_pc_20.pdf|
2023|21|Senteur de jasmin|C|Montage à reflux ; extraction liquide-liquide ; CCM|ece_23_pc_21.pdf|
2023|22|Force des acides|C|Mesure de pH|ece_23_pc_22.pdf|
2023|23|Scorpion|C|Synthèse au bain-marie ; filtration ; lampe UV|ece_23_pc_23.pdf|
2023|24|Les phanères|P|Diffraction par un cheveu|ece_23_pc_24.pdf|
2023|25|Vidéo détériorée|P|Analyse vidéo|ece_23_pc_25.pdf|
2023|26|Chlore actif|C|Titrage par suivi de température ; Python|ece_23_pc_26.pdf|
2023|27|Résistance chauffante|P|Rendement d'une résistance chauffante ; Python|ece_23_pc_27.pdf|
2023|28|Quotient de réaction|C|Dilution ; conductivité ; Python|ece_23_pc_28.pdf|
2023|29|Lancer plus haut|P|Analyse vidéo ; énergies cinétique et potentielle ; Python|ece_23_pc_29.pdf|
2023|30|Un peu de limonade|C|Titrage colorimétrique ; Python|ece_23_pc_30.pdf|
2023|31|Transformation lente|C|Dilution ; suivi cinétique par spectrophotométrie|ece_23_pc_31.pdf|
2023|32|Anti-mousse|C|Dosage par étalonnage spectrophotométrique|ece_23_pc_32.pdf|
2023|33|Amylase|C|Dilution ; suivi cinétique par spectrophotométrie|ece_23_pc_33.pdf|
2023|34|L'ISS et Kepler|P|2ᵉ loi de Kepler ; Python|ece_23_pc_34.pdf|
2023|35|Des ultrasons dans l'eau|P|Interférences d'ultrasons|ece_23_pc_35.pdf|
2023|36|« Ça chauffe »|C|Mesure de pH ; dilution ; calorimétrie|ece_23_pc_36.pdf|
2023|37|Condensateur artisanal|P|Charge d'un condensateur|ece_23_pc_37.pdf|
2023|38|Longue-vue|P|Maquette de lunette afocale|ece_23_pc_38.pdf|
2023|39|Nettoyage des légumes|C|Titrage colorimétrique|ece_23_pc_39.pdf|
2023|40|Lithotripsie|P|Fréquence et longueur d'onde (oscilloscope) ; Python|2023/01/ece_22_pc_40.pdf|
2023|41|Célérité du son|P|Interférences d'ultrasons ; longueur d'onde|ece_23_pc_41.pdf|
2023|42|Ammoniaque|C|Titrage conductimétrique|ece_23_pc_42.pdf|
2023|43|Bulles de champagne|P|Pression dans un liquide|ece_23_pc_43.pdf|
2023|44|Solution antiseptique|C|Dosage par étalonnage conductimétrique|ece_23_pc_44.pdf|
2023|45|Chlorure de tertiobutyle|C|Suivi cinétique par conductimétrie ; Python|ece_23_pc_45.pdf|
2023|46|Lunette de Kepler|P|Œil réduit ; lunette afocale|ece_23_pc_46.pdf|
2023|47|Fartage des skis|P|Thermistance ; courbe d'étalonnage|ece_23_pc_47.pdf|
2023|48|Masque apaisant|C|Titrage colorimétrique|ece_23_pc_48.pdf|
2023|49|Film alimentaire|P|Condensateur plan ; capacité|ece_23_pc_49.pdf|
2023|50|Cartouche de filtration|C|Dilution ; titrage colorimétrique|ece_23_pc_50.pdf|
2023|51|Atocas|C|Filtration ; titrage pH-métrique|ece_23_pc_51.pdf|
2023|52|Vert, jaune et bleu|C|Préparation de solutions ; absorbance ; Python|ece_23_pc_52.pdf|
2023|53|Loi et constante|C|Dilution ; conductivité|ece_23_pc_53.pdf|
2023|54|Défi cinétique|P|Charge et décharge d'un condensateur|ece_23_pc_54.pdf|
2023|55|Mécanochimie|C|Synthèse par broyage ; filtration Büchner ; CCM|ece_23_pc_-55.pdf|
2023|56|Viscosimètre|P|Masse volumique ; vidéo ; Python|ece_23_pc_56.pdf|
2023|57|Focométrie assistée|P|Distance focale ; schéma de lunette|ece_23_pc_57.pdf|
2023|58|L'ibis chauve|P|Interférences ; capteur|ece_23_pc_58.pdf|
2023|59|Efficacité comparée|C|Extraction liquide-liquide ; absorbance|ece_23_pc_59.pdf|
2023|60|Finaliser le protocole|C|Montage à reflux ; filtration Büchner ; CCM|ece_23_pc_60.pdf|
2023|61|Sel iodé|C|Titrage colorimétrique|ece_23_pc_61.pdf|
2023|62|Casse ferrique|C|Dosage par étalonnage spectrophotométrique|ece_23_pc__62.pdf|
2023|63|Capteur capacitif|P|Capacité d'un condensateur (Arduino)|ece_23_pc_63.pdf|
2023|64|Pureté d'un échantillon|C|Titrage conductimétrique|ece_23_pc_64.pdf|
2023|66|Lanceur spatial|P|Cinématique ; Python|ece_23_pc_66.pdf|
2023|67|Masse de la Terre|P|Équations horaires ; analyse graphique|ece_23_pc_67.pdf|
2023|68|Alcool pour désinfecter|C|Masse volumique|ece_23_pc_68.pdf|
2023|69|Crème hydratante|C|Titrage pH-métrique|ece_23_pc_69.pdf|
2023|70|Message secret|C|Suivi cinétique par spectrophotométrie|ece_23_pc_70.pdf|`;

  /* le sujet simulé du labo qui entraîne à la manip principale (du plus précis au plus général) */
  const SIMUS = [
    [/titrage pH-m/i, "titrage-ph"],
    [/titrage conducti|étalonnage conducti/i, "titrage-conducti"],
    [/suivi cinétique|demi-réaction/i, "cinetique-spectro"],
    [/condensateur|dipôle RC|circuit RC/i, "condensateur-rc"],
    [/diffraction/i, "diffraction-cheveu"],
    [/titrage colorim/i, "titrage-vinaigre"],
    [/étalonnage spectro|dosage spectro|absorbance/i, "etalonnage-sirop"],
    [/longueur d'onde|célérité|interférences d'ultrasons/i, "celerite-ultrasons"],
    [/focale|conjugaison|grandissement/i, "focale-lentille"],
    [/dilution|préparation de solutions/i, "dilution"]
  ];
  const lien = (an, f) => "https://eprofs.fr/wp-content/uploads/" + (/^\d{4}\//.test(f) ? f : DOSSIERS[an] + f);
  const SUJETS = DONNEES.trim().split("\n").map(l => {
    const [an, n, titre, dom, manips, pdf, video] = l.split("|");
    const s = SIMUS.find(([re]) => re.test(manips));
    return { an: +an, n, titre, dom, manips, pdf: pdf ? lien(an, pdf) : "", video: video ? "https://youtu.be/" + video : "", page: PAGES[an], simu: s ? s[1] : null };
  });
  return { SUJETS, PAGES, ANNEES: Object.keys(PAGES).map(Number).sort((a, b) => b - a) };
})();
