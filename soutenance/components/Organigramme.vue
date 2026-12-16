<script setup lang="ts">
// Figure 1.1 du rapport, redessinée : de la tutelle au service d'accueil et d'admission.
</script>

<template>
  <div class="orga">
    <div class="noeud">Centre hospitalier préfectoral Mohammed V<div class="legende">cinq structures</div></div>
    <div class="v" />
    <div class="noeud fort">Hôpital provincial Sidi Saïd</div>
    <div class="v" />
    <div class="branches">
      <div class="col">
        <div class="noeud">Département de médecine</div>
        <div class="v court" />
        <div class="noeud fin">Consultations externes</div>
      </div>
      <div class="col">
        <div class="noeud">Département mère-enfant</div>
      </div>
      <div class="col">
        <div class="noeud">Services médico-techniques</div>
        <div class="v court" />
        <div class="noeud saa">Service d’Accueil et d’Admission<div class="legende vert">lieu du stage</div></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orga {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 20px;
  line-height: 1.25;
}
.noeud {
  border: 1.5px solid var(--encre);
  border-radius: 2px;
  padding: 10px 16px;
  text-align: center;
  background: #fff;
}
.noeud.fort {
  font-weight: 600;
}
.noeud.fin {
  border-color: var(--gris-clair);
  color: var(--gris);
}
.noeud.saa {
  border: 2.5px solid var(--vert);
  font-weight: 600;
}
.v {
  width: 1.5px;
  height: 26px;
  background: var(--encre);
}
.v.court {
  height: 22px;
}
.branches {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  border-top: 1.5px solid var(--encre);
  padding-top: 22px;
  position: relative;
}
.col {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}
.col::before {
  content: '';
  position: absolute;
  top: -22px;
  left: 50%;
  width: 1.5px;
  height: 22px;
  background: var(--encre);
}
.branches::before,
.branches::after {
  content: '';
  position: absolute;
  top: -1.5px;
  width: calc(100% / 6);
  height: 1.5px;
  background: #fff;
}
.branches::before {
  left: 0;
}
.branches::after {
  right: 0;
}
.legende {
  font-weight: 400;
}
</style>
