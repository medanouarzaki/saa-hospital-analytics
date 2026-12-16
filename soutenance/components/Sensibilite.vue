<script setup lang="ts">
// Section 4.5 du rapport : la fourchette des passages aux urgences par jour.
const max = 60
const pos = (v: number) => (v / max) * 100 + '%'
const reperes = [
  { v: 14, titre: 'Borne basse : 14', texte: 'deux ratios non sourcés', haut: false },
  { v: 30, titre: 'Retenu : 30', texte: 'placé sous le milieu', haut: true, fort: true },
  { v: 34, titre: 'Milieu : 34', texte: '', haut: false },
  { v: 54, titre: 'Borne haute : 54', texte: 'hôpital voisin transposé, contredit par la source', haut: false },
]
</script>

<template>
  <div class="sens schema">
    <div class="etq">Passages aux urgences par jour</div>
    <div class="echelle">
      <div class="plage" :style="{ left: pos(14), width: `calc(${pos(54)} - ${pos(14)})` }" />
      <div v-for="r in reperes" :key="r.v" class="repere" :class="{ haut: r.haut, fort: r.fort }" :style="{ left: pos(r.v) }">
        <div class="tic" />
        <div class="lib">
          <div class="t">{{ r.titre }}</div>
          <div v-if="r.texte" class="etq">{{ r.texte }}</div>
        </div>
      </div>
      <span class="graduation etq" style="left: 0">0</span>
      <span class="graduation etq" style="left: 100%">60</span>
    </div>
    <div class="points">
      <div><ph-warning-circle class="i" /> <span>La seule valeur absolue qu’aucune source ne publie. Elle fixe 27 360 passages sur la période.</span></div>
      <div><ph-equals class="i" /> <span>Aucun taux ni délai n’en dépend : numérateur et dénominateur changent ensemble.</span></div>
      <div><ph-tag class="i" /> <span>Les volumes de passages aux urgences sont toujours présentés comme une hypothèse.</span></div>
    </div>
  </div>
</template>

<style scoped>
.sens {
  width: 1136px;
}
.echelle {
  position: relative;
  height: 210px;
  margin: 10px 40px 0;
}
.echelle::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 100px;
  height: 2px;
  background: var(--gris-filet);
}
.plage {
  position: absolute;
  top: 92px;
  height: 18px;
  background: var(--accent-pale);
  border: 1.5px solid var(--accent-moyen);
  border-radius: 4px;
}
.repere {
  position: absolute;
  top: 0;
  height: 100%;
}
.tic {
  position: absolute;
  left: -1px;
  top: 84px;
  width: 2px;
  height: 34px;
  background: var(--gris);
}
.lib {
  position: absolute;
  top: 128px;
  transform: translateX(-50%);
  text-align: center;
  width: 240px;
}
.haut .lib {
  top: 4px;
}
.fort .tic {
  background: var(--accent);
  width: 4px;
  left: -2px;
}
.t {
  font-size: 19px;
  font-weight: 650;
}
.fort .t {
  color: var(--accent);
}
.graduation {
  position: absolute;
  top: 70px;
  transform: translateX(-50%);
}
.points {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 22px;
}
.points div {
  display: flex;
  gap: 12px;
  align-items: center;
}
.points .i {
  color: var(--accent);
  font-size: 26px;
  flex: none;
}
</style>
