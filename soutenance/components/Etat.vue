<script setup lang="ts">
// Les deux seuls états de la présentation, toujours écrits en toutes lettres.
const props = defineProps<{ etat: 'observe' | 'genere'; texte?: string }>()
const libelles = {
  observe: 'Établi par observation',
  genere: 'Démontré sur données générées',
}
</script>

<template>
  <span class="etat" :class="props.etat">
    <ph-eye v-if="props.etat === 'observe'" class="i" />
    <ph-flask v-else class="i" />
    {{ props.texte ?? libelles[props.etat] }}
  </span>
</template>

<style scoped>
.etat {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 17px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1.5px solid currentColor;
  white-space: nowrap;
}
.i {
  font-size: 19px;
}
.observe {
  color: var(--vert);
  background: var(--vert-pale);
}
.genere {
  color: var(--orange);
  background: var(--orange-pale);
}
</style>
