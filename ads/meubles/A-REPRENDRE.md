# À reprendre (état au 12/11/2026)

Note de passation : lire ce fichier au début de chaque nouvelle conversation, puis le mettre à jour à la fin.

## Façon de travailler avec le client (à lire en premier)
- **Toujours répondre en français.** Messages courts, lus sur téléphone, souvent pendant que le client est face à son propre client.
- **Comprendre avant d'agir.** Si une consigne peut se lire de 2 façons, reformuler en une ligne ou poser la question. Ne jamais deviner quand ça coûte des crédits.
- **Ordre de travail** :
  1. 3D gratuite (three.js) ;
  2. le client vérifie et corrige ;
  3. seulement après son « vas-y » : photos Higgsfield à **~0,5 crédit par photo** (`gpt_image_2_5`, `quality: medium`).
- Jamais de 4K sans accord. Annoncer le coût avant chaque lancement et respecter le budget donné (ex. « 10 crédits max »).
- **Retouches ciblées** : ne corriger que ce qui est demandé, sur la photo concernée.
  - Si le client entoure une zone, c'est cette zone seulement.
  - « Une seule couleur » = tout le meuble dans le même décor.
- **« Arrête » / « Stop »** : ne plus lancer aucun outil et répondre en 2 lignes. Un appel refusé par le client = stop.
- **Chaque pièce est séparée** : ne pas mettre la coiffeuse dans la photo du dressing, etc.
- **Visuels** : style « Youcef » (vertical 3:4, carte blanche à barre rouge, `label.py`). Pas de prix sur les visuels.
- **Coordonnées** : WhatsApp 0794 70 93 23 ; site lamaisonduparquet.org.

## Higgsfield
- Solde vérifié le 28/12 : **0,04 crédit** (vide) (presque vide, le client doit recharger). Ancien solde 30/10 : 54,69.
- Le 30/10, les générations ont été bloquées par la limite quotidienne de la « période de grâce » de l'abonnement (pas un manque de crédits). Vérifier l'abonnement si ça recommence.

## Devis
- **Parquet** : skill `proforma-myf`.
  - Prix TTC dans `pttc` ; pose dans `surcharge_pose` (sans TVA), comptée sur la surface réelle.
  - Plinthes 1 800 DA la barre ; pose 1 200 DA/m² ; EL1055 et EL2416 à 4 800 DA TTC/m².
- **Meubles atelier** : section « Devis meubles sur mesure » du skill `proforma-myf`.
  - Panneau 17 mm d'une autre source qu'EGGER, 3200 × 2080, 10 000 DA.
  - Caissons séparés, prix coûtant sans bénéfice.
- Dernier numéro : voir `devis/dernier-numero.txt` (055/2026 au 11/11).
- Données clients (JSON, PDF) uniquement dans le scratchpad, jamais dans le dépôt.

## Projets

### Chambre H1357 / U705 — `chambre-H1357-U705/`
- Photos finales dans `photos-4k-v2/`. Mur TV sans lattes fait le 20/10 (retouche locale gratuite).

### Chambre fille H1357 / U705
- 5 photos et la planche livrées le 21/10.
- Le bureau a été refait 5 fois. Version finale : bureau grège U705 « comme la photo atelier » (meuble fermé, tiroirs, joue) et niche d'étagères sur tout le poteau.

### Cuisine en L 3200 — `cuisine-L-3200/`
- 3 photos réalistes livrées (U702 + chêne H1145 + W1000, plan noir).
- Colonne frigo supprimée ; rangée haute toute en chêne (niche et angle compris).

### Projet U156 (nouveau client, 30/10)
- Contenu : dressing parental 4,50 m, coiffeuse, couloir (banquette + chausseur 5 m), tout en U156.
- 5 photos livrées.
- **Manquent 2 photos du chausseur** (fermé et ouvert), bloquées par la limite Higgsfield : coût 1 crédit à la reprise.

### Dressing 3 × 2 m — `dressing-3x2/`
- 3D, liste de coupe 17 mm, calepinage, fournitures et modèle SketchUp (.dae) : `python3 debit.py out` ; meuble droit : `MODE=meuble`.
- Chiffrage coûtant de l'atelier : **101 000 DA** pour le L, **64 100 DA** pour le meuble droit 3 m.
- **Les devis 054 et 055 sont à refaire** : ils mentionnent EGGER et ne comptent que les panneaux. En attente :
  1. le détail du poste à 19 000 DA ;
  2. la marge à ajouter.
- Le client a montré un **échantillon de panneau chêne doré à fil fin**. Il faut savoir si le dressing se refait dans ce décor ; avec le fil du bois, ça tient toujours sur 6 panneaux.

### Instagram (12/11) — `ads/insta/` · **PARQUET UNIQUEMENT** (consigne du client)
- Plan daté, bio et légendes : `PLAN-INSTA.md`, calendrier du 12/11 au 28/11.
- Stories pour créer les stories à la une (le compte n'en avait pas) :
  - `stories/` : 21 stories, rubriques Décors · Showroom · Pose · Questions · Devis ;
  - `stories/couvertures/`.
  - Générées avec `python3 stories.py stories`.
- Carrousels prêts : `carrousels/1-references` (5 décors) et `carrousels/2-showroom` (vraies photos).
- Le kit meubles (`out/`, `build.py`) n'est **pas** à publier sur le compte.
- **Mis de côté le 12/11 à la demande du client.** Envoyé : étape 1 (profil + 6 stories DÉCORS, une par une).
- Reprise : envoyer **une étape à la fois, fichier par fichier** (pas de lots), quand il écrit « suivant ».
- En attente : choix de la couverture **A** (bois plein) ou **B** (rond de bois sur fond crème), aperçu dans `stories/APERCU-couvertures-A-B.jpg`. Le client n'a pas aimé les premières couvertures (texte sur rond blanc).
- Ensuite : bilan avec une capture des statistiques ; demander de vraies photos de pose.

## Chambre garçon EGGER H1176 (13/12)
- 3D validée : armoire 2000 sur tout le mur (jusqu'à la porte), lit 1200, chevet 450×450 2 tiroirs, pilier, bureau 1170 + étagère LED.
- 4 photos Higgsfield livrées (4 crédits, solde 96,79). Étiquettes « CHAMBRE GARÇON ».

## Chambre de travail EGGER U222 (13/12)
- Croquis suivi à la lettre : bureau en L 1450 + retour 1200 collé au pilier gauche (pas de joue), support d'angle ; bureau 1130 × 600 + caisson 3 tiroirs 470 + niche basse devant le pilier droit ; fenêtre centrée (1450 | fenêtre | 1450).
- Ajouts demandés par le client : étagères + petite niche au-dessus des 2 bureaux, petite niche sur le pilier droit.
- 3D validée, 3 photos réalistes livrées (+ 3 premières photos d'une version précédente) : 6 crédits.
- Solde Higgsfield 13/12 : 30,79 crédits. 4 vidéos Grok (60 crédits) ont été lancées à 15 h 50 hors de cette session.

## Table de nuit atelier chêne + façade blanche (14/12)
- Caisson chêne 17 mm (dessus sur les joues, dos, bandeau bas affleurant), tiroir encastré sans poignée (push), la façade blanche cache le chant de l'étagère, LED chaude en haut de la niche.
- Cotes estimées sur photo : 550 × 420 × 400, façade 150 → à confirmer par le client.
- 6 photos livrées : 3 tiroir en haut, 3 tiroir en bas (6 crédits). Scène 3D : scratchpad tn3d/tdn.html (?bas, ?open).
- Correction du 13/12 : niche du bureau 1130 mise au niveau du bureau (1 crédit).
- Solde Higgsfield 14/12 : 21,79. 2 images (2 crédits) lancées le 14/12 vers 01 h hors de cette session.

## Session 28/12
- Pub table de nuit 12 000 DA : reel 15 s livré (0 crédit). Reels Melba beige + salon bleu livrés.
- Têtes de lit simili cuir cognac (90×45, 5 bandes, vendues à l'unité) : montage gratuit des vraies têtes de lit sur un lit, livré. À faire : vraie photo au showroom.
- Chambre étudiant (pièce ≈ 2,70 × 3,30 m, porte + porte-fenêtre) : 3D gratuite (lit 90 à tiroirs, bureau 110 + niche LED, armoire 2 portes) + 2 photos réalistes (bureau 0,5 + coin lit 0,25 crédit). **Attend :** avis du client et vraies cotes.
- En attente : remake vidéo EGGER (fichier vidéo + crédits), devis 054/055, cuisine K3, tél. Adel.

## Session 31/12 : 3 plans atelier refaits (feuilles manuscrites)
- **Cuisine en L** (H finie 2600 = 2770 − 270) : bas + colonnes U156, hauts U222, plan quartz blanc.
  - Bas mur 4 m : angle 650+360, 400, 500 (2 portes), 3 tiroirs 700 sous plaque, 150, 600, colonne four 620, colonne frigo 800.
  - Hauts : 800 vide (hachuré), 360, 360, 360, 900 hotte, 600. Retour 2070 : LV 640, évier 800, LL 620.
- **Armoire 4,80 m** H2400 P600, U222 : 8 portes de 600 → 2 bois | 4 alu noir + verre (vitrine LED) | 2 bois.
  - Intérieur : double penderie | penderie + 4 tiroirs | 4 colonnes étagères | penderie + 4 tiroirs | penderie + 3 étagères.
  - Le bureau collé à une colonne (petit croquis) n'est pas fait : cotes à demander.
- **Chambre garçon** H1176 refaite selon la feuille : armoire 2000 (penderie + 3 tiroirs | étagères), lit 1200 + tête de lit 1650 × 1200 couvrant le chevet 2 tiroirs, bureau 1170 × 500 caisson 2 tiroirs.
- 9 photos livrées (3 par projet, 0,5 crédit chacune = 4,5 crédits). Scènes 3D : scratchpad tn3d/cui.html, arm.html, gar.html.
- Solde Higgsfield après : ≈ 195,5 crédits.
- **Suite 31/12 : chambre parentale** (plan de pièce envoyé ensuite), tout en U222 :
  - armoire 4,80 m sur le grand mur : 8 portes (2 bois | 4 alu noir + verre | 2 bois), intérieur selon le dessin en 6 caissons de 800 ;
  - commode 1600 (2 × 800, 4 tiroirs chacune) sur le mur de la porte ;
  - bureau 1200 × 500 avec 1 tiroir, collé à une colonne pleine hauteur (400), entre les 2 fenêtres. Colonne dessinée comme un meuble fermé : à confirmer (meuble ou poteau ?) ;
  - lit 160 avec tête de lit et 2 chevets à 2 tiroirs.
  - 5 photos livrées (2,5 crédits). Scène 3D : scratchpad tn3d/par.html. Pièce estimée à 5,40 × 3,90 m (pas de cotes sur le plan).
- Solde Higgsfield : ≈ 193 crédits.
- **Chambre garçon 2** : celle de Youcef (13/12), recolorée selon les échantillons du client : caissons, joues, lit et tête de lit en H3395 chêne Corbridge naturel ; portes et tiroirs en U575 bleu profond. 4 photos livrées (2 crédits). Solde ≈ 191 crédits.
- **Chambre fille** (celle du 21/10 : placard 1700, lit 160, meuble TV, bureau avec niche) refaite tout en W1000 ST38 blanc Premium, d'après l'échantillon du client. 5 photos livrées (2,5 crédits). Un premier essai sur la mauvaise pièce (chambre de travail) a coûté 1,5 crédit. Solde ≈ 187 crédits. Placard refait avec 4 portes toute hauteur (0,5 crédit, solde ≈ 185).
- **Cuisine en L** corrigée : lave-vaisselle (LV) inox et lave-linge (LL) blanc à hublot visibles sur le retour, réfrigérateur inox dans la colonne de droite. 3 photos livrées (1,5 crédit). Solde ≈ 185,5 crédits.
- **Cuisine en L** v3 : sans poignées (profil gorge intégré) et fenêtre ajoutée en haut à gauche, au-dessus de l'évier. 3 photos livrées (1,5 crédit). Solde ≈ 183,5 crédits.
