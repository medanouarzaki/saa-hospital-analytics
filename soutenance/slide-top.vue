<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { PARTIES } from './composables'

// Barre de navigation à la manière des « miniframes » de Beamer : les six parties,
// un point par diapositive, la partie et la diapositive courantes en vert.
const { $frontmatter, $page } = useSlideContext()
const { slides } = useNav()
const visible = computed(() => ($frontmatter as any)?.chrome !== false)
const courante = computed(() => Number(($frontmatter as any)?.partie ?? 0))
const points = computed(() =>
  PARTIES.map((_, i) =>
    slides.value
      .filter((s: any) => Number(s.meta?.slide?.frontmatter?.partie) === i + 1)
      .map((s: any) => s.no),
  ),
)
</script>

<template>
  <nav v-if="visible" class="barre">
    <div v-for="(p, i) in PARTIES" :key="p" class="partie" :class="{ active: courante === i + 1 }">
      <span class="nom">{{ p }}</span>
      <span class="points">
        <span v-for="no in points[i]" :key="no" class="point" :class="{ plein: no === $page }" />
      </span>
    </div>
  </nav>
</template>

<style scoped>
.barre {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: var(--haut);
  display: grid;
  grid-template-columns: repeat(6, auto);
  justify-content: space-between;
  align-items: center;
  padding: 0 64px;
  border-bottom: 1px solid var(--filet);
  font-family: 'Fira Sans', sans-serif;
}
.partie {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--gris-clair);
  font-size: 16px;
  line-height: 1;
}
.partie.active {
  color: var(--vert);
  font-weight: 600;
}
.points {
  display: flex;
  gap: 4px;
  height: 7px;
}
.point {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1px solid currentColor;
}
.point.plein {
  background: currentColor;
}
</style>
