# Script de la soutenance

Texte des notes du présentateur, diapositive par diapositive.
Total des diapositives 1 à 16 : 1265 mots (environ 9.7 minutes).


## 1. Soutenance du stage d’application

*29 mots, environ 13 s*

Bonjour. Je vais vous présenter mon stage d’application, réalisé cet été au Service d’Accueil et d’Admission de l’hôpital Sidi Saïd de Meknès. Son sujet : une chaîne de données décisionnelle.

## 2. Plan

*26 mots, environ 12 s*

Je suivrai six parties : le contexte, la problématique et mes objectifs, la démarche, la réalisation technique, les résultats, et pour finir le bilan et les perspectives.

## 3. L’organisme d’accueil

*69 mots, environ 32 s*

Commençons par le contexte. L’hôpital Sidi Saïd est un hôpital provincial de la région Fès-Meknès. Il dépend du centre hospitalier préfectoral Mohammed V, dont il est l’une des cinq structures. Le recueil statistique du ministère lui attribue quarante lits fonctionnels en 2024. Il a été rénové en 2019 et n’a aucune activité chirurgicale. Mon stage s’est déroulé dans un service que tout patient traverse : le Service d’Accueil et d’Admission.

## 4. Le Service d’Accueil et d’Admission

*84 mots, environ 39 s*

Ce service a neuf missions, fixées par l’article 35 du règlement intérieur des hôpitaux. Deux m’intéressent : la cinquième, établir les statistiques, et la sixième, la facturation, car c’est là que naît la donnée. Le service travaille sur le logiciel Hosix.NET, découpé en cinq profils. Comme stagiaire, je n’avais accès qu’à un seul : la gestion des rendez-vous. C’est celui que j’ai observé au poste, le 28 juillet, champ par champ. Les quatre autres profils, dont celui des statistiques, sont restés hors de ma portée.

## 5. Besoin et contraintes

*83 mots, environ 38 s*

Ce contexte crée un besoin, et deux contraintes.

Le besoin : le cahier de charges demande un tableau de bord. Le service doit établir les statistiques, et la nomenclature nationale attend seize rubriques.

Première contrainte : les données de santé sont confidentielles. Aucune donnée réelle ne pouvait sortir de l’hôpital, même anonymisée.

Deuxième contrainte : l’éditeur ne publie aucune structure de données, et le profil consacré aux statistiques demande une habilitation que je n’avais pas. Il fallait donc travailler sans données, et sans plan des données.

## 6. Problématique et objectifs

*65 mots, environ 30 s*

D’où ma question : à partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs que la réglementation attend ? Pour y répondre, je me suis fixé quatre objectifs : documenter la source, construire la chaîne, restituer les résultats, et dire honnêtement ce que chaque résultat prouve. Le plus souvent, avec des données générées, il prouve seulement que le calcul est juste.

## 7. Planification

*93 mots, environ 43 s*

Voici comment le temps s’est réparti, sur les semaines 30 à 36. J’ai commencé par le service, pas par la technique : comprendre et relever les écrans, avec l’observation au poste le 28 juillet. Les autres phases se sont ensuite menées en parallèle, de la semaine 32 à la 34. Une relecture critique, que je n’avais pas prévue, s’est intercalée entre la construction et la rédaction. Elle a coûté du temps, mais elle a corrigé des erreurs avant la remise. Et je le reconnais : la rédaction aurait dû être répartie sur tout le projet.

## 8. Des données générées, mais fondées

*91 mots, environ 42 s*

Sans données réelles, j’ai donc généré un jeu de données. Mais il n’est pas inventé au hasard. Sa structure vient du terrain : près de la moitié des colonnes ont été vues à l’écran, et 41 % viennent d’un document. Les valeurs, elles, sont surtout des hypothèses, et je l’assume. Les volumes sont calés sur le recueil 2024 du ministère : quarante lits, 1 197 admissions. Enfin, j’ai ajouté exprès des défauts, comme des doublons ou des champs vides. Je connais donc la bonne réponse, et je peux vérifier si la chaîne la retrouve.

## 9. Architecture de la chaîne

*146 mots, environ 67 s*

Passons à la réalisation. Imaginez un centre de tri du courrier. Chaque jour, les fichiers extraits arrivent : c’est recevoir.

Un chargeur écrit en Python les dépose dans une base PostgreSQL. Chaque ligne y est contrôlée : une date impossible, et la ligne part en quarantaine avec son motif, comme une lettre mal adressée qu’on range à part. Rien n’est corrigé en silence.

Ensuite, les modèles dbt organisent les données : d’abord une couche propre, puis un schéma en étoile, chaque événement au centre et son contexte autour.

Puis la chaîne relie les dossiers d’une même personne, avec Splink, sur DuckDB.

Enfin, Streamlit affiche le tableau de bord.

Le tout est orchestré par Airflow, en douze tâches, chaque jour, dans des conteneurs Docker. Si un fichier est rechargé, la journée est remplacée, jamais comptée deux fois. Chaque outil a été choisi pour une propriété dont la chaîne a besoin.

## 10. Les doublons d’identité

*116 mots, environ 54 s*

Arrêtons-nous sur l’étape relier.

Voici la fiche d’un patient fictif.

Et voici une deuxième fiche, pour la même personne. C’est comme deux dossiers papier de la même personne, rangés dans deux tiroirs différents : même nom, même date de naissance, même téléphone, mais le prénom est écrit autrement et la pièce d’identité manque. Pour un agent, c’est évident. Pour une comparaison exacte, ce sont deux inconnus.

Sur les 991 doublons ajoutés à mon jeu, la comparaison exacte obtient 91 %. La méthode probabiliste, qui additionne les indices champ par champ, atteint 100 %, sans fusion à tort. Pour rester rapide, elle ne compare que 5 014 paires, au lieu de 333 millions. Attention : c’est démontré sur mes données générées.

## 11. La vérification des indicateurs

*94 mots, environ 43 s*

Un indicateur doit aussi être juste. Un exemple : le taux de rotation des lits a longtemps affiché 74,5. Un contrôle indépendant l’a confronté aux valeurs publiées par le ministère. L’écart valait 2,5, exactement la durée de la période en années : la page n’annualisait pas. Une fois corrigé, il vaut 29,8, pour 29,9 publié. Aujourd’hui, les quatre indicateurs réglementaires sont à moins de 3 % des valeurs publiées. Mais je reste prudent : mes volumes sont calés sur cette même publication. L’accord prouve que le calcul est juste, pas que l’hôpital fonctionne ainsi.

## 12. Le tableau de bord

*94 mots, environ 43 s*

Venons-en aux résultats. Le tableau de bord sert le responsable du service. Prenons une vraie question : faut-il ouvrir des créneaux de rendez-vous ? Il ouvre d’abord la page Activité, pour voir si l’activité programmée monte.

Puis la page Rendez-vous, que vous voyez ici : délai d’obtention et taux d’absence, par spécialité. Un délai long avec peu d’absences appelle des créneaux. Beaucoup d’absences appellent d’abord un rappel des patients. Cette capture porte sur le premier semestre 2025.

Enfin, la page Données lui permet d’extraire la sélection. Au total, neuf pages et quarante indicateurs, chacun avec sa définition.

## 13. L’analyse de l’activité

*101 mots, environ 47 s*

Que permet de mesurer la chaîne ? Un exemple : le délai médian pour obtenir un rendez-vous. Il va de 5 jours en médecine générale à 43 jours en ophtalmologie. Mais attention : ces chiffres viennent de mes données générées. Ils montrent ce que la chaîne sait mesurer, pas ce que vit l’hôpital. Un seul résultat porte sur le service réel, et il vient de l’observation : dans le logiciel, une annulation n’est pas une absence. L’annulation laisse le temps de réaffecter le créneau, l’absence le perd. Les deux appellent donc des remèdes différents : un rappel pour les absences, une réaffectation rapide pour les annulations.

## 14. Recommandations

*80 mots, environ 37 s*

De là, cinq recommandations, chacune suivie par un indicateur. Rappeler les patients, d’abord dans les spécialités aux délais les plus longs. Ouvrir une filière courte pour les urgences les moins graves. Relancer d’abord les créances les plus anciennes. Fiabiliser l’identité dès la création du dossier, avec la recherche par ressemblance que le logiciel propose déjà. Et ajouter le référentiel des médecins, qui débloquerait une rubrique nationale. Une fois branchés sur des données réelles, ces indicateurs mesureraient l’effet de chaque action.

## 15. Bilan et perspectives

*80 mots, environ 37 s*

Pour conclure. Ce qui est livré : une chaîne complète, automatisée et vérifiée, dix des seize rubriques nationales calculables, et un tableau de bord pour le responsable. Pour passer aux données réelles, il faudrait trois choses : une convention d’accès aux données, une extraction périodique depuis le logiciel, et l’ajout des trois champs manquants. Ce stage m’a surtout appris qu’un champ renseigné n’est pas forcément un champ juste, et qu’il faut toujours séparer ce que l’on démontre de ce que l’on établit.

## 16. Merci de votre attention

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
