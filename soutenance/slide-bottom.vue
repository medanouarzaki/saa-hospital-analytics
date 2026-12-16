<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Numéro discret en bas à droite. La page de garde et la page de remerciement n'en portent pas ;
// une annexe affiche son repère (A1, A2…) au lieu d'un numéro.
const { $page, $frontmatter } = useSlideContext()
const repere = computed(() => {
  const fm = ($frontmatter as any) ?? {}
  if (fm.numero === false) return ''
  if (fm.annexe) return fm.annexe
  return String($page.value)
})
</script>

<template>
  <div v-if="repere" class="numero">{{ repere }}</div>
</template>

<style scoped>
.numero {
  position: absolute;
  right: 40px;
  bottom: 20px;
  font-size: 16px;
  color: var(--gris);
  font-variant-numeric: tabular-nums;
}
</style>
