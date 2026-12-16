<script setup lang="ts">
// Figure 5.2 et section 5.6 du rapport : les 12 tâches du traitement quotidien, dans l'ordre.
const taches = [
  ['vérifier la disponibilité de l’extraction', 'zone d’atterrissage'],
  ['charger la journée', 'chargeur'],
  ['contrôle de qualité : taux de rejet cumulé', 'base'],
  ['couche intermédiaire', 'transformation'],
  ['les dimensions', 'transformation'],
  ['puis les faits', 'transformation'],
  ['tests de la couche', 'transformation'],
  ['prédiction des paires', 'rapprochement'],
  ['regroupement et évaluation', 'rapprochement'],
  ['agrégats', 'transformation'],
  ['rafraîchir l’instantané', 'instantané'],
  ['exporter les fichiers de livraison', 'zone de livraison'],
]
</script>

<template>
  <div class="taches schema">
    <ol class="liste">
      <li v-for="(t, i) in taches" :key="i">
        <span class="n chiffre">{{ i + 1 }}</span>
        <span class="t">{{ t[0] }}</span>
        <span class="etq qui">{{ t[1] }}</span>
      </li>
    </ol>
    <div class="regles">
      <div class="regle">
        <div class="titre"><ph-arrow-counter-clockwise class="i" /> Idempotence</div>
        <p class="etq">Recharger le fichier du 12 mars supprime d’abord, dans la même transaction, tout ce qui porte cette date, puis insère. La journée est remplacée, jamais dédoublée.</p>
      </div>
      <div class="regle">
        <div class="titre"><ph-calendar-plus class="i" /> Rattrapage</div>
        <p class="etq">Les 12, 13 et 14 mars manquent : chargés dans n’importe quel ordre, ils donnent le même état final. Deux contrôles le vérifient.</p>
      </div>
      <div class="regle">
        <div class="titre"><ph-prohibit class="i" /> Seuil de blocage</div>
        <p class="etq">Un fichier est bloqué au-delà de 0,05 de lignes rejetées et d’au moins 2 rejets ; le cumul de la journée est comparé au même seuil.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.taches {
  width: 1136px;
  display: grid;
  grid-template-columns: 1fr 470px;
  gap: 44px;
}
.liste {
  list-style: none;
  margin: 0;
  padding: 0;
}
.liste li {
  display: grid;
  grid-template-columns: 36px 1fr auto;
  align-items: baseline;
  gap: 10px;
  padding: 4px 0;
  border-bottom: 1px solid var(--gris-filet);
}
.n {
  font-size: 18px;
  font-weight: 700;
  color: var(--accent);
  text-align: right;
}
.t {
  font-size: 18px;
}
.qui {
  font-size: 16px;
}
.regles {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.titre {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 650;
  margin-bottom: 4px;
}
.titre .i {
  color: var(--accent);
  font-size: 24px;
}
</style>
