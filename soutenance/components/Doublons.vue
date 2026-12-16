<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Clic 0 : deux fiches d'une même personne fictive. Clic 1 : le filtrage des paires.
// Clic 2 : les deux résultats (tableau 6.1 et section 6.4 du rapport).
const { $clicks } = useSlideContext()
const clics = computed(() => $clicks.value)

const champs = [
  { nom: 'Dossier', a: 'IPP-000512', b: 'IPP-021947', diff: true, note: 'deux numéros' },
  { nom: 'Prénom', a: 'Youssef', b: 'Yousef', diff: true, note: 'orthographe' },
  { nom: 'Nom', a: 'EXEMPLE', b: 'EXEMPLE', diff: false },
  { nom: 'Naissance', a: '14/03/1987', b: '14/03/1987', diff: false },
  { nom: 'Téléphone', a: '06 ·· ·· ·· 17', b: '06 ·· ·· ·· 17', diff: false },
  { nom: 'Pièce d’identité', a: 'ZZ000000', b: 'absente', diff: true, note: 'champ vide' },
]
</script>

<template>
  <div class="doublons schema">
    <div class="fiches">
      <div class="grille">
        <div />
        <div class="entete"><ph-user-square class="i" /> Fiche A</div>
        <div class="entete"><ph-user-square class="i" /> Fiche B</div>
        <template v-for="c in champs" :key="c.nom">
          <div class="champ etq">{{ c.nom }}</div>
          <div class="val" :class="{ diff: c.diff }">{{ c.a }}</div>
          <div class="val" :class="{ diff: c.diff, vide: c.b === 'absente' }">{{ c.b }}</div>
        </template>
      </div>
      <div class="lecture etq">
        <span class="pastille-diff" /> ce qui diffère entre les deux fiches · personne fictive
      </div>
    </div>

    <div class="droite">
      <div class="entonnoir" :class="{ cache: clics < 1 }">
        <div class="ligne">
          <div class="barre large" />
          <div><span class="nb chiffre">333 891 561</span> <span class="etq">paires possibles</span></div>
        </div>
        <div class="ligne">
          <div class="barre etroite" />
          <div><span class="nb chiffre accent">5 014</span> <span class="etq">paires comparées</span></div>
        </div>
        <div class="etq note">seules les fiches déjà proches sont comparées</div>
      </div>

      <div class="resultats" :class="{ cache: clics < 2 }">
        <div class="res">
          <div class="etq">Comparaison exacte</div>
          <div class="grand chiffre">91 %</div>
          <div class="etq">score de réussite</div>
        </div>
        <div class="res fort">
          <div class="etq">Méthode probabiliste</div>
          <div class="grand chiffre accent">100 %</div>
          <div class="etq">991 doublons sur 991, aucune fusion à tort</div>
        </div>
        <div class="badge"><Etat etat="genere" /></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.doublons {
  width: 1136px;
  display: grid;
  grid-template-columns: 590px 1fr;
  gap: 48px;
}
.grille {
  display: grid;
  grid-template-columns: 150px 1fr 1fr;
  column-gap: 10px;
  row-gap: 8px;
  align-items: center;
}
.entete {
  font-size: 20px;
  font-weight: 650;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 2px solid var(--encre);
}
.entete .i {
  font-size: 26px;
  color: var(--accent);
}
.val {
  font-size: 20px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--gris-fond);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.val.diff {
  background: var(--accent-pale);
  box-shadow: inset 3px 0 0 var(--accent);
  font-weight: 600;
}
.val.vide {
  font-style: italic;
  color: var(--gris);
}
.lecture {
  margin-top: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.pastille-diff {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: var(--accent-pale);
  box-shadow: inset 3px 0 0 var(--accent);
  display: inline-block;
}
.droite {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.entonnoir {
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
}
.ligne {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
}
.barre {
  height: 18px;
  border-radius: 4px;
}
.barre.large {
  width: 100%;
  background: var(--gris-filet);
}
.barre.etroite {
  width: 12px;
  background: var(--accent);
}
.nb {
  font-size: 28px;
  font-weight: 700;
}
.note {
  margin-top: 2px;
}
.resultats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  transition: opacity 180ms ease;
}
.res {
  border: 1.5px solid var(--gris-filet);
  border-radius: 10px;
  padding: 14px 16px;
}
.res.fort {
  border-color: var(--accent);
}
.grand {
  font-size: 48px;
  font-weight: 750;
  line-height: 1.1;
  margin: 2px 0;
}
.badge {
  grid-column: 1 / span 2;
}
.cache {
  opacity: 0;
}
</style>
