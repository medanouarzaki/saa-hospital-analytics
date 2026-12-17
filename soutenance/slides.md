---
theme: default
title: Soutenance du stage d’application
info: Chaîne de données décisionnelle pour le Service d’Accueil et d’Admission, hôpital Sidi Saïd de Meknès
aspectRatio: 16/9
canvasWidth: 1280
colorSchema: light
fonts:
  sans: Fira Sans
  mono: Fira Mono
  provider: none
transition: fade
drawings:
  enabled: false
download: false
exportFilename: soutenance
htmlAttrs:
  lang: fr
layout: default
chrome: false
---

<PageDeGarde />

<!--
Bonjour. Je vais vous présenter mon stage d’application, réalisé cet été au Service d’Accueil et d’Admission de l’hôpital Sidi Saïd de Meknès. Son sujet : une chaîne de données décisionnelle.
-->

---
chrome: false
---

# Plan

<ol class="plan">
  <li><span class="n">1</span>Contexte</li>
  <li><span class="n">2</span>Problématique et objectifs</li>
  <li><span class="n">3</span>Démarche</li>
  <li><span class="n">4</span>Réalisation</li>
  <li><span class="n">5</span>Résultats</li>
  <li><span class="n">6</span>Conclusion et perspectives</li>
</ol>

<style>
.plan { list-style: none; margin: auto; padding: 0 0 0 36px; display: flex; flex-direction: column; gap: 24px; border-left: 2px solid var(--vert); }
.plan li { display: flex; align-items: baseline; gap: 28px; font-size: 32px; line-height: 1.2; }
.plan .n { width: 32px; text-align: right; font-weight: 600; color: var(--vert); font-variant-numeric: tabular-nums; }
</style>

<!--
Je suivrai six parties : le contexte, la problématique et mes objectifs, la démarche, la réalisation technique, les résultats, et pour finir le bilan et les perspectives.
-->

---
partie: 1
---

# L’organisme d’accueil

<div class="corps deux-col c3">
  <Organigramme />
  <dl class="faits">
    <dt>Hôpital provincial</dt><dd>région Fès-Meknès</dd>
    <dt>40 lits fonctionnels</dt><dd>recueil statistique 2024 du ministère</dd>
    <dt>Rénové en 2019</dt><dd>avec la création d’un pôle Mère-Enfant</dd>
    <dt>Aucune activité chirurgicale</dt><dd>aucune intervention au recueil statistique</dd>
  </dl>
</div>

<style>
.c3 { display: grid; grid-template-columns: 700px 1fr; gap: 56px; align-items: center; }
.faits { margin: 0; }
.faits dt { font-size: 26px; font-weight: 600; padding-top: 14px; border-top: 1px solid var(--filet); }
.faits dt:first-child { border-top: none; padding-top: 0; }
.faits dd { margin: 2px 0 14px; font-size: 20px; color: var(--gris); }
</style>

<!--
Commençons par le contexte. L’hôpital Sidi Saïd est un hôpital provincial de la région Fès-Meknès. Il dépend du centre hospitalier préfectoral Mohammed V. Le recueil statistique du ministère lui attribue quarante lits fonctionnels en 2024. Il n’a aucune activité chirurgicale. Mon stage s’est déroulé dans son Service d’Accueil et d’Admission.
-->

---
partie: 1
---

# Le Service d’Accueil et d’Admission

<div class="corps c4">
  <div>
    <div class="st">Ses 9 missions <span class="legende">(règlement intérieur, article 35)</span></div>
    <ol class="missions">
      <li>Accueil et orientation des patients</li>
      <li>Admissions, sorties et rendez-vous</li>
      <li>Effectifs et mouvements des patients</li>
      <li>Actes médicaux légaux et morgue</li>
      <li class="m">Statistiques et information hospitalière</li>
      <li class="m">Facturation des prestations</li>
      <li>Communication interne et externe</li>
      <li>Assistance sociale aux patients</li>
      <li>Archives et dossiers des patients</li>
    </ol>
  </div>
  <div>
    <div class="st">Son logiciel, Hosix.NET <span class="legende">(5 profils)</span></div>
    <ul class="profils">
      <li class="obs"><span class="mono">MSM - GESTION DE RDV</span><span class="vert">observé au poste, le 28 juillet 2026</span></li>
      <li><span class="mono">MSM - FACTURATION SAA</span></li>
      <li><span class="mono">MSM - RECOUVREMENT</span></li>
      <li><span class="mono">MSM - URGENCE</span></li>
      <li><span class="mono">MSM RAPPORTS ET STATISTIQUES</span><span class="brique">non observé</span></li>
    </ul>
    <p class="legende">Les autres profils exigent des habilitations qu’un stagiaire ne reçoit pas.</p>
  </div>
</div>

<style>
.c4 { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-content: center; }
.c4 .st { font-size: 26px; font-weight: 600; margin-bottom: 14px; }
.missions { margin: 0; padding-left: 34px; font-size: 24px; line-height: 1.32; }
.missions li::marker { color: var(--gris); font-variant-numeric: tabular-nums; }
.missions li.m { color: var(--vert); font-weight: 600; }
.missions li.m::marker { color: var(--vert); }
.profils { list-style: none; margin: 0 0 16px; padding: 0; }
.profils li { display: flex; flex-direction: column; padding: 6px 0 6px 16px; border-left: 3px solid var(--filet); margin-bottom: 6px; }
.profils li.obs { border-left-color: var(--vert); }
.profils .mono { font-size: 21px; }
.profils li span:not(.mono) { font-size: 18px; }
</style>

<!--
Le règlement intérieur lui fixe neuf missions. Deux m’intéressent : la cinquième, établir les statistiques, et la sixième, la facturation, car c’est là que naît la donnée. Le service travaille sur le logiciel Hosix.NET, découpé en cinq profils. Comme stagiaire, je n’avais accès qu’à un seul : la gestion des rendez-vous. C’est celui que j’ai observé au poste, le 28 juillet.
-->

---
partie: 2
clicks: 2
---

# Le besoin et la contrainte

<div class="corps c5">
  <div v-click class="rang">
    <div class="lib vert">Le besoin</div>
    <div>
      <p>Un tableau de bord, demandé par le cahier de charges.</p>
      <p class="legende">Mission 5 du service : établir les statistiques. La nomenclature nationale attend 16 rubriques.</p>
    </div>
  </div>
  <div v-click class="rang">
    <div class="lib brique">Aucune donnée réelle</div>
    <div>
      <p>Les données de santé sont confidentielles.</p>
      <p class="legende">Aucun extrait ne peut sortir de l’hôpital, même anonymisé.</p>
    </div>
  </div>
</div>

<style>
.c5 { display: flex; flex-direction: column; justify-content: center; }
.c5 .rang { display: grid; grid-template-columns: 330px 1fr; gap: 32px; padding: 44px 0; border-top: 1px solid var(--filet); }
.c5 .rang:last-child { border-bottom: 1px solid var(--filet); }
.c5 .lib { font-size: 26px; font-weight: 600; }
.c5 p { font-size: 28px; }
.c5 p.legende { font-size: 20px; margin-top: 6px; }
</style>

<!--
Ce contexte crée un besoin, et une contrainte forte.

[click] Le besoin : le cahier de charges demande un tableau de bord. Le service doit établir les statistiques, et la nomenclature nationale attend seize rubriques.

[click] La contrainte : les données de santé sont confidentielles. Aucune donnée réelle ne pouvait sortir de l’hôpital, même anonymisée.
Il fallait donc construire la chaîne sans aucune donnée réelle. Plutôt que d’attendre un accès qui ne viendrait pas pendant le stage, j’ai choisi de générer un jeu de données réaliste, en gardant la structure vue à l’écran. C’est ce choix qui guide la suite.
-->

---
partie: 2
---

# Problématique et objectifs

<div class="corps c6">
  <p class="question">À partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs que la réglementation attend&#8239;?</p>
  <ol class="objectifs">
    <li>Documenter la source : relever chaque champ vu à l’écran.</li>
    <li>Construire la chaîne : des fichiers bruts aux tables d’analyse.</li>
    <li>Restituer : un tableau de bord pour le responsable du service.</li>
    <li>Dire, pour chaque résultat, ce qu’il prouve et ce qu’il ne prouve pas.</li>
  </ol>
</div>

<style>
.c6 { justify-content: space-evenly; }
.c6 .question { font-size: 30px; font-weight: 600; text-align: center; line-height: 1.35; padding: 22px 60px; border-top: 2px solid var(--vert); border-bottom: 2px solid var(--vert); text-wrap: balance; }
.objectifs { margin: 0; padding-left: 40px; font-size: 25px; line-height: 1.6; }
.objectifs li::marker { color: var(--vert); font-weight: 600; }
</style>

<!--
D’où ma question : à partir des seules données que le service saisit, une chaîne de traitement peut-elle produire les indicateurs que la réglementation attend ? Pour y répondre, je me suis fixé quatre objectifs : documenter la source, construire la chaîne, restituer les résultats, et dire honnêtement ce que chaque résultat prouve. Le plus souvent, avec des données générées, il prouve seulement que le calcul est juste.
-->

---
partie: 3
---

# Planification

<div class="corps c7">
  <Gantt />
  <p class="phrase">Le travail a commencé par le service, et non par la technique.</p>
</div>

<style>
.c7 { justify-content: center; gap: 26px; }
.c7 .phrase { font-size: 24px; }
</style>

<!--
Voici comment le temps s’est réparti, sur les semaines 30 à 36. J’ai commencé par le service, pas par la technique : comprendre et relever les écrans, avec l’observation au poste le 28 juillet. Les autres phases se sont ensuite menées en parallèle, de la semaine 32 à la 34. Chaque phase est nommée par ce qu’elle produit, et ses dépendances comptent plus que son ordre. Et je le reconnais : la rédaction aurait dû être répartie sur tout le projet.
-->

---
partie: 3
---

# Des données générées, mais fondées

<div class="corps c8">
  <Provenance />
  <p class="lecture">La structure vient surtout du terrain ; les valeurs, surtout d’hypothèses.</p>
  <div class="appuis">
    <p>Les volumes sont calés sur le recueil statistique 2024 du ministère.</p>
    <p>Des défauts sont ajoutés exprès, doublons et champs vides : la bonne réponse est connue, la chaîne peut être évaluée.</p>
  </div>
</div>

<style>
.c8 { justify-content: center; gap: 26px; }
.c8 .lecture { font-size: 26px; font-weight: 600; }
.c8 .appuis { border-top: 1px solid var(--filet); padding-top: 18px; display: flex; flex-direction: column; gap: 8px; }
.c8 .appuis p { font-size: 24px; }
</style>

<!--
Sans données réelles, j’ai donc généré un jeu de données. Sa structure vient du terrain : près de la moitié des colonnes viennent de l’écran, et 41 % viennent d’un document. Les valeurs, elles, sont surtout des hypothèses, et je l’assume. Les volumes sont calés sur le recueil 2024 du ministère. Enfin, j’ai ajouté exprès des défauts, comme des doublons. Je connais donc la bonne réponse, et je peux vérifier si la chaîne la retrouve.
-->

---
partie: 4
clicks: 5
---

# Architecture de la chaîne

<div class="corps"><Chaine /></div>

<!--
Passons à la réalisation. Imaginez un centre de tri du courrier. Chaque jour, les fichiers extraits arrivent : c’est recevoir.

[click] Un chargeur écrit en Python les dépose dans une base PostgreSQL. Chaque ligne y est contrôlée : une date impossible, et la ligne part en quarantaine avec son motif, comme une lettre mal adressée qu’on range à part. Rien n’est corrigé en silence.

[click] Ensuite, les modèles dbt organisent les données : d’abord une couche propre, puis un schéma en étoile, chaque événement au centre et son contexte autour.

[click] Puis la chaîne relie les dossiers d’une même personne, avec Splink, sur DuckDB.

[click] Enfin, Streamlit affiche le tableau de bord.

[click] Le tout est orchestré par Airflow, en douze tâches, chaque jour, dans des conteneurs Docker. Si un fichier est rechargé, la journée est remplacée, jamais comptée deux fois. Chaque outil a été choisi pour une propriété dont la chaîne a besoin.
-->

---
partie: 4
clicks: 3
---

# Les doublons d’identité

<div class="corps"><Doublons /></div>

<!--
Arrêtons-nous sur l’étape relier.

[click] Voici la fiche d’un patient fictif.

[click] Et voici une deuxième fiche, pour la même personne. C’est comme deux dossiers papier de la même personne, rangés dans deux tiroirs différents : même nom, même date de naissance, même téléphone, mais le prénom est écrit autrement et la pièce d’identité manque. Pour un agent, c’est évident. Pour une comparaison exacte, ce sont deux inconnus.

[click] Sur les 991 doublons ajoutés à mon jeu, la comparaison exacte obtient 91 %. La méthode probabiliste, qui additionne les indices champ par champ, atteint 100 %, sans fusion à tort. Pour rester rapide, elle ne compare que 5 014 paires, au lieu de 333 millions. Attention : c’est démontré sur mes données générées.
-->

---
partie: 4
---

# La vérification des indicateurs

<div class="corps"><Verification /></div>

<!--
Un indicateur doit aussi être juste. Un exemple : le taux de rotation des lits a longtemps affiché 74,5. Un contrôle indépendant l’a confronté aux valeurs publiées par le ministère. L’écart valait 2,5, exactement la durée de la période en années : la page n’annualisait pas. Une fois corrigé, il vaut 29,8, pour 29,9 publié. Aujourd’hui, les quatre indicateurs réglementaires sont à moins de 3 % des valeurs publiées. Mais je reste prudent : mes volumes sont calés sur cette même publication. L’accord prouve que le calcul est juste, pas que l’hôpital fonctionne ainsi.
-->

---
partie: 5
clicks: 2
---

# Le tableau de bord

<div class="corps c12">
  <Scenario />
  <p class="discret">9 pages, 40 indicateurs, chacun avec sa définition et la décision qu’il sert.</p>
</div>

<style>
.c12 { gap: 10px; }
.c12 .discret { font-size: 18px; color: var(--gris); border-top: 1px solid var(--filet); padding-top: 8px; }
</style>

<!--
Venons-en aux résultats, en commençant par l’outil. Le tableau de bord sert le responsable du service. Prenons une vraie question : faut-il ouvrir des créneaux de rendez-vous ? Il ouvre d’abord la page Activité, pour voir si l’activité programmée monte sur la période.

[click] Puis la page Rendez-vous, où il lit le délai d’obtention et les absences, par spécialité.

[click] Enfin, la page Données, pour extraire la sélection et appuyer sa décision. Le tableau de bord compte neuf pages et quarante indicateurs, chacun avec sa définition et la décision qu’il sert. Voyons maintenant ce qu’il montre.
-->

---
partie: 5
clicks: 1
---

# Résultats : les rendez-vous

<div class="corps res">
  <div class="cols">
    <div>
      <div class="st">Délai médian d’obtention</div>
      <BarresH :max="43" :items="[
        { label: 'Ophtalmologie', valeur: 43, texte: '43 j', cle: true },
        { label: 'Cardiologie', valeur: 29, texte: '29 j' },
        { label: 'Gynéco-obstétrique', valeur: 28, texte: '28 j' },
        { label: 'Dermatologie', valeur: 24, texte: '24 j' },
        { label: 'Médecine interne', valeur: 20, texte: '20 j' },
        { label: 'ORL', valeur: 18, texte: '18 j' },
        { label: 'Pédiatrie', valeur: 14, texte: '14 j' },
        { label: 'Médecine générale', valeur: 5, texte: '5 j', cle: true },
      ]" />
      <p class="lecture">En ophtalmologie, le délai est 8,6 fois plus long qu’en médecine générale&#8239;: c’est là qu’agir en premier.</p>
    </div>
    <div v-click>
      <div class="st">Ce que deviennent les 14&#8239;169 rendez-vous</div>
      <BarresH :max="10280" :largeur="510" :col-label="160" :place-valeur="160" :items="[
        { label: 'Honorés', valeur: 10280, texte: '10 280 · 72,6 %', teinte: '#c4c4c4' },
        { label: 'Absents', valeur: 2496, texte: '2 496 · 17,6 %', cle: true, teinte: '#a63d2a' },
        { label: 'Annulés', valeur: 961, texte: '961 · 6,8 %', cle: true, teinte: '#3d4f63' },
        { label: 'Encore ouverts', valeur: 432, texte: '432 · 3,0 %', teinte: '#e6e6e6' },
      ]" />
      <p class="lecture">Annulé&#8239;: le rendez-vous est annulé à l’avance. Absent&#8239;: le patient ne vient pas.</p>
      <p class="lecture">Le logiciel les enregistre séparément (<span class="vert">observé au poste</span>)&#8239;: deux problèmes, deux actions.</p>
    </div>
  </div>
  <p class="note-gen">Données générées : ces chiffres montrent ce que la chaîne sait mesurer, pas l’activité réelle du service.</p>
</div>

<!--
Premier résultat : les rendez-vous. Le délai médian pour obtenir un rendez-vous varie fortement selon la spécialité : 43 jours en ophtalmologie, 5 en médecine générale, soit 8,6 fois plus. C’est là qu’il faut agir en premier.

[click] Que deviennent les 14 169 rendez-vous ? 10 280 sont honorés. Mais 2 496 patients ne se présentent pas, soit 17,6 %, et 961 rendez-vous sont annulés, 6,8 %. Or j’ai observé dans le logiciel que l’annulation et l’absence sont saisies séparément. Ce sont deux problèmes : une annulation laisse le temps de réaffecter le créneau, une absence le perd. D’où une action ciblée : rappeler les patients avant leur rendez-vous, d’abord là où l’attente est la plus longue.
-->

---
partie: 5
clicks: 1
---

# Résultats : urgences et facturation

<div class="corps res">
  <div class="cols">
    <div>
      <div class="st">Urgences par niveau de tri</div>
      <BarresH :max="41.3" :col-label="250" :epaisseur="40" :items="[
        { label: 'Niveau 1, le plus grave', valeur: 2.0, texte: '2,0 %' },
        { label: 'Niveau 2', valeur: 8.1, texte: '8,1 %' },
        { label: 'Niveau 3', valeur: 27.2, texte: '27,2 %' },
        { label: 'Niveau 4', valeur: 41.3, texte: '41,3 %', cle: true },
        { label: 'Niveau 5, le moins grave', valeur: 21.4, texte: '21,4 %', cle: true },
      ]" />
      <p class="lecture">62,7&#8239;% des passages relèvent des deux niveaux les moins graves.</p>
    </div>
    <div v-click>
      <div class="st">Créances non soldées : part du restant dû</div>
      <BarresH :max="56.3" :col-label="190" :largeur="500" :epaisseur="40" :items="[
        { label: 'moins de 6 mois', valeur: 20.5, texte: '20,5 %' },
        { label: '6 mois à 1 an', valeur: 23.2, texte: '23,2 %' },
        { label: 'plus d’un an', valeur: 56.3, texte: '56,3 %', cle: true },
      ]" />
      <p class="lecture">Plus de la moitié du restant dû a plus d’un an. Taux de recouvrement des créances&#8239;: 21,6&#8239;%.</p>
    </div>
  </div>
  <p class="note-gen">Données générées : ces chiffres montrent ce que la chaîne sait mesurer, pas l’activité réelle du service.</p>
</div>

<!--
Deuxième résultat : les urgences et la facturation. Aux urgences, les passages se répartissent en cinq niveaux de tri. Les deux niveaux les moins graves réunissent 62,7 % des passages : des venues qui relèvent d’une consultation ordinaire. Cela appelle une filière courte, séparée de la file principale.

[click] Côté facturation, je regarde les créances non soldées. 56,3 % du montant restant dû a plus d’un an, et le taux de recouvrement n’est que de 21,6 %. Plus une créance vieillit, moins elle se recouvre. L’action en découle : relancer d’abord les créances les plus anciennes.
-->

---
partie: 5
---

# Recommandations

<div class="corps c15r">
<table class="recos">
  <thead><tr><th>Constat</th><th>Action</th><th>Indicateur de suivi</th></tr></thead>
  <tbody>
    <tr><td>Délai de 43&#8239;j en ophtalmologie, 17,6&#8239;% d’absents</td><td>Rappeler les patients, d’abord aux délais longs</td><td>taux d’absence par spécialité</td></tr>
    <tr><td>62,7 % des passages aux urgences peu graves</td><td>Ouvrir une filière courte</td><td>délai de prise en charge par niveau de tri</td></tr>
    <tr><td>56,3 % du restant dû a plus d’un an</td><td>Relancer d’abord les créances anciennes</td><td>ancienneté du restant dû</td></tr>
    <tr><td>Une même personne, plusieurs dossiers</td><td>Fiabiliser l’identité dès la création</td><td>groupes de doublons</td></tr>
    <tr><td>3 rubriques nationales non calculables</td><td>Ajouter les champs manquants, d’abord le référentiel des médecins</td><td>rubrique « consultations par médecin »</td></tr>
  </tbody>
</table>
</div>

<style>
.c15r { justify-content: center; }
.recos { width: 100%; border-collapse: collapse; }
.recos th { text-align: left; font-size: 20px; font-weight: 400; color: var(--gris); padding: 0 20px 10px 0; border-bottom: 1.5px solid var(--encre); }
.recos td { font-size: 22px; padding: 14px 20px 14px 0; border-bottom: 1px solid var(--filet); vertical-align: top; color: var(--encre); }
.recos td:nth-child(1) { width: 33%; }
.recos td:nth-child(2) { width: 37%; font-weight: 600; }
</style>

<!--
Voici les cinq recommandations, chacune reliée à un constat et à un indicateur qui mesurera son effet. Rappeler les patients, d’abord aux délais longs. Ouvrir une filière courte pour les urgences peu graves. Relancer d’abord les créances anciennes. Fiabiliser l’identité dès la création du dossier, contre les doublons vus tout à l’heure. Et ajouter les champs manquants, en commençant par le référentiel des médecins. Branchés sur des données réelles, ces indicateurs mesureraient l’effet de chaque action.
-->

---
partie: 6
---

# Bilan et perspectives

<div class="corps c15">
  <div>
    <div class="st">Bilan</div>
    <p>Une chaîne complète, automatisée et vérifiée.</p>
    <p>10 des 16 rubriques nationales calculables.</p>
    <p>Un tableau de bord pour le responsable du service.</p>
  </div>
  <div>
    <div class="st">Perspectives</div>
    <p>Une convention d’accès aux données réelles.</p>
    <p>Une extraction périodique depuis le logiciel.</p>
    <p>L’ajout des 3 champs manquants.</p>
  </div>
</div>

<style>
.c15 { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, auto); column-gap: 72px; align-content: center; }
.c15 > div { display: grid; grid-row: span 4; grid-template-rows: subgrid; }
.c15 .st { font-size: 28px; font-weight: 600; color: var(--vert); padding-bottom: 12px; margin-bottom: 8px; border-bottom: 2px solid var(--vert); }
.c15 p { font-size: 26px; padding: 14px 0; border-bottom: 1px solid var(--filet); }
</style>

<!--
Pour conclure. Ce qui est livré : une chaîne complète, automatisée et vérifiée, dix des seize rubriques nationales calculables, et un tableau de bord pour le responsable. Pour passer aux données réelles, il faudrait trois choses : une convention d’accès aux données, une extraction périodique depuis le logiciel, et l’ajout des trois champs manquants. Ce stage m’a surtout appris qu’un champ renseigné n’est pas forcément un champ juste, et qu’il faut toujours séparer ce que l’on démontre de ce que l’on établit.
-->

---
chrome: false
---

<Merci />

<!--
Je vous remercie de votre attention. Je suis prêt à répondre à vos questions.
-->

---
annexe: A1
class: annexe
---

# Sept couches, et aucune ne corrige la précédente

<Architecture />

<!--
Question probable : pourquoi tant de couches ? Chacune a un rôle unique. La couche source copie les fichiers avec leurs défauts, la couche intermédiaire type sans juger, la couche analytique modélise. Corriger à l’entrée effacerait ce qu’il faut mesurer ; corriger en sortie empêcherait de rejouer la chaîne. Le tableau de bord lit un instantané échangé en une transaction, parce qu’une reconstruction faisait disparaître les vues pendant environ 0,3 seconde.
-->

---
annexe: A2
class: annexe
---

# Douze tâches quotidiennes, rejouables sans doublon

<Taches />

<!--
Question probable : que se passe-t-il si un fichier arrive en retard ou faux ? Le chargement est idempotent : recharger une journée la remplace dans une seule transaction. Le rattrapage en découle : des journées manquantes se chargent dans n’importe quel ordre. Les dimensions passent avant les faits, parce qu’un fait se rattache à une version de dimension. La création du schéma reste hors du graphe quotidien, car elle supprime les tables.
-->

---
annexe: A3
class: annexe
---

# Un schéma en étoile : six faits, six dimensions

<Etoile />

<!--
Question probable : pourquoi historiser le patient ? Pour qu’un passage de janvier reste rattaché à l’adresse connue en janvier, même si elle a été corrigée en mai. Seule la dimension patient garde ses versions ; trois contrôles vérifient qu’elles se suivent sans trou ni chevauchement. Quatre dimensions affichent leur code nu : inventer un libellé aurait présenté une hypothèse comme une donnée relevée.
-->

---
annexe: A4
class: annexe
---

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

# Sept phases, ordonnées par leurs dépendances

<Phases />

<!--
Question probable : comment le travail a-t-il été organisé ? En sept phases nommées par ce qu’elles font. Les deux premières sont indépendantes ; la génération exige les deux, car la structure vient des écrans et les valeurs des sources. Et une erreur de cadrage a été corrigée : la presse annonçait 140 lits, le recueil du ministère en compte 40 fonctionnels. Tout a été recalculé depuis ces valeurs.
-->

---
annexe: A6
class: annexe
---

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

# Le volume des urgences est une hypothèse, sans effet sur les taux

<Sensibilite />

<!--
Question probable : d’où viennent les trente passages par jour ? C’est la seule valeur absolue qu’aucune source ne publie. La borne haute, 54, transpose un hôpital voisin, mais la même source dit que les urgences étudiées n’assuraient pas la garde. La borne basse, 14, repose sur deux ratios non sourcés. Trente est placé sous le milieu de la fourchette. Aucun taux ni délai n’en dépend, puisque numérateur et dénominateur bougent ensemble.
-->

---
annexe: A8
class: annexe
---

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
