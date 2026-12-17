<script setup lang="ts">
// § 8.3 du rapport : les 14 169 rendez-vous en quatre états.
// 10 280 honorés, 2 496 absences (17,6 %), 961 annulations (6,8 %), 432 encore ouverts.
// Toutes les étiquettes sur une même ligne au-dessus de la barre, chacune reliée à son segment par un
// trait vertical. Les deux petits segments sont placés aux deux bouts pour que les étiquettes tiennent.
// Pas de vert ici : le vert reste réservé aux valeurs clés.
const total = 14169
const L = 510
const segs = [
  { nom: 'annulés', n: 961, txt: '961 (6,8 %)', cls: 'annule', trait: 1, ancre: 'start' },
  { nom: 'absents', n: 2496, txt: '2 496 (17,6 %)', cls: 'absent', trait: 116, ancre: 'start' },
  { nom: 'honorés', n: 10280, txt: '10 280', cls: 'honore', trait: 258, ancre: 'start' },
  { nom: 'encore ouverts', n: 432, txt: '432', cls: 'ouvert', trait: L - 6, ancre: 'end' },
]
let x = 0
const pos = segs.map((s) => {
  const w = (s.n / total) * L
  const r = { ...s, x, w, t: s.trait }
  x += w
  return r
})
const Y = 64 // haut de la barre
const H = 48
</script>

<template>
  <svg :viewBox="`0 0 ${L} ${Y + H + 4}`" :width="L" :height="Y + H + 4" class="issues">
    <g v-for="s in pos" :key="s.nom">
      <rect :x="s.x" :y="Y" :width="s.w" :height="H" :class="s.cls" />
      <line :x1="s.t" :y1="Y - 2" :x2="s.t" :y2="Y - 46" class="tic" />
      <text :x="s.ancre === 'start' ? s.t + 6 : s.t - 6" :y="Y - 32" class="nom" :class="s.cls + '-t'" :text-anchor="s.ancre">{{ s.nom }}</text>
      <text :x="s.ancre === 'start' ? s.t + 6 : s.t - 6" :y="Y - 10" class="nb" :text-anchor="s.ancre">{{ s.txt }}</text>
    </g>
  </svg>
</template>

<style scoped>
.issues {
  display: block;
  font-family: 'Fira Sans', sans-serif;
  overflow: visible;
}
.annule {
  fill: #3d4f63;
}
.absent {
  fill: var(--brique);
}
.honore {
  fill: #c4c4c4;
}
.ouvert {
  fill: #e6e6e6;
}
.tic {
  stroke: #5c5c5c;
  stroke-width: 1;
}
.nom {
  font-size: 20px;
  font-weight: 600;
  fill: #1a1a1a;
}
.annule-t {
  fill: #3d4f63;
}
.absent-t {
  fill: var(--brique);
}
.nb {
  font-size: 20px;
  fill: #1a1a1a;
  font-variant-numeric: tabular-nums;
}
</style>
