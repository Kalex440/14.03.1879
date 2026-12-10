/* =====================================================================
   Tuteur tableau : les leçons, rangées par matière.
   Pour ajouter une leçon : copier un bloc { id, mode, ... } dans la bonne
   matière et le modifier. Les modes : "exo" (exercice), "notion", "revision".
   Dans le texte écrit au tableau (champ e) :
     {b:texte} = bleu, {r:texte} = rouge, {v:texte} = vert, ^texte^ = exposant,
     un retour à la ligne = \n.
   « À toi » (champ atoi) : { rep, tol, aide } pour une réponse en nombre,
   ou { choix: [...], bon: 0, aide } pour une réponse à choisir.
   Figures : champ f, avec le nom d'une figure de tableau.js (FIGURES).
   ===================================================================== */
window.TableauLecons = {
  maths: [
    { id: "ln-equation", mode: "exo", chapitre: "logarithme", titre: "Résoudre ln(2x − 1) = −2",
      enonce: "Trouver toutes les valeurs de x qui vérifient l'équation.",
      etapes: [
        { t: "Où l'équation a-t-elle un sens ?", e: "ln existe seulement pour un nombre {b:> 0}\n2x − 1 > 0  ⇔  {v:x > 1/2}", x: "On cherche d'abord le domaine : sans cette étape, on risque de garder une solution impossible.", p: "Piège : oublier le domaine !" },
        { t: "On regarde la courbe", f: "ln", x: "ln est strictement croissante et prend toutes les valeurs : la droite y = −2 coupe la courbe une seule fois. Il y a donc une seule solution." },
        { t: "On « enlève » le ln avec exp", e: "ln(a) = b  ⇔  a = {b:e^b^}\n2x − 1 = {b:e^−2^}", x: "exp et ln sont réciproques : appliquer exp des deux côtés fait disparaître le ln." },
        { t: "On isole x", e: "2x = 1 + e^−2^\nx = {v:(1 + e^−2^) / 2}  ≈ ?", x: "À toi de finir : calcule la valeur approchée (2 chiffres après la virgule).", atoi: { rep: 0.57, tol: 0.01, aide: "e^−2 ≈ 0,135, donc x ≈ 1,135 / 2." } },
        { t: "On vérifie", e: "x ≈ 0,57  >  1/2  ✓\n{v:une seule solution : x = (1 + e^−2^) / 2}", x: "La solution est bien dans le domaine : on la garde." }
      ],
      resume: ["Toujours chercher le domaine d'abord : ici x > 1/2.", "ln(a) = b ⇔ a = e^b.", "Vérifier que la solution trouvée est dans le domaine."],
      quiz: [
        { q: "ln(x) = 3 équivaut à…", o: ["x = e³", "x = 3e", "x = ln 3"], b: 0 },
        { q: "Le domaine de ln(x − 4) est…", o: ["x > 4", "x ≥ 4", "x > 0"], b: 0 },
        { q: "ln(x) = −1 a…", o: ["une solution : x = 1/e", "aucune solution car −1 < 0", "deux solutions"], b: 0 }
      ] },
    { id: "recurrence", mode: "notion", chapitre: "suites", titre: "Le raisonnement par récurrence",
      enonce: "Démontrer que pour tout entier n ≥ 1 : 1 + 3 + 5 + … + (2n − 1) = n².",
      etapes: [
        { t: "L'idée : des dominos", e: "Si le {b:1er domino} tombe\net si chaque domino {b:fait tomber le suivant}\nalors {v:tous les dominos tombent}", x: "La récurrence démontre une propriété pour tous les entiers en deux temps : un départ, puis une transmission." },
        { t: "Initialisation (n = 1)", e: "À gauche : 1        À droite : 1² = 1\n{v:P(1) est vraie}", x: "On vérifie le premier domino. Sans cette étape, la démonstration ne vaut rien.", p: "Piège : sauter l'initialisation" },
        { t: "Hérédité : on suppose P(n) vraie", e: "Hypothèse : 1 + 3 + … + (2n − 1) = {b:n²}\nOn ajoute le terme suivant : {r:2(n + 1) − 1 = 2n + 1}", x: "On suppose la propriété vraie pour un entier n quelconque, et on montre qu'elle passe à n + 1." },
        { t: "Le calcul", e: "1 + 3 + … + (2n − 1) + (2n + 1)\n= {b:n²} + 2n + 1 = {v:(n + 1)²}", x: "On reconnaît une identité remarquable : P(n + 1) est vraie." },
        { t: "Conclusion et vérification", e: "Par récurrence : {v:pour tout n ≥ 1, la somme vaut n²}\nVérifie : 1 + 3 + 5 + 7 = ?", x: "À toi : calcule cette somme et compare avec n² pour n = 4.", atoi: { rep: 16, tol: 0, aide: "1 + 3 = 4, + 5 = 9, + 7 = 16 = 4²." } }
      ],
      resume: ["Initialisation : on vérifie P(n₀).", "Hérédité : si P(n) est vraie, alors P(n + 1) est vraie.", "Conclusion : P(n) est vraie pour tout n ≥ n₀."],
      quiz: [
        { q: "Dans l'hérédité, on suppose…", o: ["P(n) vraie pour un n fixé", "P(n) vraie pour tout n", "P(n + 1) vraie"], b: 0 },
        { q: "Que se passe-t-il si on oublie l'initialisation ?", o: ["La démonstration est fausse", "Ce n'est pas grave", "On doit faire deux hérédités"], b: 0 },
        { q: "1 + 3 + 5 + … + 19 (10 termes) vaut…", o: ["100", "90", "110"], b: 0 }
      ] },
    { id: "fiche-ln", mode: "revision", chapitre: "logarithme", titre: "Fiche express : le logarithme",
      enonce: "L'essentiel en 4 points, puis les pièges classiques.",
      etapes: [
        { t: "Définition", e: "ln est définie sur {b:]0 ; +∞[}\nln(1) = 0   ·   ln(e) = 1", x: "ln est la fonction réciproque de exp." },
        { t: "Les 3 propriétés", e: "ln(ab) = ln a + ln b\nln(a/b) = ln a − ln b\nln(a^n^) = {b:n} ln a", x: "Elles transforment les produits en sommes : c'est tout l'intérêt de ln." },
        { t: "Équations et inéquations", e: "ln a = ln b  ⇔  a = b\nln a < ln b  ⇔  a < b   (a, b > 0)", x: "ln est strictement croissante : elle garde le sens des inégalités." },
        { t: "Dérivée et limites", e: "(ln x)' = {v:1/x}\nlim ln x = −∞ en 0⁺ ; +∞ en +∞", x: "La courbe a une asymptote verticale : l'axe des ordonnées." },
        { t: "Les pièges du bac", e: "{r:ln(a + b) ≠ ln a + ln b}\n{r:ln(x²) = 2 ln x seulement si x > 0}", x: "Ce deuxième piège tombe très souvent en QCM.", p: "À relire la veille" }
      ],
      resume: ["Domaine ]0 ; +∞[, ln 1 = 0, ln e = 1.", "Produit → somme, quotient → différence, puissance → facteur.", "ln est croissante : elle garde le sens des inégalités."],
      quiz: [
        { q: "ln(8) s'écrit aussi…", o: ["3 ln 2", "8 ln 1", "ln 2 + ln 6"], b: 0 },
        { q: "(ln x)' vaut…", o: ["1/x", "ln x", "eˣ"], b: 0 },
        { q: "ln(x²) = 2 ln(x) pour tout réel x non nul ?", o: ["Faux", "Vrai"], b: 0 }
      ] }
  ],

  "physique-chimie": [
    { id: "equivalence", mode: "notion", chapitre: "ece-titrages", titre: "L'équivalence d'un titrage",
      enonce: "On titre VA = 10,0 mL d'acide par de la soude à cB = 0,100 mol/L. On trouve VE = 12,0 mL. Que vaut cA ?",
      etapes: [
        { t: "Qu'est-ce que l'équivalence ?", e: "Les réactifs ont été versés\ndans les {b:proportions de l'équation}", x: "À l'équivalence, le réactif titré et le réactif titrant sont entièrement consommés : on change de réactif limitant." },
        { t: "On la repère sur la courbe", f: "titrage", x: "Le saut de pH (ou le changement de couleur de l'indicateur) indique le volume équivalent VE." },
        { t: "La relation à l'équivalence", e: "AH + HO⁻ → A⁻ + H₂O   (mole à mole)\n{v:cA × VA = cB × VE}", x: "Comme l'acide et les ions HO⁻ réagissent mole à mole, les quantités de matière sont égales à l'équivalence.", p: "Piège : les coefficients de l'équation !" },
        { t: "Le calcul", e: "cA = cB × VE / VA\ncA = 0,100 × 12,0 / 10,0 = ?", x: "À toi : calcule cA en mol/L (les volumes peuvent rester en mL, ils se simplifient).", atoi: { rep: 0.12, tol: 0.002, aide: "0,100 × 12,0 = 1,20 ; puis 1,20 / 10,0 = 0,120." } },
        { t: "On vérifie la cohérence", e: "VE > VA  et  cB < cA  ✓\n{v:cA = 0,120 mol/L}", x: "Il a fallu plus de soude que d'acide : la soude est donc moins concentrée. Le résultat est cohérent." }
      ],
      resume: ["À l'équivalence, les réactifs ont été introduits dans les proportions de l'équation.", "Pour une réaction mole à mole : cA × VA = cB × VE.", "Toujours vérifier la cohérence du résultat."],
      quiz: [
        { q: "Avant l'équivalence, le réactif limitant est…", o: ["le réactif titrant", "le réactif titré", "l'eau"], b: 0 },
        { q: "Si on dilue l'acide dans l'erlenmeyer avec de l'eau, VE…", o: ["ne change pas", "augmente", "diminue"], b: 0 },
        { q: "cB = 0,050 mol/L, VE = 20,0 mL, VA = 10,0 mL. cA vaut…", o: ["0,10 mol/L", "0,025 mol/L", "0,050 mol/L"], b: 0 }
      ] },
    { id: "quantite-matiere", mode: "exo", chapitre: "quantite-de-matiere", titre: "De la masse à la concentration",
      enonce: "On dissout m = 4,6 g d'éthanol (M = 46 g/mol) dans de l'eau pour obtenir V = 250 mL de solution. Quelle est sa concentration ?",
      etapes: [
        { t: "On repère les données", e: "m = {b:4,6 g}   M = {b:46 g/mol}   V = {b:250 mL}", x: "On commence toujours par écrire les données avec leurs unités." },
        { t: "La quantité de matière", e: "n = m / M = 4,6 / 46 = {v:0,10 mol}", x: "n s'obtient en divisant la masse par la masse molaire." },
        { t: "On convertit le volume", e: "V = 250 mL = {r:0,250 L}", x: "La concentration s'exprime en mol/L : le volume doit être en litres.", p: "Piège : oublier de convertir !" },
        { t: "La concentration", e: "C = n / V = 0,10 / 0,250 = ?", x: "À toi : calcule C en mol/L.", atoi: { rep: 0.4, tol: 0.005, aide: "0,10 / 0,250 = 0,40." } },
        { t: "Le résultat", e: "{v:C = 0,40 mol/L}", x: "Pense à donner le résultat avec une unité et un nombre de chiffres significatifs cohérent avec les données (ici 2)." }
      ],
      resume: ["n = m / M.", "C = n / V, avec V en litres.", "Toujours écrire les unités à chaque étape."],
      quiz: [
        { q: "n = m / M donne n en…", o: ["mol", "g", "mol/L"], b: 0 },
        { q: "500 mL correspondent à…", o: ["0,500 L", "5,00 L", "0,050 L"], b: 0 },
        { q: "0,20 mol dans 0,50 L donnent C =…", o: ["0,40 mol/L", "0,10 mol/L", "2,5 mol/L"], b: 0 }
      ] },
    { id: "fiche-acides", mode: "revision", chapitre: "", titre: "Fiche express : acides forts et faibles",
      enonce: "Comment savoir si un acide est fort ou faible ? L'essentiel du TP.",
      etapes: [
        { t: "Le pH et [H₃O⁺]", e: "pH = −log [H₃O⁺]\n[H₃O⁺] = {b:10^−pH^} mol/L", x: "Ces deux relations permettent de passer de la mesure du pH à la concentration en ions oxonium." },
        { t: "Acide fort", e: "AH + H₂O {v:→} A⁻ + H₃O⁺   (totale)\n{v:pH = −log c}", x: "Toutes les molécules d'acide réagissent avec l'eau : [H₃O⁺] = c." },
        { t: "Acide faible", e: "AH + H₂O {b:⇌} A⁻ + H₃O⁺   (équilibre)\npH > −log c", x: "Une partie seulement des molécules réagit : [H₃O⁺] < c." },
        { t: "Le taux d'avancement", e: "τ = xf / xmax = [H₃O⁺] / c\n{v:fort : τ = 1}   ·   {b:faible : τ < 1}", x: "C'est le critère du bac pour conclure." },
        { t: "Les pièges", e: "{r:Un acide faible n'est pas « peu concentré »}\n{r:pH = −log c n'est valable que si c est entre 10^−6^ et 10^−2^ mol/L}", x: "Fort ou faible décrit la réaction avec l'eau, pas la concentration.", p: "Erreur très fréquente" }
      ],
      resume: ["Acide fort : réaction totale, pH = −log c, τ = 1.", "Acide faible : équilibre, pH > −log c, τ < 1.", "[H₃O⁺] = 10^−pH."],
      quiz: [
        { q: "c = 1,0 × 10⁻³ mol/L et pH = 3,0. L'acide est…", o: ["fort", "faible", "on ne peut pas savoir"], b: 0 },
        { q: "pH = 4,0 donne [H₃O⁺] =…", o: ["1,0 × 10⁻⁴ mol/L", "4,0 mol/L", "1,0 × 10⁴ mol/L"], b: 0 },
        { q: "Pour un acide faible, τ est…", o: ["inférieur à 1", "égal à 1", "supérieur à 1"], b: 0 }
      ] }
  ],

  philosophie: [
    { id: "analyser-sujet", mode: "exo", chapitre: "liberte-fatalite", titre: "Analyser un sujet de dissertation",
      enonce: "Sujet : « Sommes-nous libres de nos choix ? » — Comment construire l'introduction ?",
      etapes: [
        { t: "Définir les termes", e: "{b:Libre} : agir par soi-même, sans contrainte\n{b:Choix} : décider entre plusieurs possibles", x: "On ne commence jamais à argumenter sans avoir défini les mots-clés du sujet." },
        { t: "Repérer le présupposé", e: "Le sujet suppose que nous {b:faisons} des choix…\nmais sont-ils vraiment {r:les nôtres} ?", x: "Le présupposé est ce que la question tient pour acquis. Le remettre en cause fait naître le problème." },
        { t: "Formuler le problème", e: "Nous avons le {v:sentiment} de choisir librement,\nmais nos choix peuvent être {r:déterminés}\n(désirs, éducation, inconscient, société).", x: "Le problème oppose deux réponses qui semblent toutes deux défendables." },
        { t: "Construire le plan", e: "I. Oui : la conscience de choisir ({b:Descartes})\nII. Non : nos choix ont des causes ({b:Spinoza})\nIII. La liberté se {v:conquiert} : comprendre ce qui nous détermine", x: "À toi : quelle phrase de Spinoza illustre la partie II ?", atoi: { choix: ["« Les hommes se croient libres parce qu'ils sont conscients de leurs actions et ignorants des causes qui les déterminent »", "« Je pense, donc je suis »", "« L'homme est condamné à être libre »"], bon: 0, aide: "Descartes a écrit « Je pense, donc je suis » et Sartre « L'homme est condamné à être libre »." } },
        { t: "L'annonce du plan", e: "« Nous verrons d'abord…, puis…, enfin… »", x: "L'introduction se termine par l'annonce claire des trois parties.", p: "Piège : réciter un cours sans problème" }
      ],
      resume: ["Définir les termes du sujet.", "Repérer le présupposé pour faire apparaître le problème.", "Un plan qui répond au problème, chaque partie avec un auteur et un exemple."],
      quiz: [
        { q: "Le problème d'un sujet, c'est…", o: ["une tension entre deux réponses possibles", "la définition des termes", "la conclusion"], b: 0 },
        { q: "Pour Spinoza, l'illusion de liberté vient…", o: ["de l'ignorance des causes", "de la raison", "de la volonté divine"], b: 0 },
        { q: "Une introduction se termine par…", o: ["l'annonce du plan", "une citation", "la réponse finale"], b: 0 }
      ] },
    { id: "inconscient", mode: "notion", chapitre: "inconscient", titre: "L'inconscient selon Freud",
      enonce: "Suis-je le maître de ce que je pense et de ce que je fais ?",
      etapes: [
        { t: "Un exemple : le lapsus", e: "Le président ouvre la séance en disant :\n« Je déclare la séance {r:close} »", x: "Freud cite cet exemple : le président ne souhaitait pas que la séance ait lieu. Le lapsus trahit un désir caché." },
        { t: "La thèse de Freud", e: "Une partie de notre vie psychique\nnous {b:échappe} : c'est {v:l'inconscient}", x: "Rêves, lapsus, actes manqués et symptômes en sont les manifestations." },
        { t: "Comment ça marche ?", e: "Désir interdit  →  {r:refoulement}  →  retour déguisé\n(rêve, lapsus, symptôme)", x: "Les désirs inacceptables sont refoulés, mais ils cherchent à revenir sous une forme déguisée." },
        { t: "La conséquence", e: "« Le moi n'est pas {b:maître dans sa propre maison} »", x: "À toi : quelle « blessure » Freud dit-il infliger à l'humanité ?", atoi: { choix: ["La blessure psychologique", "La blessure cosmologique", "La blessure biologique"], bon: 0, aide: "Copernic a infligé la blessure cosmologique et Darwin la blessure biologique ; Freud, la blessure psychologique." } },
        { t: "Une critique : Sartre", e: "L'inconscient peut servir d'{r:excuse}\n→ c'est la « {b:mauvaise foi} »", x: "Pour Sartre, nous restons responsables : dire « c'est mon inconscient » est une façon de fuir sa liberté.", p: "Pense à la critique en partie III" }
      ],
      resume: ["Pour Freud, une partie de la vie psychique est inconsciente.", "Le refoulé revient sous forme déguisée (rêves, lapsus, actes manqués).", "Sartre critique : l'inconscient ne doit pas devenir une excuse."],
      quiz: [
        { q: "Un lapsus est, pour Freud…", o: ["la manifestation d'un désir refoulé", "une simple erreur sans sens", "une maladie"], b: 0 },
        { q: "« Le moi n'est pas maître dans sa propre maison » signifie…", o: ["la conscience ne contrôle pas tout", "nous n'avons pas de conscience", "nous sommes libres"], b: 0 },
        { q: "La « mauvaise foi » est un concept de…", o: ["Sartre", "Freud", "Descartes"], b: 0 }
      ] }
  ],

  svt: [
    { id: "glycemie", mode: "notion", chapitre: "glycemie", titre: "La régulation de la glycémie",
      enonce: "Comment la glycémie reste-t-elle proche de 1 g/L, même après un repas ?",
      etapes: [
        { t: "Une valeur stable", e: "Glycémie à jeun ≈ {b:1 g/L}\n(entre 0,8 et 1,2 g/L)", x: "La glycémie est la concentration de glucose dans le sang. Elle est maintenue presque constante : c'est un paramètre régulé." },
        { t: "Le système de régulation", f: "glycemie", x: "Le pancréas est à la fois le capteur et le centre de commande. Il agit par deux hormones aux effets opposés." },
        { t: "Après un repas : hyperglycémie", e: "Pancréas → {v:insuline}\n→ le foie, les muscles et le tissu adipeux {b:stockent le glucose}", x: "L'insuline fait baisser la glycémie : le foie stocke le glucose sous forme de glycogène." },
        { t: "Pendant un jeûne : hypoglycémie", e: "Pancréas → {r:glucagon}\n→ le foie {b:libère du glucose}", x: "À toi : quelle hormone est la seule à faire baisser la glycémie ?", atoi: { choix: ["L'insuline", "Le glucagon", "L'adrénaline"], bon: 0, aide: "Le glucagon et l'adrénaline font monter la glycémie ; seule l'insuline la fait baisser." } },
        { t: "Quand ça dérègle : le diabète", e: "Type 1 : {r:plus d'insuline} produite\nType 2 : les cellules {r:répondent mal} à l'insuline", x: "Dans les deux cas, la glycémie reste trop élevée.", p: "Bien distinguer type 1 et type 2" }
      ],
      resume: ["La glycémie est maintenue autour de 1 g/L.", "Insuline : fait baisser la glycémie (stockage). Glucagon : la fait monter (libération).", "Diabète de type 1 : absence d'insuline ; type 2 : résistance à l'insuline."],
      quiz: [
        { q: "L'insuline est produite par…", o: ["le pancréas", "le foie", "les muscles"], b: 0 },
        { q: "Le foie stocke le glucose sous forme de…", o: ["glycogène", "amidon", "glucagon"], b: 0 },
        { q: "Dans le diabète de type 1…", o: ["l'insuline n'est plus produite", "les cellules ne répondent plus à l'insuline", "la glycémie est trop basse"], b: 0 }
      ] },
    { id: "replication-adn", mode: "exo", chapitre: "adn", titre: "L'expérience de Meselson et Stahl",
      enonce: "Des bactéries cultivées avec de l'azote lourd (¹⁵N) sont transférées dans un milieu à azote léger (¹⁴N). Comment l'ADN se réplique-t-il ?",
      etapes: [
        { t: "Le principe", e: "ADN {r:lourd} (¹⁵N) et ADN {b:léger} (¹⁴N)\nse séparent par {v:centrifugation}", x: "On peut distinguer l'ADN lourd, l'ADN léger et l'ADN hybride (un brin de chaque) selon leur position dans le tube." },
        { t: "Les résultats", f: "adn", x: "Génération 0 : une bande lourde. Génération 1 : une seule bande intermédiaire. Génération 2 : une bande intermédiaire et une bande légère." },
        { t: "L'interprétation", e: "Génération 1 : {v:100 % hybride}\n→ chaque molécule garde {b:un brin ancien} + {b:un brin nouveau}", x: "Ce résultat élimine le modèle conservatif, qui aurait donné une bande lourde et une bande légère." },
        { t: "La conclusion", e: "La réplication est {v:semi-conservative}", x: "Chaque brin parental sert de modèle à la synthèse d'un brin nouveau." },
        { t: "À toi : génération 3", e: "Après 3 générations : 8 molécules d'ADN\nCombien de molécules {b:hybrides} ?", x: "Quelle proportion d'ADN hybride ? (réponds par un nombre décimal, par exemple 0,5)", atoi: { rep: 0.25, tol: 0.001, aide: "Il reste toujours 2 brins lourds d'origine, donc 2 molécules hybrides sur 8 : 2/8 = 0,25." } }
      ],
      resume: ["Expérience de Meselson et Stahl (1958) : azote lourd puis léger.", "Génération 1 : 100 % hybride → réplication semi-conservative.", "Chaque nouvelle molécule contient un brin ancien et un brin nouveau."],
      quiz: [
        { q: "Après 1 génération, on observe…", o: ["une bande intermédiaire", "une bande lourde et une légère", "une bande légère"], b: 0 },
        { q: "Le modèle conservatif prévoyait à la génération 1…", o: ["une bande lourde et une bande légère", "une bande intermédiaire", "aucune bande"], b: 0 },
        { q: "Après 2 générations, la part d'ADN hybride est de…", o: ["50 %", "25 %", "100 %"], b: 0 }
      ] }
  ]
};
