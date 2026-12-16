<script setup lang="ts">
// Tableau 4.2 du rapport : provenance de la structure (175 colonnes) et des valeurs (256 paramètres).
const barres = [
  { nom: 'Structure', detail: '175 colonnes', parts: [46.3, 41.1, 12.6] },
  { nom: 'Valeurs', detail: '256 paramètres', parts: [2.0, 20.3, 77.7] },
]
const classes = ['obs', 'doc', 'hyp']
const fmt = (v: number) => v.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %'
</script>

<template>
  <div class="prov">
    <div v-for="b in barres" :key="b.nom" class="rang">
      <div class="nom">
        <div class="t">{{ b.nom }}</div>
        <div class="legende">{{ b.detail }}</div>
      </div>
      <div class="barre">
        <div v-for="(p, i) in b.parts" :key="i" class="seg" :class="classes[i]" :style="{ width: p + '%' }">
          <span v-if="p >= 9" class="val chiffre">{{ fmt(p) }}</span>
        </div>
        <span v-if="b.parts[0] < 9" class="hors chiffre">{{ fmt(b.parts[0]) }}</span>
      </div>
    </div>
    <div class="cle legende">
      <span><i class="carre obs" /> <b>OBS</b> vu à l’écran</span>
      <span><i class="carre doc" /> <b>DOC</b> tiré d’un document</span>
      <span><i class="carre hyp" /> <b>HYP</b> posé par hypothèse</span>
    </div>
  </div>
</template>

<style scoped>
.prov {
  display: flex;
  flex-direction: column;
  gap: 44px;
}
.rang {
  display: grid;
  grid-template-columns: 190px 1fr;
  align-items: center;
  gap: 20px;
}
.t {
  font-size: 26px;
  font-weight: 600;
}
.barre {
  position: relative;
  display: flex;
  height: 58px;
}
.seg {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 2px solid #fff;
}
.seg:last-of-type {
  border-right: none;
}
.val {
  font-size: 24px;
  font-weight: 600;
}
.obs {
  background: var(--vert-fonce);
  color: #fff;
}
.doc {
  background: var(--vert);
  color: #fff;
}
.hyp {
  background: var(--vert-clair);
  color: var(--encre);
}
.hors {
  position: absolute;
  left: 0;
  top: -30px;
  font-size: 20px;
  font-weight: 600;
  color: var(--vert-fonce);
}
.cle {
  display: flex;
  gap: 40px;
  margin-left: 210px;
}
.cle span {
  display: flex;
  align-items: center;
  gap: 8px;
}
.carre {
  width: 18px;
  height: 18px;
  display: inline-block;
}
.carre.hyp {
  border: 1px solid var(--filet);
}
b {
  color: var(--encre);
}
</style>
