<script setup lang="ts">
// Section 9.3 du rapport : le taux de rotation longtemps faux, puis les quatre indicateurs
// réglementaires confrontés aux valeurs publiées par la statistique nationale.
const lignes = [
  { nom: 'Taux d’occupation', calc: '53,4 %', pub: '53,8 %' },
  { nom: 'Durée moyenne de séjour', calc: '6,5 j', pub: '6,6 j' },
  { nom: 'Taux de rotation', calc: '29,8', pub: '29,9' },
  { nom: 'Intervalle de rotation', calc: '5,7 j', pub: '5,6 j' },
]
</script>

<template>
  <div class="verif schema">
    <div class="histoire">
      <div class="etq titre-col">Le taux de rotation</div>
      <div class="avant">
        <div class="etq">affiché à l’écran</div>
        <div class="v barre chiffre">74,5</div>
      </div>
      <div class="loupe">
        <ph-magnifying-glass class="i" />
        <div>
          <div class="l1">Le contrôle détecte l’écart</div>
          <div class="etq">facteur 2,5 : la page n’annualisait pas</div>
        </div>
      </div>
      <div class="apres">
        <div class="etq">corrigé</div>
        <div class="v chiffre accent">29,8</div>
        <div class="etq">valeur publiée : 29,9</div>
      </div>
    </div>

    <div class="tableau">
      <div class="etq titre-col">Les 4 indicateurs réglementaires</div>
      <table>
        <thead>
          <tr><th></th><th class="n">recalculé</th><th class="n">publié</th></tr>
        </thead>
        <tbody>
          <tr v-for="l in lignes" :key="l.nom">
            <td>{{ l.nom }}</td>
            <td class="n chiffre fort">{{ l.calc }}</td>
            <td class="n chiffre">{{ l.pub }}</td>
          </tr>
        </tbody>
      </table>
      <div class="note etq">
        Volumes calés sur la même publication : l’accord valide le calcul, pas l’activité.
      </div>
      <div class="controle">
        <ph-files class="i" />
        <span><strong>80 fichiers de contrôle</strong> surveillent l’ensemble</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.verif {
  width: 1136px;
  display: grid;
  grid-template-columns: 430px 1fr;
  gap: 64px;
}
.titre-col {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 16px;
  margin-bottom: 14px;
}
.histoire {
  display: flex;
  flex-direction: column;
}
.v {
  font-size: 56px;
  font-weight: 750;
  line-height: 1.05;
}
.barre {
  color: var(--gris);
  text-decoration: line-through;
  text-decoration-thickness: 4px;
}
.loupe {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 18px 0;
  padding: 14px 16px;
  border-left: 3px solid var(--accent);
  background: var(--accent-pale);
  border-radius: 0 8px 8px 0;
}
.loupe .i {
  font-size: 34px;
  color: var(--accent);
  flex: none;
}
.l1 {
  font-size: 22px;
  font-weight: 600;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 22px;
}
th {
  font-size: 17px;
  font-weight: 600;
  color: var(--gris);
  text-align: left;
  padding: 0 0 8px;
  border-bottom: 2px solid var(--encre);
}
td {
  padding: 11px 0;
  border-bottom: 1px solid var(--gris-filet);
}
.n {
  text-align: right;
  width: 130px;
}
.fort {
  font-weight: 700;
  color: var(--accent);
}
.note {
  margin-top: 14px;
}
.controle {
  margin-top: 22px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 22px;
}
.controle .i {
  font-size: 30px;
  color: var(--accent);
}
</style>
