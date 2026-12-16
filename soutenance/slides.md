---
theme: default
title: Soutenance du stage d'application
info: Chaîne de données décisionnelle pour le Service d'Accueil et d'Admission, hôpital Sidi Saïd de Meknès
aspectRatio: 16/9
canvasWidth: 1280
colorSchema: light
fonts:
  sans: Inter Variable
  provider: none
transition: none
drawings:
  enabled: false
download: false
exportFilename: soutenance
htmlAttrs:
  lang: fr
layout: default
numero: false
---

<PageDeGarde />

<!--
Bonjour. Je vais vous présenter mon stage d’application, au Service d’Accueil et d’Admission de l’hôpital Sidi Saïd de Meknès : une chaîne de données qui transforme ce que le service saisit en indicateurs.
-->

---

# Le service d’accueil enregistre chaque patient, de son arrivée à sa facture

<Parcours />

<div class="mention-hopital etq"><ph-buildings class="i" /> Hôpital provincial · 40 lits fonctionnels, selon le recueil statistique 2024 du ministère</div>

<style>
.mention-hopital { margin-top: 26px; display: flex; align-items: center; gap: 10px; }
.mention-hopital .i { font-size: 22px; color: var(--accent); }
</style>

<!--
Commençons par le service lui-même. Le Service d’Accueil et d’Admission est la porte d’entrée administrative de l’hôpital. Un patient y arrive par deux voies : un rendez-vous, c’est la voie programmée, ou les urgences. Viennent ensuite une consultation ou un séjour, puis une facture. Si la facture reste impayée, elle devient une créance, et une créance appelle une relance. À chacun de ces moments, un agent du service saisit une information dans le logiciel. C’est un hôpital provincial, avec quarante lits en service. Retenez ceci : toute l’activité laisse une trace ici. La question est de savoir ce qu’on peut en tirer.
-->

---

# Le service doit produire des statistiques, mais deux obstacles l’en empêchent

<div class="devoir schema">
  <div class="d"><ph-scroll class="i" /><div><div class="t">Mission 5 : établir les statistiques</div><div class="etq">règlement intérieur des hôpitaux, article 35</div></div></div>
  <div class="d"><ph-list-numbers class="i" /><div><div class="t">16 rubriques attendues</div><div class="etq">nomenclature statistique nationale</div></div></div>
</div>

<div class="obstacles schema">
  <div class="carte o">
    <ph-lock-key class="i" />
    <div><div class="t">Données de santé confidentielles</div><div class="etq">aucune donnée réelle accessible, même anonymisée</div></div>
  </div>
  <div class="carte o">
    <ph-question class="i" />
    <div><div class="t">Aucune structure de données publiée</div><div class="etq">l’outil de statistiques du logiciel n’a pas été observé</div></div>
  </div>
</div>

<div class="problematique">
  <div class="kicker">Problématique</div>
  <p>À partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs que la réglementation attend ?</p>
</div>

<style>
.devoir { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-bottom: 22px; }
.devoir .d { display: flex; gap: 14px; align-items: center; }
.devoir .i { font-size: 34px; color: var(--accent); flex: none; }
.devoir .t, .obstacles .t { font-size: 23px; font-weight: 650; }
.obstacles { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-bottom: 26px; }
.obstacles .o { display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; }
.obstacles .i { font-size: 38px; color: var(--accent); flex: none; }
.problematique { border-left: 4px solid var(--accent); padding: 14px 22px; background: var(--accent-pale); border-radius: 0 10px 10px 0; }
.problematique p { font-size: 25px; font-weight: 600; line-height: 1.35; }
</style>

<!--
Ce service a justement une obligation. Le règlement intérieur des hôpitaux lui confie, parmi ses neuf missions, celle d’établir les statistiques. Et la nomenclature nationale attend de chaque établissement seize rubriques précises : admissions, durée de séjour, passages aux urgences. Deux obstacles se sont présentés. D’abord, les données de santé sont confidentielles : aucune donnée réelle ne pouvait sortir de l’hôpital, même anonymisée. Ensuite, l’éditeur du logiciel ne publie aucune structure de données, et le profil réservé aux statistiques demande une habilitation que je n’avais pas. D’où la question de mon travail : à partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs attendus ? Voyons comment je l’ai abordée.
-->

---

# La démarche : observer, reproduire, construire, vérifier

<Demarche />

<div class="etq phases-note"><ph-calendar-blank class="i" /> 7 phases, de juillet à août 2026 · détail en annexe</div>

<style>
.phases-note { margin-top: 40px; display: flex; align-items: center; gap: 10px; }
.phases-note .i { font-size: 22px; color: var(--accent); }
</style>

<!--
J’ai procédé en quatre temps. Observer d’abord : le 28 juillet, sur un poste du service, j’ai relevé quatre écrans, champ par champ, soit 143 éléments. Reproduire ensuite : à partir de cette structure, j’ai écrit un programme qui génère deux ans et demi d’activité, 912 jours. Construire : une chaîne de traitement qui tourne chaque jour, en douze tâches. Enfin vérifier et restituer : chaque indicateur est contrôlé avant d’être affiché sur un tableau de bord, qui en compte quarante. L’ordre compte : j’ai commencé par le service et non par la technique, pour que le modèle colle à ce qui est réellement saisi. Le détail des sept phases est en annexe.
-->

---

# Les données sont générées, mais leur structure vient du terrain

<Provenance />

<div class="appuis">
  <div><ph-book-open class="i" /><p>Volumes calés sur le recueil statistique 2024 du ministère.</p></div>
  <div><ph-bug class="i" /><p>Défauts ajoutés exprès, doublons et champs vides : la bonne réponse est connue, la chaîne peut être évaluée.</p></div>
</div>

<style>
.appuis { margin-top: 40px; display: flex; flex-direction: column; gap: 14px; }
.appuis div { display: flex; gap: 14px; align-items: center; }
.appuis .i { font-size: 30px; color: var(--accent); flex: none; }
</style>

<!--
Une question vient naturellement : si les données sont inventées, que valent-elles ? Leur structure vient du terrain. Sur 175 colonnes, près de la moitié ont été vues à l’écran, 41 % viennent d’un document, et 13 % seulement sont supposées. Pour les valeurs, c’est l’inverse : très peu sont observées, la plupart sont des hypothèses, et je le dis clairement. Les volumes, eux, sont calés sur le recueil statistique 2024 du ministère, où l’hôpital figure avec ses quarante lits et ses 1 197 admissions. Enfin, j’ai ajouté exprès des défauts : des doublons, des champs vides, des dates fausses. Comme je les connais, je peux vérifier si la chaîne les retrouve. C’est tout l’intérêt.
-->

---
clicks: 5
---

# Chaque jour, la chaîne transforme des fichiers bruts en indicateurs fiables

<Chaine />

<!--
Voici le cœur du travail. Imaginez un centre de tri du courrier. Chaque matin, les fichiers de la veille arrivent : c’est Recevoir.

[click] Puis je contrôle chaque ligne : une date impossible, un âge incohérent, et la ligne est mise de côté avec son motif, comme une lettre mal adressée qu’on range à part. Rien n’est corrigé en silence. Sur toute la période, 106 lignes ont été mises de côté, sur plus de 346 000.

[click] Ensuite j’organise : passages, rendez-vous, factures sont rangés avec leur contexte, prêts à être comptés. C’est un schéma en étoile : l’événement au centre et, autour, qui, quand, où.

[click] Puis je relie : je retrouve les dossiers qui appartiennent à une même personne. J’y reviens dans un instant.

[click] Enfin j’affiche, sur un tableau de bord.

[click] Tout cela s’exécute automatiquement, chaque jour. Si un fichier est rechargé, la journée est remplacée, jamais comptée deux fois. Les outils sont en bas, en petit : des outils libres et standards.
-->

---
clicks: 2
---

# Une même personne peut avoir plusieurs dossiers

<Doublons />

<!--
Pourquoi relier les dossiers ? Parce qu’une même personne peut en avoir plusieurs. Voici deux fiches fictives : même nom, même date de naissance, même téléphone, mais le prénom est écrit autrement et la pièce d’identité manque d’un côté. Pour un agent, c’est la même personne. Pour une comparaison exacte, ce sont deux inconnus.

[click] Comparer toutes les fiches deux à deux ferait plus de 333 millions de paires. Je ne compare que celles qui se ressemblent déjà : environ cinq mille.

[click] La comparaison exacte obtient un score de 91 %. La méthode probabiliste additionne les indices, comme un facteur qui reconnaît une adresse mal écrite : elle retrouve les 991 doublons, sans aucune erreur. Attention : c’est démontré sur mes données, pas sur des données réelles.
-->

---

# Chaque indicateur est vérifié avant d’être affiché

<Verification />

<!--
Un chiffre affiché doit être juste. Exemple : le taux de rotation des lits a longtemps affiché 74,5. Un contrôle indépendant, qui confronte la page aux valeurs publiées, a révélé l’écart : un facteur 2,5, exactement la durée de la période en années. La page n’annualisait pas. Une fois corrigé, il vaut 29,8, pour 29,9 publié. Aujourd’hui, les quatre indicateurs réglementaires restent à moins de 3 % des valeurs publiées. Je reste honnête sur leur portée : mes volumes sont calés sur cette même publication, donc l’accord prouve que le calcul est juste, pas que l’hôpital fonctionne ainsi. Au total, 80 fichiers de contrôle surveillent la chaîne.
-->

---
clicks: 2
---

# Le tableau de bord répond à une question de gestion en trois écrans

<Scenario />

<!--
Comment le responsable du service s’en sert-il ? Prenons une vraie question : faut-il ouvrir des créneaux de rendez-vous ? Il ouvre d’abord la page Activité, qui montre si l’activité programmée monte ou baisse sur la période choisie. La barre latérale sépare le pilotage du service de l’évaluation de la chaîne.

[click] Il passe ensuite à la page Rendez-vous : délai d’obtention et taux d’absence, par spécialité. Un délai qui s’allonge avec peu d’absences appelle des créneaux en plus. Des absences nombreuses appellent d’abord un rappel des patients. Cette capture porte sur le premier semestre 2025.

[click] Enfin, la page Données lui permet d’extraire la sélection, pour appuyer sa décision. Le tableau de bord compte neuf pages et quarante indicateurs, chacun avec sa définition et la décision qu’il sert.
-->

---

# Ce que la chaîne permet de mesurer

<div class="tuiles-tete"><Etat etat="genere" texte="Illustratif — données générées" /></div>

<div class="tuiles schema">
  <div class="carte tuile">
    <div class="tt"><ph-calendar-check class="i" /> <span>Délai d’obtention d’un rendez&#8209;vous</span></div>
    <div class="duo">
      <div><div class="v chiffre">43 j</div><div class="etq">ophtalmologie</div></div>
      <div><div class="v chiffre leger">5 j</div><div class="etq">médecine générale</div></div>
    </div>
    <div class="etq bas">délai médian</div>
  </div>
  <div class="carte tuile">
    <div class="tt"><ph-first-aid-kit class="i" /> Urgences</div>
    <div class="duo">
      <div><div class="v chiffre">30</div><div class="etq">passages par jour</div></div>
      <div><div class="v chiffre leger">62,7 %</div><div class="etq">aux 2 niveaux de tri les moins graves</div></div>
    </div>
  </div>
  <div class="carte tuile">
    <div class="tt"><ph-coins class="i" /> Recouvrement des créances</div>
    <div class="v chiffre">21,6 %</div>
    <div class="etq">du montant des créances recouvré</div>
  </div>
</div>

<div class="bande-verte">
  <Etat etat="observe" />
  <p>Une annulation n’est pas une absence : deux informations distinctes dans le logiciel.</p>
</div>

<style>
.tuiles-tete { margin: -14px 0 16px; }
.tuiles { display: grid; grid-template-columns: 1.15fr 1.15fr 0.9fr; gap: 22px; }
.tuile { padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; }
.tuile .tt { display: flex; align-items: flex-start; gap: 10px; font-size: 20px; font-weight: 650; min-height: 54px; line-height: 1.3; }
.tuile .tt .i { margin-top: 1px; }
.tuile .i { font-size: 26px; color: var(--accent); flex: none; }
.tuile .duo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.tuile .v { font-size: 48px; font-weight: 750; line-height: 1.05; color: var(--accent); }
.tuile .v.leger { color: var(--encre); }
.tuile .bas { margin-top: auto; }
.bande-verte { margin-top: 26px; display: flex; align-items: center; gap: 18px; padding: 16px 20px; border-radius: 10px; background: var(--vert-pale); border-left: 5px solid var(--vert); }
.bande-verte p { font-size: 23px; font-weight: 600; }
</style>

<!--
Que permet de mesurer cette chaîne ? Trois exemples, illustratifs, car les données sont générées. Le délai d’obtention d’un rendez-vous : en médiane, 43 jours en ophtalmologie contre 5 en médecine générale. Les urgences : trente passages par jour, dont près des deux tiers relèvent des deux niveaux de tri les moins graves. Le recouvrement : à peine plus d’un cinquième du montant des créances est recouvré, alors que 84 % du montant facturé est encaissé : un taux se lit toujours avec sa population. Ces chiffres montrent que la chaîne sait calculer, pas ce que vit l’hôpital. Un seul résultat porte sur le service réel, et il vient de l’observation : dans le logiciel, une annulation et une absence sont deux choses distinctes. L’annulation libère le créneau, l’absence le perd. Elles appellent des remèdes différents.
-->

---

# Cinq recommandations, chacune reliée à un indicateur

<div class="recos schema">
  <div class="r"><ph-phone-call class="i" /><p>Rappeler les patients aux délais longs</p><span class="etq">délai et absences, par spécialité</span></div>
  <div class="r"><ph-arrows-split class="i" /><p>Filière courte pour les urgences peu graves</p><span class="etq">délai de prise en charge, par niveau de tri</span></div>
  <div class="r"><ph-receipt class="i" /><p>Relancer d’abord les créances anciennes</p><span class="etq">taux de recouvrement, ancienneté du restant dû</span></div>
  <div class="r"><ph-identification-card class="i" /><p>Fiabiliser l’identité dès la création</p><span class="etq">doublons détectés, champs renseignés</span></div>
  <div class="r"><ph-stethoscope class="i" /><p>Ajouter le référentiel des médecins</p><span class="etq">débloque la rubrique « consultations par médecin »</span></div>
</div>

<style>
.recos { display: flex; flex-direction: column; }
.recos .r { display: grid; grid-template-columns: 48px 1fr 470px; align-items: center; gap: 16px; padding: 15px 0; border-bottom: 1px solid var(--gris-filet); }
.recos .r:first-child { border-top: 1px solid var(--gris-filet); }
.recos .i { font-size: 32px; color: var(--accent); }
.recos p { font-size: 24px; font-weight: 600; }
.recos .etq { display: flex; align-items: center; }
.recos .etq::before { content: '→'; margin-right: 10px; color: var(--accent); }
</style>

<!--
De là, cinq recommandations, chacune reliée à un indicateur qui en mesurera l’effet. Rappeler les patients dont le rendez-vous approche, d’abord dans les spécialités aux délais les plus longs : la fiche patient porte déjà des cases d’avertissement par SMS. Ouvrir une filière courte pour les deux niveaux de tri les moins graves. Relancer d’abord les créances les plus anciennes. Fiabiliser l’identité au moment même où le dossier est créé, avec la recherche par ressemblance que le logiciel propose déjà. Et ajouter le référentiel des médecins, qui débloquerait une rubrique nationale.
-->

---

# Bilan : une chaîne prête, des conditions pour passer au réel

<div class="bilan schema">
  <div class="colonne">
    <div class="kicker">Livré</div>
    <div class="l"><ph-check-circle class="i" /><p>Chaîne complète, automatisée et vérifiée</p></div>
    <div class="l"><ph-check-circle class="i" /><p><strong>10 des 16</strong> rubriques nationales calculables</p></div>
    <div class="l"><ph-check-circle class="i" /><p>Tableau de bord pour le responsable</p></div>
  </div>
  <div class="colonne droite">
    <div class="kicker">Pour passer au réel</div>
    <div class="l"><ph-handshake class="i" /><p>Convention d’accès aux données</p></div>
    <div class="l"><ph-arrows-clockwise class="i" /><p>Extraction périodique des données</p></div>
    <div class="l"><ph-plus-square class="i" /><p>Ajout des 3 champs manquants</p></div>
  </div>
</div>

<style>
.bilan { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; margin-top: 10px; }
.bilan .colonne { display: flex; flex-direction: column; gap: 22px; padding: 26px 28px; border-radius: 12px; border: 1.5px solid var(--gris-filet); }
.bilan .droite { background: var(--gris-fond); }
.bilan .l { display: flex; align-items: center; gap: 16px; }
.bilan .i { font-size: 34px; color: var(--accent); flex: none; }
.bilan p { font-size: 24px; }
</style>

<!--
Pour conclure. Ce qui est livré : une chaîne complète, automatisée et vérifiée, qui calcule dix des seize rubriques nationales et nomme le champ qui manque aux autres ; et un tableau de bord pensé pour le responsable du service. Pour passer aux données réelles, trois conditions : une convention d’accès aux données, que la confidentialité impose ; une extraction périodique depuis le logiciel ; et l’ajout des trois champs manquants. Ce stage m’a surtout appris qu’un champ renseigné n’est pas forcément un champ juste, et qu’il faut toujours séparer ce que l’on démontre de ce que l’on établit.
-->

---
numero: false
---

<Merci />

<!--
Je vous remercie de votre attention. Je suis prêt à répondre à vos questions.
-->

---
annexe: A1
class: annexe
---

<div class="kicker">Annexe A1 · Architecture</div>

# Sept couches, et aucune ne corrige la précédente

<Architecture />

<!--
Question probable : pourquoi tant de couches ? Chacune a un rôle unique. La couche source copie les fichiers avec leurs défauts, la couche intermédiaire type sans juger, la couche analytique modélise. Corriger à l’entrée effacerait ce qu’il faut mesurer ; corriger en sortie empêcherait de rejouer la chaîne. Le tableau de bord lit un instantané échangé en une transaction, parce qu’une reconstruction faisait disparaître les vues pendant environ 0,3 seconde.
-->

---
annexe: A2
class: annexe
---

<div class="kicker">Annexe A2 · Orchestration</div>

# Douze tâches quotidiennes, rejouables sans doublon

<Taches />

<!--
Question probable : que se passe-t-il si un fichier arrive en retard ou faux ? Le chargement est idempotent : recharger une journée la remplace dans une seule transaction. Le rattrapage en découle : des journées manquantes se chargent dans n’importe quel ordre. Les dimensions passent avant les faits, parce qu’un fait se rattache à une version de dimension. La création du schéma reste hors du graphe quotidien, car elle supprime les tables.
-->

---
annexe: A3
class: annexe
---

<div class="kicker">Annexe A3 · Modèle analytique</div>

# Un schéma en étoile : six faits, six dimensions

<Etoile />

<!--
Question probable : pourquoi historiser le patient ? Pour qu’un passage de janvier reste rattaché à l’adresse connue en janvier, même si elle a été corrigée en mai. Seule la dimension patient garde ses versions ; trois contrôles vérifient qu’elles se suivent sans trou ni chevauchement. Quatre dimensions affichent leur code nu : inventer un libellé aurait présenté une hypothèse comme une donnée relevée.
-->

---
annexe: A4
class: annexe
---

<div class="kicker">Annexe A4 · Rapprochement d’identités</div>

# Un score parfait, qui dépend en partie du jeu de données

<div class="a4">
  <div class="faits-cles">
    <p><strong>Blocage</strong> <span class="etq">: 4 règles retiennent 5 014 paires sur 333 891 561 ; la meilleure union de 3 règles en produisait 80 fois plus.</span></p>
    <p><strong>Modèle</strong> <span class="etq">: 12 comparaisons de champs, poids estimés sans aucun couple étiqueté.</span></p>
    <p><strong>Seuil 0,5</strong> <span class="etq">: précision 1, rappel 1, F-mesure 1 sur les 991 paires présentes.</span></p>
    <p><strong>61 seuils sur 74</strong> <span class="etq">donnent la même F-mesure de 1 : le seuil ne fait presque rien.</span></p>
    <p><strong>Collision exacte</strong> <span class="etq">: F-mesure 0,9077.</span></p>
  </div>
  <div class="tables">
    <div class="etq tt">Rappel de la collision exacte, par variation injectée</div>
    <table>
      <thead><tr><th>Variation</th><th class="n">Paires</th><th class="n">Retrouvées</th><th class="n">Rappel</th></tr></thead>
      <tbody>
        <tr><td>téléphone différent</td><td class="n">254</td><td class="n">254</td><td class="n">1</td></tr>
        <tr><td>adresse mise à jour</td><td class="n">261</td><td class="n">260</td><td class="n">0,9962</td></tr>
        <tr><td>faute de frappe sur la date de naissance</td><td class="n">332</td><td class="n">282</td><td class="n">0,8494</td></tr>
        <tr><td>translittération du prénom</td><td class="n">148</td><td class="n">125</td><td class="n">0,8446</td></tr>
        <tr><td>prénom composé inversé</td><td class="n">243</td><td class="n">197</td><td class="n">0,8107</td></tr>
        <tr><td>pièce d’identité absente</td><td class="n">267</td><td class="n">146</td><td class="n">0,5468</td></tr>
      </tbody>
    </table>
    <div class="etq tt">Ablation des champs recopiés par le générateur</div>
    <table>
      <thead><tr><th>Variante</th><th class="n">Comparaisons</th><th class="n">F-mesure</th><th class="n">Marge</th></tr></thead>
      <tbody>
        <tr><td>modèle complet</td><td class="n">12</td><td class="n">1</td><td class="n">270,87</td></tr>
        <tr><td>sans les champs recopiés</td><td class="n">6</td><td class="n">0,9995</td><td class="n">−2,66</td></tr>
        <tr><td>les deux retraits cumulés</td><td class="n">6</td><td class="n">0,9985</td><td class="n">−9,57</td></tr>
      </tbody>
    </table>
  </div>
</div>

<style>
.a4 { display: grid; grid-template-columns: 400px 1fr; gap: 40px; }
.a4 .faits-cles { display: flex; flex-direction: column; gap: 12px; font-size: 18px; }
.a4 .tt { font-weight: 600; margin: 0 0 4px; }
.a4 table + .tt { margin-top: 16px; }
</style>

<!--
Question probable : un score de 100 %, n’est-ce pas suspect ? Si, et le rapport le dit. Le générateur recopie certains champs quand il crée un doublon : noms des parents, quartier, ville. Sans eux, la F-mesure bouge à peine, mais la marge entre vraies et fausses paires devient négative. Sur un fichier réel, il faudrait un échantillon annoté à la main pour mesurer précision et rappel. L’intérêt de la méthode est ailleurs : elle se dégrade peu à peu là où la comparaison exacte s’effondre, par exemple quand la pièce d’identité manque.
-->

---
annexe: A5
class: annexe
---

<div class="kicker">Annexe A5 · Méthodologie</div>

# Sept phases, ordonnées par leurs dépendances

<Phases />

<!--
Question probable : comment le travail a-t-il été organisé ? En sept phases nommées par ce qu’elles font. Les deux premières sont indépendantes ; la génération exige les deux, car la structure vient des écrans et les valeurs des sources. Une relecture critique non prévue a coûté du temps mais corrigé des défauts avant la remise. Et une erreur de cadrage a été corrigée : la presse annonçait 140 lits, le recueil du ministère en compte 40 fonctionnels. Tout a été recalculé depuis ces valeurs.
-->

---
annexe: A6
class: annexe
---

<div class="kicker">Annexe A6 · Nomenclature nationale</div>

# Sur 16 rubriques attendues, 10 sont calculables

<div class="a6">
  <table>
    <thead><tr><th>Rubrique attendue</th><th>État</th></tr></thead>
    <tbody>
      <tr><td>Capacité litière existante</td><td>non calculable — manque une table de structure (lits installés)</td></tr>
      <tr><td>Capacité litière fonctionnelle</td><td>calculable</td></tr>
      <tr><td>Admissions</td><td>calculable</td></tr>
      <tr><td>Journées d’hospitalisation</td><td>calculable</td></tr>
      <tr><td>Taux d’occupation moyen</td><td>calculable</td></tr>
      <tr><td>Durée moyenne de séjour</td><td>calculable</td></tr>
      <tr><td>Taux de rotation</td><td>calculable</td></tr>
      <tr><td>Intervalle de rotation</td><td>calculable</td></tr>
      <tr><td>Consultations spécialisées externes</td><td>calculable</td></tr>
      <tr><td>Consultations par médecin</td><td>non calculable — manque un référentiel des médecins</td></tr>
      <tr><td>Passages aux urgences</td><td>calculable</td></tr>
      <tr><td>Accouchements</td><td>non calculable — manque un marqueur d’accouchement</td></tr>
      <tr><td>Taux de césarienne</td><td>sans objet pour ce site</td></tr>
      <tr><td>Interventions chirurgicales</td><td>sans objet pour ce site</td></tr>
      <tr><td>Activité des laboratoires</td><td>mixte : calculable pour trois catégories, le total et les prélèvements</td></tr>
      <tr><td>Activité d’imagerie</td><td>calculable</td></tr>
    </tbody>
  </table>
  <div class="synthese">
    <div><span class="n chiffre">10</span><span class="etq">calculables</span></div>
    <div><span class="n chiffre">3</span><span class="etq">non calculables, chacune faute d’un champ</span></div>
    <div><span class="n chiffre">2</span><span class="etq">sans objet : aucune activité chirurgicale</span></div>
    <div><span class="n chiffre">1</span><span class="etq">mixte : les laboratoires</span></div>
  </div>
</div>

<style>
.a6 { display: grid; grid-template-columns: 1fr 300px; gap: 40px; }
.a6 td, .a6 th { padding-top: 3px !important; padding-bottom: 3px !important; font-size: 16px; }
.a6 .synthese { display: flex; flex-direction: column; gap: 18px; }
.a6 .synthese div { display: flex; align-items: baseline; gap: 14px; }
.a6 .synthese .n { font-size: 40px; font-weight: 750; color: var(--accent); width: 60px; text-align: right; flex: none; }
</style>

<!--
Question probable : que manque-t-il pour les six autres ? Trois sont bloquées par un champ absent du système : une table de structure pour les lits installés, un référentiel des médecins, un marqueur d’accouchement. Deux sont sans objet, l’hôpital n’ayant aucune activité chirurgicale. La dernière, les laboratoires, est calculable pour une partie seulement. Le référentiel des médecins vient en tête, car il porte le seul indicateur de productivité attendu.
-->

---
annexe: A7
class: annexe
---

<div class="kicker">Annexe A7 · Analyse de sensibilité</div>

# Le volume des urgences est une hypothèse, sans effet sur les taux

<Sensibilite />

<!--
Question probable : d’où viennent les trente passages par jour ? C’est la seule valeur absolue qu’aucune source ne publie. La borne haute, 54, transpose un hôpital voisin, mais la même source dit que les urgences étudiées n’assuraient pas la garde. La borne basse, 14, repose sur deux ratios non sourcés. Trente est placé sous le milieu de la fourchette. Aucun taux ni délai n’en dépend, puisque numérateur et dénominateur bougent ensemble.
-->

---
annexe: A8
class: annexe
---

<div class="kicker">Annexe A8 · Outils</div>

# Chaque outil est retenu pour une propriété que la chaîne exerce

<table class="a8">
  <thead><tr><th>Outil</th><th>Ce que le projet en fait</th><th>Motif du choix</th></tr></thead>
  <tbody>
    <tr><td>Python, uv</td><td>génère et charge les données, sert le tableau de bord</td><td>un seul langage, un environnement reproductible</td></tr>
    <tr><td>Faker, pandas, Arrow</td><td>produisent le jeu de données et l’écrivent en fichiers</td><td>des valeurs plausibles sans donnée réelle</td></tr>
    <tr><td>PostgreSQL</td><td>porte toutes les couches et l’instantané</td><td>plusieurs services partagent la base ; le chargement écrit pendant la lecture</td></tr>
    <tr><td>dbt</td><td>type, modélise et teste chaque couche, en SQL</td><td>des transformations testées couche par couche</td></tr>
    <tr><td>Splink, DuckDB</td><td>prédit les paires de fiches d’une même personne</td><td>retrouve aussi les fiches qui diffèrent ; tables de travail hors du serveur</td></tr>
    <tr><td>Apache Airflow</td><td>lance chaque jour les 12 tâches dans l’ordre</td><td>les tâches s’exécutent dans l’environnement du projet</td></tr>
    <tr><td>Streamlit</td><td>sert les 9 pages du tableau de bord</td><td>lit un schéma dédié, remplacé en une transaction</td></tr>
    <tr><td>Docker Compose</td><td>démarre la base, l’orchestrateur et le tableau de bord</td><td>la même base sur le poste et en intégration continue</td></tr>
    <tr><td>pytest, Ruff, SQLFluff</td><td>exécutent les contrôles et bloquent les écarts de forme</td><td>un défaut arrêté avant la publication</td></tr>
    <tr><td>LaTeX, pgfplots</td><td>composent le rapport depuis le registre des chiffres</td><td>un document recomposé à l’identique</td></tr>
  </tbody>
</table>

<style>
.a8 td:first-child { font-weight: 600; white-space: nowrap; }
.a8 td, .a8 th { font-size: 17px; padding-top: 4px !important; padding-bottom: 4px !important; }
</style>

<!--
Question probable : pourquoi un serveur PostgreSQL plutôt qu’un moteur embarqué, plus rapide sur ce volume ? Parce que plusieurs services partagent la base par le réseau et que le chargement écrit pendant que le tableau de bord lit : il faut des transactions concurrentes. Le choix ne tient donc pas à la performance.
-->
