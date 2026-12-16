<script setup lang="ts">
// Section 9.3 du rapport : le taux de rotation longtemps faux, puis les quatre indicateurs
// réglementaires confrontés aux valeurs publiées par la statistique nationale.
const etapes = [
  { t: 'Affiché à l’écran', v: '74,5', cls: 'brique' },
  { t: 'Contrôle indépendant', v: 'confronté aux valeurs publiées', cls: '' },
  { t: 'Cause trouvée (écart de 2,5)', v: 'pas d’annualisation', cls: '' },
  { t: 'Corrigé', v: '29,8 — publié : 29,9', cls: 'vert' },
]
const lignes = [
  ['Taux d’occupation', '53,4 %', '53,8 %'],
  ['Durée moyenne de séjour', '6,5 j', '6,6 j'],
  ['Taux de rotation', '29,8', '29,9'],
  ['Intervalle de rotation', '5,7 j', '5,6 j'],
]
</script>

<template>
  <div class="verif">
    <div>
      <div class="sous-titre">Le taux de rotation</div>
      <ol class="sequence">
        <li v-for="(e, i) in etapes" :key="i">
          <span class="point" :class="e.cls" />
          <div class="legende">{{ e.t }}</div>
          <div class="val" :class="e.cls">{{ e.v }}</div>
        </li>
      </ol>
    </div>
    <div>
      <div class="sous-titre">Les 4 indicateurs réglementaires</div>
      <table>
        <thead>
          <tr><th /><th class="n">recalculé</th><th class="n">publié</th></tr>
        </thead>
        <tbody>
          <tr v-for="l in lignes" :key="l[0]">
            <td>{{ l[0] }}</td>
            <td class="n chiffre vert fort">{{ l[1] }}</td>
            <td class="n chiffre">{{ l[2] }}</td>
          </tr>
        </tbody>
      </table>
      <p class="legende note">Les volumes du jeu sont calés sur la même publication : l’accord valide le calcul, pas l’activité de l’hôpital.</p>
    </div>
  </div>
</template>

<style scoped>
.verif {
  flex: 1;
  display: grid;
  grid-template-columns: 430px 1fr;
  gap: 64px;
  align-content: center;
}
.sous-titre {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 18px;
}
.sequence {
  list-style: none;
  margin: 0;
  padding: 0 0 0 30px;
  border-left: 1.5px solid var(--filet);
  margin-left: 8px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.sequence li {
  position: relative;
}
.point {
  position: absolute;
  left: -38px;
  top: 6px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--encre);
}
.point.brique {
  border-color: var(--brique);
  background: var(--brique);
}
.point.vert {
  border-color: var(--vert);
  background: var(--vert);
}
.val {
  font-size: 24px;
}
.val.brique,
.val.vert {
  font-size: 30px;
  font-weight: 600;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 24px;
}
th {
  font-size: 18px;
  font-weight: 400;
  color: var(--gris);
  text-align: left;
  padding: 0 0 8px;
  border-bottom: 1.5px solid var(--encre);
}
td {
  padding: 12px 0;
  border-bottom: 1px solid var(--filet);
}
.n {
  text-align: right;
  width: 140px;
}
.fort {
  font-weight: 600;
}
.note {
  margin-top: 18px;
}
</style>
