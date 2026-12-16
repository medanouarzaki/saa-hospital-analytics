<script setup lang="ts">
// Tableau 4.2 du rapport : provenance de la structure (175 colonnes) et des valeurs (256 paramètres).
const barres = [
  { nom: 'Structure', detail: '175 colonnes', parts: [46.3, 41.1, 12.6] },
  { nom: 'Valeurs', detail: '256 paramètres', parts: [2.0, 20.3, 77.7] },
]
const classes = ['obs', 'doc', 'hyp']
const legende = [
  { code: 'OBS', texte: 'vu à l’écran' },
  { code: 'DOC', texte: 'tiré d’un document' },
  { code: 'HYP', texte: 'posé par hypothèse' },
]
const fmt = (v: number) => v.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %'
</script>

<template>
  <div class="prov schema">
    <div v-for="b in barres" :key="b.nom" class="rang">
      <div class="nom">
        <div class="t">{{ b.nom }}</div>
        <div class="etq">{{ b.detail }}</div>
      </div>
      <div class="barre">
        <div
          v-for="(p, i) in b.parts"
          :key="i"
          class="seg"
          :class="classes[i]"
          :style="{ width: p + '%' }"
        >
          <span v-if="p >= 9" class="val chiffre">{{ fmt(p) }}</span>
        </div>
        <span v-if="b.parts[0] < 9" class="hors chiffre">{{ fmt(b.parts[0]) }}</span>
      </div>
    </div>
    <div class="legende">
      <div v-for="(l, i) in legende" :key="l.code" class="cle">
        <span class="carre" :class="classes[i]" />
        <span><strong>{{ l.code }}</strong> <span class="etq">{{ l.texte }}</span></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prov {
  width: 1136px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.rang {
  display: grid;
  grid-template-columns: 170px 1fr;
  align-items: center;
  gap: 20px;
}
.nom .t {
  font-size: 24px;
  font-weight: 650;
}
.barre {
  position: relative;
  display: flex;
  height: 62px;
  border-radius: 6px;
  overflow: visible;
}
.seg {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 2px solid #fff;
}
.seg:first-child {
  border-radius: 6px 0 0 6px;
}
.seg:last-of-type {
  border-radius: 0 6px 6px 0;
  border-right: none;
}
.val {
  font-size: 22px;
  font-weight: 650;
}
.obs {
  background: var(--accent);
  color: #fff;
}
.doc {
  background: var(--accent-moyen);
  color: #fff;
}
.hyp {
  background: repeating-linear-gradient(135deg, #e7ebf0 0 10px, #dde2e9 10px 20px);
  color: var(--encre);
}
.hors {
  position: absolute;
  left: 2.0%;
  top: -30px;
  font-size: 18px;
  font-weight: 650;
  color: var(--accent);
}
.legende {
  display: flex;
  gap: 40px;
  margin-left: 190px;
  font-size: 18px;
}
.cle {
  display: flex;
  align-items: center;
  gap: 10px;
}
.carre {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  display: inline-block;
}
</style>
