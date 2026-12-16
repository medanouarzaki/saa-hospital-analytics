<script setup lang="ts">
// § 8.3 du rapport : les 14 169 rendez-vous en quatre états.
// 10 280 honorés, 2 496 absences (17,6 %), 961 annulations (6,8 %), 432 encore ouverts.
const total = 14169
const L = 540
const segs = [
  { nom: 'honorés', n: 10280, txt: '10 280', cls: 'gris', haut: true },
  { nom: 'absents', n: 2496, txt: '2 496 (17,6 %)', cls: 'brique', haut: false },
  { nom: 'annulés', n: 961, txt: '961 (6,8 %)', cls: 'vert', haut: true },
  { nom: 'encore ouverts', n: 432, txt: '432', cls: 'clair', haut: false },
]
let x = 0
const pos = segs.map((s) => {
  const w = (s.n / total) * L
  const r = { ...s, x, w, c: x + w / 2 }
  x += w
  return r
})
const Y = 66 // haut de la barre
const H = 48
</script>

<template>
  <svg :viewBox="`0 0 ${L + 20} 240`" :width="L + 20" height="240" class="issues">
    <g v-for="s in pos" :key="s.nom">
      <rect :x="s.x" :y="Y" :width="s.w" :height="H" :class="s.cls" />
      <template v-if="s.haut">
        <line :x1="s.c" :y1="Y - 4" :x2="s.c" :y2="Y - 16" class="tic" />
        <text :x="s.nom === 'honorés' ? s.c : Math.min(s.c, L - 10)" :y="Y - 42" class="nom" :class="s.cls + '-t'" text-anchor="middle">{{ s.nom }}</text>
        <text :x="s.nom === 'honorés' ? s.c : Math.min(s.c, L - 10)" :y="Y - 21" class="nb" text-anchor="middle">{{ s.txt }}</text>
      </template>
      <template v-else>
        <line :x1="s.c" :y1="Y + H + 4" :x2="s.c" :y2="Y + H + (s.nom === 'absents' ? 16 : 72)" class="tic" />
        <text :x="s.nom === 'absents' ? s.c : L + 18" :y="Y + H + (s.nom === 'absents' ? 38 : 94)" class="nom" :class="s.cls + '-t'" :text-anchor="s.nom === 'absents' ? 'middle' : 'end'">{{ s.nom }}</text>
        <text :x="s.nom === 'absents' ? s.c : L + 18" :y="Y + H + (s.nom === 'absents' ? 60 : 116)" class="nb" :text-anchor="s.nom === 'absents' ? 'middle' : 'end'">{{ s.txt }}</text>
      </template>
    </g>
  </svg>
</template>

<style scoped>
.issues {
  display: block;
  font-family: 'Fira Sans', sans-serif;
  overflow: visible;
}
.gris {
  fill: #9a9a9a;
}
.brique {
  fill: var(--brique);
}
.vert {
  fill: var(--vert-fonce);
}
.clair {
  fill: #d4d4d4;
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
.brique-t {
  fill: var(--brique);
}
.vert-t {
  fill: var(--vert-fonce);
}
.clair-t {
  fill: #5c5c5c;
  font-weight: 400;
}
.nb {
  font-size: 20px;
  fill: #1a1a1a;
  font-variant-numeric: tabular-nums;
}
</style>
