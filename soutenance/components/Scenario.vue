<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Section 9.2 du rapport : un scénario en trois pages, révélées une à une.
const { $clicks } = useSlideContext()
const etape = computed(() => Math.min($clicks.value, 2))

const pages = [
  {
    nom: 'Activité',
    lit: 'l’activité programmée monte-t-elle ?',
    src: '/images/page-activite.png', w: 3386, h: 1698,
    cadre: [0.215, 0, 0.765, 0.745] as [number, number, number, number],
  },
  {
    nom: 'Rendez-vous',
    lit: 'délai et absences, par spécialité',
    src: '/images/page-rendez-vous.png', w: 2490, h: 1764,
    cadre: [0.31, 0.345, 0.69, 0.64] as [number, number, number, number],
  },
  {
    nom: 'Données',
    lit: 'extraire la sélection pour décider',
    src: '/images/page-donnees.png', w: 3382, h: 1714,
    cadre: [0.215, 0, 0.755, 1] as [number, number, number, number],
  },
]
</script>

<template>
  <div class="scenario schema">
    <div class="gauche">
      <div class="question">
        <ph-question class="i" />
        <span>Faut-il ouvrir des créneaux de rendez&#8209;vous ?</span>
      </div>
      <ol class="pages">
        <li v-for="(p, i) in pages" :key="p.nom" :class="{ actif: i === etape, passe: i < etape, avenir: i > etape }">
          <span class="num">{{ i + 1 }}</span>
          <div>
            <div class="nom">Page {{ p.nom }}</div>
            <div class="etq">{{ p.lit }}</div>
          </div>
        </li>
      </ol>
      <div class="etq bilan">9 pages · 40 indicateurs, chacun avec sa définition et la décision qu’il sert</div>
    </div>
    <div class="droite">
      <template v-for="(p, i) in pages" :key="p.src">
        <div v-show="i === etape" class="vue">
          <Capture :src="p.src" :largeur-img="p.w" :hauteur-img="p.h" :cadre="p.cadre" :alt="`Page ${p.nom} du tableau de bord`" />
          <div class="etq legende">Page {{ p.nom }} — capture du tableau de bord, données générées</div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.scenario {
  width: 1136px;
  display: grid;
  grid-template-columns: 372px 1fr;
  gap: 40px;
  align-items: start;
}
.question {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 23px;
  font-weight: 650;
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--accent-pale);
  margin-bottom: 18px;
}
.question .i {
  font-size: 30px;
  color: var(--accent);
  flex: none;
}
.pages {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pages li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1.5px solid transparent;
}
.pages li.actif {
  border-color: var(--accent);
}
.pages li.avenir {
  opacity: 0.35;
}
.num {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 18px;
  font-weight: 700;
  flex: none;
}
.nom {
  font-size: 22px;
  font-weight: 650;
}
.bilan {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--gris-filet);
}
.droite {
  width: 660px;
  justify-self: end;
}
.legende {
  margin-top: 8px;
}
</style>
