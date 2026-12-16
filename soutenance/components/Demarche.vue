<script setup lang="ts">
const temps = [
  { verbe: 'Observer', ligne: 'relever les écrans au poste', chiffre: '4 écrans', detail: '143 éléments relevés' },
  { verbe: 'Reproduire', ligne: 'générer des données réalistes', chiffre: '912 jours', detail: 'de données générées' },
  { verbe: 'Construire', ligne: 'une chaîne de traitement', chiffre: '12 tâches', detail: 'enchaînées chaque jour' },
  { verbe: 'Vérifier et restituer', ligne: 'contrôler, puis afficher', chiffre: '40 indicateurs', detail: 'sur un tableau de bord' },
]
</script>

<template>
  <div class="frise schema">
    <div class="axe" />
    <div v-for="(t, i) in temps" :key="t.verbe" class="temps">
      <div class="pastille">
        <ph-eye v-if="i === 0" />
        <ph-copy-simple v-else-if="i === 1" />
        <ph-gear-six v-else-if="i === 2" />
        <ph-seal-check v-else />
      </div>
      <div class="verbe">{{ t.verbe }}</div>
      <div class="etq ligne">{{ t.ligne }}</div>
      <div class="cle">
        <div class="chiffre">{{ t.chiffre }}</div>
        <div class="etq">{{ t.detail }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.frise {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  width: 1136px;
}
.axe {
  position: absolute;
  left: 40px;
  right: 40px;
  top: 40px;
  height: 2px;
  background: var(--gris-filet);
}
.temps {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.pastille {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--accent);
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 38px;
  margin-bottom: 18px;
}
.verbe {
  font-size: 26px;
  font-weight: 680;
  margin-bottom: 4px;
}
.ligne {
  min-height: 46px;
}
.cle {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 3px solid var(--accent);
  width: 100%;
}
.cle .chiffre {
  font-size: 34px;
  font-weight: 700;
  color: var(--accent);
  line-height: 1.1;
}
</style>
