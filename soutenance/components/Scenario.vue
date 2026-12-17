<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Section 9.2 du rapport : le scénario en trois pages. La capture change à chaque clic.
// Recadrages : graphiques et indicateurs seulement, jamais un tableau ni un nom de colonne technique,
// et aucun chiffre lisible qui contredirait la diapositive des résultats.
const { $clicks } = useSlideContext()
const etape = computed(() => Math.min($clicks.value, 2))
// La page dont la capture est affichée : celle de l'étape, ou la page Activité si l'étape n'en a pas.
const vue = computed(() => (pages[etape.value].vues ? etape.value : 0))
type Cadre = [number, number, number, number]
const pages = [
  {
    nom: 'Page Activité', lit: 'l’activité programmée monte-t-elle ?',
    vues: [{ src: '/images/page-activite.png', w: 3386, h: 1698, cadre: [0.215, 0.25, 0.585, 0.495] as Cadre }],
    periode: 'Volume d’événements par jour, de janvier 2024 à juin 2026.',
  },
  {
    nom: 'Page Rendez-vous', lit: 'délai d’obtention et absences, par spécialité',
    vues: [
      { src: '/images/page-rendez-vous-delai.png', w: 1408, h: 1110, cadre: [0, 0, 1, 0.795] as Cadre, largeur: '74%', centre: true },
      { src: '/images/page-rendez-vous-delai.png', w: 1408, h: 1110, cadre: [0.2, 0.9, 0.3, 0.06] as Cadre, largeur: '24%', centre: true },
    ],
    periode: 'délai médian et 90e centile par spécialité, rendez-vous honorés, période complète.',
  },
  {
    nom: 'Page Données', lit: 'extraire la sélection pour décider',
    vues: [
      { src: '/images/page-donnees.png', w: 3382, h: 1714, cadre: [0.215, 0.005, 0.2, 0.14] as Cadre, largeur: '52%' },
      { src: '/images/page-donnees.png', w: 3382, h: 1714, cadre: [0.215, 0.775, 0.42, 0.16] as Cadre, largeur: '100%' },
    ],
    periode: 'Lignes retenues, puis téléchargement du fichier, sur la période complète.',
  },
]
</script>

<template>
  <div class="scenario">
    <figure>
      <div class="cadre">
        <template v-for="(p, i) in pages" :key="p.nom">
          <div v-show="i === vue" class="vues">
            <div v-for="(v, k) in p.vues ?? []" :key="k" :style="{ width: (v as any).largeur ?? '100%', margin: (v as any).centre ? '0 auto' : undefined }">
              <Capture :src="v.src" :largeur-img="v.w" :hauteur-img="v.h" :cadre="v.cadre" :alt="p.nom" />
            </div>
          </div>
        </template>
      </div>
      <figcaption class="legende">{{ pages[vue].nom }} — {{ pages[vue].periode }} Données générées.</figcaption>
    </figure>
    <div class="droite">
      <p class="question">Faut-il ouvrir des créneaux de rendez-vous&#8239;?</p>
      <ol>
        <li v-for="(p, i) in pages" :key="i" :class="{ actif: i === etape }">
          <span class="n">{{ i + 1 }}</span>
          <div>
            <div class="t">{{ p.nom }}</div>
            <div class="sous">{{ p.lit }}</div>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.scenario {
  flex: 1;
  display: grid;
  grid-template-columns: 60% 1fr;
  gap: 44px;
  align-items: center;
}
figure {
  margin: 0;
}
.cadre {
  height: 360px;
  display: flex;
  align-items: center;
  border: 1px solid var(--filet);
  padding: 12px;
}
.vues {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
:deep(.capture) {
  border: none !important;
  border-radius: 0 !important;
}
figcaption {
  margin-top: 8px;
}
.question {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 24px;
}
ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
li {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 10px;
  color: var(--gris-clair);
}
.n {
  font-size: 26px;
  font-weight: 600;
}
.t {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.3;
}
.sous {
  font-size: 19px;
  line-height: 1.3;
}
li.actif {
  color: var(--encre);
}
li.actif .n {
  color: var(--vert);
}
li.actif .sous {
  color: var(--gris);
}
</style>
