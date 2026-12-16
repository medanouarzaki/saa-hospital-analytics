<script setup lang="ts">
// Tableau 8.1 du rapport : délai médian d'obtention par spécialité, en jours (rendez-vous honorés à
// délai strictement positif, ensemble). Barres triées ; les deux extrêmes annotés.
const donnees = [
  ['Ophtalmologie', 43],
  ['Cardiologie', 29],
  ['Gynéco-obstétrique', 28],
  ['Dermatologie', 24],
  ['Médecine interne', 20],
  ['Oto-rhino-laryngologie', 18],
  ['Pédiatrie', 14],
  ['Médecine générale', 5],
] as [string, number][]
const max = 45
</script>

<template>
  <div class="delais">
    <div v-for="([nom, v], i) in donnees" :key="nom" class="ligne">
      <span class="nom">{{ nom }}</span>
      <span class="piste">
        <span class="barre" :class="{ extreme: i === 0 || i === donnees.length - 1 }" :style="{ width: (v / max) * 100 + '%' }" />
        <span class="val chiffre" :class="{ fort: i === 0 || i === donnees.length - 1 }" :style="{ left: `calc(${(v / max) * 100}% + 10px)` }">{{ v }}&#8239;j</span>
      </span>
    </div>
    <div class="legende axe">délai médian d’obtention d’un rendez-vous, en jours</div>
  </div>
</template>

<style scoped>
.delais {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ligne {
  display: grid;
  grid-template-columns: 290px 1fr;
  align-items: center;
  height: 32px;
}
.nom {
  font-size: 21px;
  text-align: right;
  padding-right: 16px;
}
.piste {
  position: relative;
  height: 22px;
  margin-right: 70px;
}
.barre {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: var(--vert-clair);
  border: 1px solid var(--vert);
}
.barre.extreme {
  background: var(--vert);
}
.val {
  position: absolute;
  top: -3px;
  font-size: 20px;
  white-space: nowrap;
}
.val.fort {
  font-weight: 600;
  font-size: 22px;
}
.axe {
  margin-left: 290px;
  margin-top: 4px;
}
</style>
