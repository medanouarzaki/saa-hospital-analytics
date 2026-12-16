<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Clic 1 : fiche A ; clic 2 : fiche B ; clic 3 : les deux résultats (section 6.4, tableau 6.1).
const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value)

const fiches = [
  { ipp: 'IPP-000512', champs: [['Nom', 'EXEMPLE'], ['Prénom', 'Youssef'], ['Né le', '14/03/1987'], ['Téléphone', '06 ·· ·· ·· 17'], ['Pièce d’identité', 'ZZ000000']] },
  { ipp: 'IPP-021947', champs: [['Nom', 'EXEMPLE'], ['Prénom', 'Yousef'], ['Né le', '14/03/1987'], ['Téléphone', '06 ·· ·· ·· 17'], ['Pièce d’identité', '']] },
]
const differe = (i: number, k: number) => i === 1 && (k === 1 || k === 4)
</script>

<template>
  <div class="doublons">
    <div class="fiches">
      <div v-for="(f, i) in fiches" :key="f.ipp" class="fiche" :class="{ cache: c < i + 1 }">
        <div class="entete">
          <span>Fiche patient</span>
          <span class="mono">{{ f.ipp }}</span>
        </div>
        <div v-for="(ch, k) in f.champs" :key="k" class="champ" :class="{ diff: differe(i, k) }">
          <span class="lib">{{ ch[0] }}</span>
          <span class="val">{{ ch[1] || 'non renseignée' }}</span>
        </div>
      </div>
      <div class="legende note" :class="{ cache: c < 2 }">Personne fictive. <span class="brique">En rouge : ce qui diffère.</span></div>
    </div>

    <div class="resultats" :class="{ cache: c < 3 }">
      <div class="res">
        <div class="lib-res">Comparaison exacte</div>
        <div class="piste"><div class="barre grise" style="width: 91%" /></div>
        <div class="pct chiffre">91&#8239;%</div>
      </div>
      <div class="res">
        <div class="lib-res">Méthode probabiliste</div>
        <div class="piste"><div class="barre verte" style="width: 100%" /></div>
        <div class="pct chiffre vert">100&#8239;%</div>
      </div>
      <p class="legende">Score de réussite sur les 991 doublons ajoutés au jeu généré. 5&#8239;014 paires comparées au lieu de 333&#8239;891&#8239;561.</p>
    </div>
  </div>
</template>

<style scoped>
.doublons {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 470px;
  gap: 52px;
  align-items: center;
}
.fiches {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.fiche {
  border: 1.5px solid var(--encre);
  border-radius: 2px;
  transition: opacity 200ms ease;
}
.entete {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 8px 14px;
  border-bottom: 1.5px solid var(--encre);
  font-size: 20px;
  font-weight: 600;
}
.entete .mono {
  font-size: 18px;
  font-weight: 400;
}
.champ {
  display: flex;
  flex-direction: column;
  padding: 7px 14px 8px;
  border-bottom: 1px solid var(--filet);
}
.champ:last-child {
  border-bottom: none;
}
.lib {
  font-size: 18px;
  color: var(--gris);
}
.val {
  font-size: 24px;
  font-variant-numeric: tabular-nums;
}
.champ.diff .val {
  color: var(--brique);
  font-weight: 600;
}
.note {
  grid-column: 1 / span 2;
  transition: opacity 200ms ease;
}
.resultats {
  display: flex;
  flex-direction: column;
  gap: 26px;
  transition: opacity 200ms ease;
}
.res {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas: 'lib pct' 'piste piste';
  row-gap: 8px;
}
.lib-res {
  grid-area: lib;
  font-size: 24px;
}
.pct {
  grid-area: pct;
  font-size: 30px;
  font-weight: 600;
}
.piste {
  grid-area: piste;
  height: 26px;
  border: 1px solid var(--filet);
}
.barre {
  height: 100%;
}
.grise {
  background: var(--gris-clair);
}
.verte {
  background: var(--vert);
}
.cache {
  opacity: 0;
}
</style>
