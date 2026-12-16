# Script de la soutenance

Texte des notes du présentateur, diapositive par diapositive.
Total des diapositives 1 à 13 : 1295 mots (environ 10.0 minutes).


## 1. Soutenance du stage d'application

*32 mots, environ 15 s*

Bonjour. Je vais vous présenter mon stage d’application, au Service d’Accueil et d’Admission de l’hôpital Sidi Saïd de Meknès : une chaîne de données qui transforme ce que le service saisit en indicateurs.

## 2. Le service d’accueil enregistre chaque patient, de son arrivée à sa facture

*100 mots, environ 46 s*

Commençons par le service lui-même. Le Service d’Accueil et d’Admission est la porte d’entrée administrative de l’hôpital. Un patient y arrive par deux voies : un rendez-vous, c’est la voie programmée, ou les urgences. Viennent ensuite une consultation ou un séjour, puis une facture. Si la facture reste impayée, elle devient une créance, et une créance appelle une relance. À chacun de ces moments, un agent du service saisit une information dans le logiciel. C’est un hôpital provincial, avec quarante lits en service. Retenez ceci : toute l’activité laisse une trace ici. La question est de savoir ce qu’on peut en tirer.

## 3. Le service doit produire des statistiques, mais deux obstacles l’en empêchent

*113 mots, environ 52 s*

Ce service a justement une obligation. Le règlement intérieur des hôpitaux lui confie, parmi ses neuf missions, celle d’établir les statistiques. Et la nomenclature nationale attend de chaque établissement seize rubriques précises : admissions, durée de séjour, passages aux urgences. Deux obstacles se sont présentés. D’abord, les données de santé sont confidentielles : aucune donnée réelle ne pouvait sortir de l’hôpital, même anonymisée. Ensuite, l’éditeur du logiciel ne publie aucune structure de données, et le profil réservé aux statistiques demande une habilitation que je n’avais pas. D’où la question de mon travail : à partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs attendus ? Voyons comment je l’ai abordée.

## 4. La démarche : observer, reproduire, construire, vérifier

*108 mots, environ 50 s*

J’ai procédé en quatre temps. Observer d’abord : le 28 juillet, sur un poste du service, j’ai relevé quatre écrans, champ par champ, soit 143 éléments. Reproduire ensuite : à partir de cette structure, j’ai écrit un programme qui génère deux ans et demi d’activité, 912 jours. Construire : une chaîne de traitement qui tourne chaque jour, en douze tâches. Enfin vérifier et restituer : chaque indicateur est contrôlé avant d’être affiché sur un tableau de bord, qui en compte quarante. L’ordre compte : j’ai commencé par le service et non par la technique, pour que le modèle colle à ce qui est réellement saisi. Le détail des sept phases est en annexe.

## 5. Les données sont générées, mais leur structure vient du terrain

*109 mots, environ 50 s*

Une question vient naturellement : si les données sont inventées, que valent-elles ? Leur structure vient du terrain. Sur 175 colonnes, près de la moitié ont été vues à l’écran, 41 % viennent d’un document, et 13 % seulement sont supposées. Pour les valeurs, c’est l’inverse : très peu sont observées, la plupart sont des hypothèses, et je le dis clairement. Les volumes, eux, sont calés sur le recueil statistique 2024 du ministère, où l’hôpital figure avec ses quarante lits et ses 1 197 admissions. Enfin, j’ai ajouté exprès des défauts : des doublons, des champs vides, des dates fausses. Comme je les connais, je peux vérifier si la chaîne les retrouve. C’est tout l’intérêt.

## 6. Chaque jour, la chaîne transforme des fichiers bruts en indicateurs fiables

*156 mots, environ 72 s*

Voici le cœur du travail. Imaginez un centre de tri du courrier. Chaque matin, les fichiers de la veille arrivent : c’est Recevoir.

Puis je contrôle chaque ligne : une date impossible, un âge incohérent, et la ligne est mise de côté avec son motif, comme une lettre mal adressée qu’on range à part. Rien n’est corrigé en silence. Sur toute la période, 106 lignes ont été mises de côté, sur plus de 346 000.

Ensuite j’organise : passages, rendez-vous, factures sont rangés avec leur contexte, prêts à être comptés. C’est un schéma en étoile : l’événement au centre et, autour, qui, quand, où.

Puis je relie : je retrouve les dossiers qui appartiennent à une même personne. J’y reviens dans un instant.

Enfin j’affiche, sur un tableau de bord.

Tout cela s’exécute automatiquement, chaque jour. Si un fichier est rechargé, la journée est remplacée, jamais comptée deux fois. Les outils sont en bas, en petit : des outils libres et standards.

## 7. Une même personne peut avoir plusieurs dossiers

*120 mots, environ 55 s*

Pourquoi relier les dossiers ? Parce qu’une même personne peut en avoir plusieurs. Voici deux fiches fictives : même nom, même date de naissance, même téléphone, mais le prénom est écrit autrement et la pièce d’identité manque d’un côté. Pour un agent, c’est la même personne. Pour une comparaison exacte, ce sont deux inconnus.

Comparer toutes les fiches deux à deux ferait plus de 333 millions de paires. Je ne compare que celles qui se ressemblent déjà : environ cinq mille.

La comparaison exacte obtient un score de 91 %. La méthode probabiliste additionne les indices, comme un facteur qui reconnaît une adresse mal écrite : elle retrouve les 991 doublons, sans aucune erreur. Attention : c’est démontré sur mes données, pas sur des données réelles.

## 8. Chaque indicateur est vérifié avant d’être affiché

*107 mots, environ 49 s*

Un chiffre affiché doit être juste. Exemple : le taux de rotation des lits a longtemps affiché 74,5. Un contrôle indépendant, qui confronte la page aux valeurs publiées, a révélé l’écart : un facteur 2,5, exactement la durée de la période en années. La page n’annualisait pas. Une fois corrigé, il vaut 29,8, pour 29,9 publié. Aujourd’hui, les quatre indicateurs réglementaires restent à moins de 3 % des valeurs publiées. Je reste honnête sur leur portée : mes volumes sont calés sur cette même publication, donc l’accord prouve que le calcul est juste, pas que l’hôpital fonctionne ainsi. Au total, 80 fichiers de contrôle surveillent la chaîne.

## 9. Le tableau de bord répond à une question de gestion en trois écrans

*123 mots, environ 57 s*

Comment le responsable du service s’en sert-il ? Prenons une vraie question : faut-il ouvrir des créneaux de rendez-vous ? Il ouvre d’abord la page Activité, qui montre si l’activité programmée monte ou baisse sur la période choisie. La barre latérale sépare le pilotage du service de l’évaluation de la chaîne.

Il passe ensuite à la page Rendez-vous : délai d’obtention et taux d’absence, par spécialité. Un délai qui s’allonge avec peu d’absences appelle des créneaux en plus. Des absences nombreuses appellent d’abord un rappel des patients. Cette capture porte sur le premier semestre 2025.

Enfin, la page Données lui permet d’extraire la sélection, pour appuyer sa décision. Le tableau de bord compte neuf pages et quarante indicateurs, chacun avec sa définition et la décision qu’il sert.

## 10. Ce que la chaîne permet de mesurer

*129 mots, environ 60 s*

Que permet de mesurer cette chaîne ? Trois exemples, illustratifs, car les données sont générées. Le délai d’obtention d’un rendez-vous : en médiane, 43 jours en ophtalmologie contre 5 en médecine générale. Les urgences : trente passages par jour, dont près des deux tiers relèvent des deux niveaux de tri les moins graves. Le recouvrement : à peine plus d’un cinquième du montant des créances est recouvré, alors que 84 % du montant facturé est encaissé : un taux se lit toujours avec sa population. Ces chiffres montrent que la chaîne sait calculer, pas ce que vit l’hôpital. Un seul résultat porte sur le service réel, et il vient de l’observation : dans le logiciel, une annulation et une absence sont deux choses distinctes. L’annulation libère le créneau, l’absence le perd. Elles appellent des remèdes différents.

## 11. Cinq recommandations, chacune reliée à un indicateur

*90 mots, environ 42 s*

De là, cinq recommandations, chacune reliée à un indicateur qui en mesurera l’effet. Rappeler les patients dont le rendez-vous approche, d’abord dans les spécialités aux délais les plus longs : la fiche patient porte déjà des cases d’avertissement par SMS. Ouvrir une filière courte pour les deux niveaux de tri les moins graves. Relancer d’abord les créances les plus anciennes. Fiabiliser l’identité au moment même où le dossier est créé, avec la recherche par ressemblance que le logiciel propose déjà. Et ajouter le référentiel des médecins, qui débloquerait une rubrique nationale.

## 12. Bilan : une chaîne prête, des conditions pour passer au réel

*94 mots, environ 43 s*

Pour conclure. Ce qui est livré : une chaîne complète, automatisée et vérifiée, qui calcule dix des seize rubriques nationales et nomme le champ qui manque aux autres ; et un tableau de bord pensé pour le responsable du service. Pour passer aux données réelles, trois conditions : une convention d’accès aux données, que la confidentialité impose ; une extraction périodique depuis le logiciel ; et l’ajout des trois champs manquants. Ce stage m’a surtout appris qu’un champ renseigné n’est pas forcément un champ juste, et qu’il faut toujours séparer ce que l’on démontre de ce que l’on établit.

## 13. Merci de votre attention

*14 mots, environ 6 s*

Je vous remercie de votre attention. Je suis prêt à répondre à vos questions.

## A1. Sept couches, et aucune ne corrige la précédente

*Annexe : réponse courte à la question probable.*

Question probable : pourquoi tant de couches ? Chacune a un rôle unique. La couche source copie les fichiers avec leurs défauts, la couche intermédiaire type sans juger, la couche analytique modélise. Corriger à l’entrée effacerait ce qu’il faut mesurer ; corriger en sortie empêcherait de rejouer la chaîne. Le tableau de bord lit un instantané échangé en une transaction, parce qu’une reconstruction faisait disparaître les vues pendant environ 0,3 seconde.

## A2. Douze tâches quotidiennes, rejouables sans doublon

*Annexe : réponse courte à la question probable.*

Question probable : que se passe-t-il si un fichier arrive en retard ou faux ? Le chargement est idempotent : recharger une journée la remplace dans une seule transaction. Le rattrapage en découle : des journées manquantes se chargent dans n’importe quel ordre. Les dimensions passent avant les faits, parce qu’un fait se rattache à une version de dimension. La création du schéma reste hors du graphe quotidien, car elle supprime les tables.

## A3. Un schéma en étoile : six faits, six dimensions

*Annexe : réponse courte à la question probable.*

Question probable : pourquoi historiser le patient ? Pour qu’un passage de janvier reste rattaché à l’adresse connue en janvier, même si elle a été corrigée en mai. Seule la dimension patient garde ses versions ; trois contrôles vérifient qu’elles se suivent sans trou ni chevauchement. Quatre dimensions affichent leur code nu : inventer un libellé aurait présenté une hypothèse comme une donnée relevée.

## A4. Un score parfait, qui dépend en partie du jeu de données

*Annexe : réponse courte à la question probable.*

Question probable : un score de 100 %, n’est-ce pas suspect ? Si, et le rapport le dit. Le générateur recopie certains champs quand il crée un doublon : noms des parents, quartier, ville. Sans eux, la F-mesure bouge à peine, mais la marge entre vraies et fausses paires devient négative. Sur un fichier réel, il faudrait un échantillon annoté à la main pour mesurer précision et rappel. L’intérêt de la méthode est ailleurs : elle se dégrade peu à peu là où la comparaison exacte s’effondre, par exemple quand la pièce d’identité manque.

## A5. Sept phases, ordonnées par leurs dépendances

*Annexe : réponse courte à la question probable.*

Question probable : comment le travail a-t-il été organisé ? En sept phases nommées par ce qu’elles font. Les deux premières sont indépendantes ; la génération exige les deux, car la structure vient des écrans et les valeurs des sources. Une relecture critique non prévue a coûté du temps mais corrigé des défauts avant la remise. Et une erreur de cadrage a été corrigée : la presse annonçait 140 lits, le recueil du ministère en compte 40 fonctionnels. Tout a été recalculé depuis ces valeurs.

## A6. Sur 16 rubriques attendues, 10 sont calculables

*Annexe : réponse courte à la question probable.*

Question probable : que manque-t-il pour les six autres ? Trois sont bloquées par un champ absent du système : une table de structure pour les lits installés, un référentiel des médecins, un marqueur d’accouchement. Deux sont sans objet, l’hôpital n’ayant aucune activité chirurgicale. La dernière, les laboratoires, est calculable pour une partie seulement. Le référentiel des médecins vient en tête, car il porte le seul indicateur de productivité attendu.

## A7. Le volume des urgences est une hypothèse, sans effet sur les taux

*Annexe : réponse courte à la question probable.*

Question probable : d’où viennent les trente passages par jour ? C’est la seule valeur absolue qu’aucune source ne publie. La borne haute, 54, transpose un hôpital voisin, mais la même source dit que les urgences étudiées n’assuraient pas la garde. La borne basse, 14, repose sur deux ratios non sourcés. Trente est placé sous le milieu de la fourchette. Aucun taux ni délai n’en dépend, puisque numérateur et dénominateur bougent ensemble.

## A8. Chaque outil est retenu pour une propriété que la chaîne exerce

*Annexe : réponse courte à la question probable.*

Question probable : pourquoi un serveur PostgreSQL plutôt qu’un moteur embarqué, plus rapide sur ce volume ? Parce que plusieurs services partagent la base par le réseau et que le chargement écrit pendant que le tableau de bord lit : il faut des transactions concurrentes. Le choix ne tient donc pas à la performance.
