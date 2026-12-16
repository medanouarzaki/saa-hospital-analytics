<script setup lang="ts">
// Une capture du tableau de bord, recadrée sur la zone utile.
// `cadre` = [x, y, l, h] en fractions de l'image (0 à 1) ; la boîte prend le rapport du cadre.
const props = defineProps<{ src: string; largeurImg: number; hauteurImg: number; cadre: [number, number, number, number]; alt: string }>()
const [x, y, l, h] = props.cadre
const ratio = (l * props.largeurImg) / (h * props.hauteurImg)
</script>

<template>
  <div class="capture" :style="{ aspectRatio: String(ratio) }">
    <img
      :src="props.src"
      :alt="props.alt"
      :style="{ width: 100 / l + '%', left: (-x / l) * 100 + '%', top: (-y / h) * 100 + '%' }"
    />
  </div>
</template>

<style scoped>
.capture {
  position: relative;
  overflow: hidden;
  border: 1.5px solid var(--gris-filet);
  border-radius: 8px;
  background: #fff;
  width: 100%;
}
img {
  position: absolute;
  max-width: none;
}
</style>
