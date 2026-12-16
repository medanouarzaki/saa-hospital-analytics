<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Section 9.2 du rapport : le scénario en trois pages, révélées une à une.
// La capture montre la page Rendez-vous, recadrée sur le tableau du délai d'obtention.
const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value)
const etapes = [
  ['Page Activité', 'l’activité programmée monte-t-elle sur la période ?'],
  ['Page Rendez-vous', 'délai d’obtention et taux d’absence, par spécialité'],
  ['Page Données', 'extraire la sélection pour appuyer la décision'],
]
</script>

<template>
  <div class="scenario">
    <figure>
      <Capture src="/images/page-rendez-vous.png" :largeur-img="2490" :hauteur-img="1764" :cadre="[0.31, 0.345, 0.69, 0.64]" alt="Page Rendez-vous du tableau de bord" />
      <figcaption class="legende">Page Rendez-vous, délai d’obtention par spécialité, sur des données générées.</figcaption>
    </figure>
    <div class="droite">
      <p class="question">Faut-il ouvrir des créneaux de rendez-vous&#8239;?</p>
      <ol>
        <li v-for="(e, i) in etapes" :key="i" :class="{ cache: c < i }">
          <span class="n">{{ i + 1 }}</span>
          <div>
            <div class="t">{{ e[0] }}</div>
            <div class="legende">{{ e[1] }}</div>
          </div>
        </li>
      </ol>
      <p class="bilan">9 pages, 40 indicateurs, chacun avec sa définition et la décision qu’il sert.</p>
    </div>
  </div>
</template>

<style scoped>
.scenario {
  flex: 1;
  display: grid;
  grid-template-columns: 680px 1fr;
  gap: 44px;
  align-items: center;
}
figure {
  margin: 0;
}
figcaption {
  margin-top: 8px;
}
:deep(.capture) {
  border-radius: 2px !important;
  border: 1px solid var(--filet) !important;
}
.question {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 22px;
}
ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
li {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 10px;
  transition: opacity 200ms ease;
}
.n {
  font-size: 26px;
  font-weight: 600;
  color: var(--vert);
}
.t {
  font-size: 24px;
  font-weight: 600;
}
.bilan {
  margin-top: 26px;
  padding-top: 14px;
  border-top: 1px solid var(--filet);
  font-size: 20px;
  color: var(--gris);
}
.cache {
  opacity: 0;
}
</style>
