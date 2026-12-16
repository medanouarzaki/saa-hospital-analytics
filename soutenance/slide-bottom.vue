<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { auteur } from './identite'

// Pied fin : nom, intitulé court, « n / N » (N = diapositives principales ; une annexe montre son repère).
const { $frontmatter, $page } = useSlideContext()
const { slides } = useNav()
const fm = computed(() => ($frontmatter as any) ?? {})
const total = computed(() => slides.value.filter((s: any) => !s.meta?.slide?.frontmatter?.annexe).length)
</script>

<template>
  <footer v-if="fm.chrome !== false" class="pied">
    <span>{{ auteur }}</span>
    <span>Chaîne de données décisionnelle — SAA, Hôpital Sidi Saïd</span>
    <span class="chiffre">{{ fm.annexe ?? `${$page} / ${total}` }}</span>
  </footer>
</template>

<style scoped>
.pied {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--bas);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 64px;
  border-top: 1px solid var(--filet);
  font-family: 'Fira Sans', sans-serif;
  font-size: 16px;
  color: var(--gris);
}
.pied span:last-child {
  text-align: right;
}
</style>
