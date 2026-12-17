<script setup lang="ts">
// Barres horizontales en SVG : gris moyen, valeurs clés en vert plein, étiquette au bout de la barre.
// `teinte` remplace la couleur de la barre (et, pour une valeur clé, celle du nom et de la valeur).
const props = defineProps<{
  items: { label: string; valeur: number; texte: string; cle?: boolean; teinte?: string }[]
  max: number
  largeur?: number
  colLabel?: number
  epaisseur?: number
  placeValeur?: number
}>()
const L = props.largeur ?? 580
const C = props.colLabel ?? 210
const H = props.epaisseur ?? 26 // hauteur d'une barre
const PAS = H + 11 + Math.round((H - 26) * 0.6) // pas vertical, élargi avec la barre
const zone = L - C - (props.placeValeur ?? 90) // place laissée à la valeur au bout de la barre
const w = (v: number) => (v / props.max) * zone
</script>

<template>
  <svg :viewBox="`0 0 ${L} ${props.items.length * PAS}`" :width="L" :height="props.items.length * PAS" class="barres">
    <g v-for="(it, i) in props.items" :key="it.label" :transform="`translate(0 ${i * PAS})`">
      <text :x="C - 12" :y="H / 2 + 7" class="lib" :class="{ cle: it.cle }" :style="it.teinte && it.cle ? { fill: it.teinte } : undefined">{{ it.label }}</text>
      <rect :x="C" y="0" :width="w(it.valeur)" :height="H" :class="it.cle ? 'b-cle' : 'b'" :style="it.teinte ? { fill: it.teinte } : undefined" />
      <text :x="C + w(it.valeur) + 10" :y="H / 2 + 7" class="val" :class="{ cle: it.cle }" :style="it.teinte && it.cle ? { fill: it.teinte } : undefined">{{ it.texte }}</text>
    </g>
  </svg>
</template>

<style scoped>
.barres {
  display: block;
  font-family: 'Fira Sans', sans-serif;
}
.lib {
  font-size: 20px;
  text-anchor: end;
  fill: #1a1a1a;
}
.val {
  font-size: 20px;
  fill: #1a1a1a;
  font-variant-numeric: tabular-nums;
}
.cle {
  font-weight: 600;
}
.val.cle {
  fill: var(--vert-fonce);
}
.b {
  fill: #9a9a9a;
}
.b-cle {
  fill: var(--vert);
}
</style>
