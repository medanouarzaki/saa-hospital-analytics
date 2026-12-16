<script setup lang="ts">
// Redessin simplifié de la figure 1.2 du rapport : deux voies d'entrée, puis une seule suite
// jusqu'à la relance. Positions fixes, en pixels du canevas, pour tenir la lisibilité.
const L = 182 // largeur d'une boîte
const H = 128 // hauteur d'une boîte
const xs = [0, 238, 476, 714, 952]
const yHaut = 0
const yBas = 192
const yMilieu = 96

const boites = [
  { x: xs[0], y: yHaut, icone: 'cal', titre: 'Rendez-vous', sous: 'programmée' },
  { x: xs[0], y: yBas, icone: 'urg', titre: 'Urgences', sous: 'non programmée' },
  { x: xs[1], y: yMilieu, icone: 'soin', titre: 'Consultation', sous: 'ou séjour' },
  { x: xs[2], y: yMilieu, icone: 'fac', titre: 'Facture', sous: 'après le soin' },
  { x: xs[3], y: yMilieu, icone: 'cre', titre: 'Créance', sous: 'si impayée' },
  { x: xs[4], y: yMilieu, icone: 'rel', titre: 'Relance', sous: 'pour recouvrer' },
]
const cy = (y: number) => y + H / 2
const fourche = (L + xs[1]) / 2
</script>

<template>
  <div class="parcours schema">
    <svg class="liens" width="1136" height="320" viewBox="0 0 1136 320">
      <defs>
        <marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#556070" />
        </marker>
      </defs>
      <path :d="`M${L},${cy(yHaut)} H${fourche} V${cy(yMilieu) - 10} H${xs[1] - 4}`" class="trait" marker-end="url(#fl)" />
      <path :d="`M${L},${cy(yBas)} H${fourche} V${cy(yMilieu) + 10} H${xs[1] - 4}`" class="trait" marker-end="url(#fl)" />
      <path v-for="i in 3" :key="i" :d="`M${xs[i] + L},${cy(yMilieu)} H${xs[i + 1] - 4}`" class="trait" marker-end="url(#fl)" />
    </svg>

    <div v-for="b in boites" :key="b.titre" class="boite carte" :style="{ left: b.x + 'px', top: b.y + 'px', width: L + 'px', height: H + 'px' }">
      <div class="tete">
        <ph-calendar-check v-if="b.icone === 'cal'" class="icone" />
        <ph-first-aid-kit v-else-if="b.icone === 'urg'" class="icone" />
        <ph-stethoscope v-else-if="b.icone === 'soin'" class="icone" />
        <ph-receipt v-else-if="b.icone === 'fac'" class="icone" />
        <ph-hourglass-medium v-else-if="b.icone === 'cre'" class="icone" />
        <ph-envelope-simple v-else class="icone" />
        <span class="titre">{{ b.titre }}</span>
      </div>
      <div class="etq">{{ b.sous }}</div>
    </div>

    <div class="saa">
      <ph-identification-badge class="i" />
      <span><strong>Service d’Accueil et d’Admission</strong> — chaque geste est saisi dans le logiciel du service</span>
    </div>
  </div>
</template>

<style scoped>
.parcours {
  position: relative;
  width: 1136px;
  height: 400px;
}
.liens {
  position: absolute;
  left: 0;
  top: 0;
}
.trait {
  fill: none;
  stroke: #556070;
  stroke-width: 2;
}
.boite {
  position: absolute;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  border-color: var(--accent-moyen);
}
.tete {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.tete .icone {
  font-size: 28px;
  flex: none;
}
.titre {
  font-size: 22px;
  font-weight: 650;
  white-space: nowrap;
}
.saa {
  position: absolute;
  left: 0;
  right: 0;
  top: 344px;
  height: 56px;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 22px;
  font-size: 20px;
}
.saa .i {
  font-size: 28px;
}
</style>
