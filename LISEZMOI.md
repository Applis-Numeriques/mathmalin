# Math&Malin – mise en ligne sur GitHub Pages

## Contenu du dossier
- `index.html` : la page de l'application
- `app.js` : le fonctionnement (leçons, exercices, défi chrono, coloriages, programmes, bilans)
- `style.css`, `Lexend.ttf` : l'apparence et la police
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` : pour installer l'appli sur téléphone ou tablette et l'utiliser hors connexion

## Mise en ligne
1. Créer un dépôt GitHub, par exemple `mathmalin`.
2. Y déposer **tous les fichiers** de ce dossier, à la racine du dépôt.
3. Aller dans Settings → Pages, choisir la branche `main` et le dossier `/ (root)`, puis enregistrer.
4. Après une minute environ, l'appli est en ligne à l'adresse `https://<ton-identifiant>.github.io/mathmalin/`.

## Installer l'appli sur un appareil
- Android (Chrome) : menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- iPhone et iPad (Safari) : bouton Partager → « Sur l'écran d'accueil ».

## Suivi des élèves
- L'appli s'ouvre directement, sans connexion (mode invité). Le bouton « Me connecter avec mon pseudo » de l'accueil permet de choisir son pseudo (eleve01 à eleve15). Ce qui a été fait en mode invité est alors ajouté au pseudo. La progression est enregistrée sur l'appareil utilisé.
- Dans « Mon bilan », l'élève copie son **code bilan** et te l'envoie, par exemple par la messagerie de l'ENT.
- Le lien « Espace enseignant », en bas de chaque page, permet de coller tous les codes reçus. Il affiche le bilan de la classe, et tu peux copier les résultats vers ton tableur ou les télécharger en CSV.

## Mettre à jour
Remplacer les fichiers dans le dépôt. Les appareils récupèrent la nouvelle version à la connexion suivante.

## Demande au renard (aide par mots-clés)
- Un bouton « 🦊 Une question ? », en bas à droite de chaque page, et une tuile sur l'accueil ouvrent une discussion.
- L'élève écrit sa question avec ses mots. L'appli repère les mots-clés (périmètre, rectangle, convertir, rayon…), même avec des fautes d'accent ou d'orthographe légères, et affiche le rappel de leçon correspondant avec un exemple, un bouton vers la leçon complète et un bouton pour s'entraîner.
- Tout fonctionne hors connexion : il n'y a pas d'intelligence artificielle, seulement une liste de sujets et de mots-clés (fichier `app.js`, partie « Base de connaissances du renard »).
- Les 15 dernières questions de chaque élève sont incluses dans son code bilan. Dans l'Espace enseignant, tu vois les questions « non comprises » et celles pour lesquelles le rappel n'a « pas aidé » : ce sont des blocages à reprendre en classe.

## Leçons enrichies (version 5)
- Les leçons du cycle 3 (CM1, CM2, 6e) et les leçons les plus courtes du cycle 2 ont été réécrites : plus d'explications, des méthodes pas à pas, des exemples et des encadrés « Attention » sur les erreurs fréquentes.
- Nouveaux visuels : opérations posées (addition, soustraction avec retenues, multiplication, division euclidienne posée en potence), tableaux de numération, tableaux de proportionnalité et produit en croix, schémas en barres pour les problèmes, frises pour les durées, figures de géométrie codées (perpendiculaires, médiatrice, triangles, symétrie, cercle), solides, patrons et assemblages de cubes, blocs de programmation façon Scratch, sacs de billes pour les probabilités, plan à l'échelle.
- Les fractions sont écrites l'une au-dessus de l'autre (numérateur sur le dénominateur), dans les leçons comme dans les questions et les corrections.

## Affichage tablette / ordinateur et téléphone
- L'appli est pensée d'abord pour la tablette et l'ordinateur (affichage horizontal) : accueil sur deux colonnes, leçons en deux colonnes, question à gauche et réponse à droite.
- Elle reste compatible téléphone (affichage vertical, une colonne).
- Par défaut, l'affichage se choisit tout seul selon la largeur de l'écran. Deux boutons dans la barre du haut (un téléphone et un ordinateur) permettent de forcer l'affichage si la mise en page ne convient pas. Le choix est gardé sur l'appareil.
- Le changement d'affichage ne recharge rien : un exercice en cours n'est jamais perdu.

## Programme complet (version 4 : cycles 2 et 3, du CP à la 6e)
- L'accueil propose les classes CP, CE1, CE2 (cycle 2) et CM1, CM2, 6e (cycle 3) : 105 chapitres (51 au cycle 2, 54 au cycle 3).
- Le cycle 4 (5e, 4e, 3e) a été retiré, ainsi que les thèmes SEGPA (l'ancien fichier `data.js` n'est plus utilisé : il peut être supprimé du dépôt).
- Leçons de conversion (CM1 longueurs, CM1 masses et contenances, CM2 conversions, CM2 et 6e aires) : un tableau de conversion avec des exemples (chiffre des unités et virgule rouge dans l'unité de départ, nouvelle unité encadrée en vert, 0 ajoutés en orange).
- Le cycle 2 suit le programme de mathématiques publié au BO n° 41 du 31 octobre 2024 (nombres jusqu'à 100 au CP, 1 000 au CE1, 10 000 au CE2 ; fractions à partir du CE1 ; organisation et gestion des données).
- Domaines du cycle 2 : Nombres et calculs, Grandeurs et mesures, Espace et géométrie, Organisation et gestion des données.
- Chaque chapitre : leçon à découvrir (mots cachés), puis 3 niveaux de 8 questions générées au hasard : les questions changent à chaque essai.
- Lecture à voix haute (cycle 2) : un bouton « 🔊 Écouter » lit chaque question et ses réponses possibles, un bouton 🔊 lit chaque partie de la leçon et chaque correction, et le mot découvert dans une leçon est prononcé. La voix est celle de l'appareil (une voix française doit être installée) et fonctionne hors connexion.
- Au cycle 2, la calculatrice n'est pas proposée dans les chapitres (le brouillon reste disponible). La calculatrice du cycle 3 n'a plus les touches du collège (sin, cos, tan, racine, puissances).
- Activités : nouveau niveau « Débutant » au coloriage magique (additions et soustractions jusqu'à 20), deux calculs « jusqu'à 20 » dans le défi chrono, trois programmes de construction « Débutant » (le chemin en escalier, le triangle, le drapeau). Le niveau « Priorités » du coloriage (notion de 5e) n'est plus proposé.
- Le renard reconnaît aussi les questions du cycle 2 (dizaines, retenue, soustraction posée, heure, calendrier, doubles et moitiés, pair et impair, centimes, règle, gauche et droite).
- Parcours d'exemple : « Bilan cycle 2 » (remplace « Révision brevet ») et « Bilan cycle 3 ».
- Mode Exploration : il couvre maintenant du CP à la 6e ; le code classe permet de choisir les classes de CP à 6e.
- Les codes bilan et de parcours déjà distribués restent lisibles : les chapitres retirés sont simplement ignorés.

## Parcours personnalisés
- Accueil, « Mes parcours » : deux exemples (Bilan cycle 2, Bilan cycle 3) et les parcours ajoutés par l'élève (bouton « Ajouter un parcours » + code MMP1-…).
- Espace enseignant, « Parcours personnalisés » : créer, modifier, dupliquer (y compris les exemples), supprimer, partager (code ou lien direct …#/pi/CODE).
- Un parcours mélange des chapitres de toutes les classes, des coloriages (avec le niveau), des constructions et le défi chrono, avec des titres de partie.
- Les parcours créés sont enregistrés sur l'appareil de l'enseignant ; le code contient tout le parcours.
- « Progression dans un parcours » : après avoir collé les codes bilan, tableau élève × étape.

## Codes courts
- Code bilan : B-XXXX-XXXX… (environ 15 caractères pour un élève qui débute, environ 40 avec une dizaine de thèmes ou chapitres). Le code complet (avec les questions au renard) reste disponible sous « Code complet ».
- Code de parcours : P-XXXX-… (environ 13 caractères pour 5 étapes sans nom ; le nom et les titres libres allongent le code). Les exemples intégrés ont un code de 3 caractères.
- Alphabet sans 0, O, 1, I, L ; tirets, espaces et minuscules acceptés ; le dernier caractère détecte les fautes de frappe.
- Les anciens codes (MM1-…, MMP1-…) restent acceptés.
- Pour garder les codes valables d'une version à l'autre : ajouter les nouveaux chapitres, dessins et programmes à la fin des listes, sans changer l'ordre des anciens.


## Mode Exploration (nouveau)
- Accès : bandeau « Exploration » sur l'accueil (nécessite un pseudo).
- Test de départ de 10 questions adaptatives, ou choix direct de la classe.
- Mondes de 10 étapes (5 questions chacune), la 10e est un défi qui mélange les notions du monde.
- 3 bonnes réponses minimum pour valider une étape ; pas de vies ni de chrono.
- Les notions ratées reviennent en révision 2 mondes plus tard (🔁).
- Fin de monde : badge, accessoire (ou nouveau renard tous les 4 mondes), question « Facile / Moyen / Difficile » qui ajuste le monde suivant.
- 10 mondes : la vallée verte, le canyon orange, les cimes glacées, l'archipel, la forêt d'automne, le désert, la ville la nuit, la jungle, le volcan, l'espace. Ils reviennent ensuite avec un numéro (II, III…).
- Espace enseignant : création d'un code classe C-XXXX (classes autorisées, calculatrice et brouillon activés ou non). L'élève le tape dans Exploration › ⚙️ Réglages.
- Le code bilan contient le monde atteint et le niveau ; ils apparaissent dans le tableau enseignant.
