<script setup lang="ts">
// Figure 3.2 du rapport : les 7 phases sur les semaines du stage (report/figures/planification.csv),
// le jalon de l'observation au poste (28 juillet 2026, semaine 31) et la relecture critique imprévue.
// Le fichier de données ne porte pas les semaines de la relecture : elle est placée en texte, sans barre.
const semaines = [30, 31, 32, 33, 34, 35, 36]
const phases = [
  { nom: 'Comprendre le service et relever les écrans', d: 30, f: 34 },
  { nom: 'Établir les sources et les chiffres de référence', d: 32, f: 34 },
  { nom: 'Concevoir et générer le jeu de données', d: 32, f: 34 },
  { nom: 'Construire la chaîne de traitement', d: 32, f: 34 },
  { nom: 'Rapprocher les identités et mesurer la qualité', d: 33, f: 33 },
  { nom: 'Restituer', d: 32, f: 34 },
  { nom: 'Rédiger', d: 32, f: 36 },
]
const pct = (s: number) => ((s - 30) / 7) * 100 + '%'
const larg = (d: number, f: number) => ((f - d + 1) / 7) * 100 + '%'
</script>

<template>
  <div class="gantt">
    <div class="ligne tete">
      <div />
      <div class="axe">
        <span v-for="s in semaines" :key="s" class="sem legende">S{{ s }}</span>
      </div>
    </div>
    <div class="ligne">
      <div class="nom jalon-nom">Observation au poste, 28 juillet</div>
      <div class="axe grille">
        <span class="jalon" :style="{ left: `calc(${pct(31)} + ${100 / 14}% - 9px)` }" />
      </div>
    </div>
    <div v-for="p in phases" :key="p.nom" class="ligne">
      <div class="nom">{{ p.nom }}</div>
      <div class="axe grille">
        <span class="barre" :style="{ left: pct(p.d), width: larg(p.d, p.f) }" />
      </div>
    </div>
    <div class="ligne">
      <div class="nom brique">Relecture critique, imprévue</div>
      <div class="axe grille">
        <span class="imprevu legende brique">entre la construction et la rédaction</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gantt {
  display: flex;
  flex-direction: column;
}
.ligne {
  display: grid;
  grid-template-columns: 520px 1fr;
  align-items: center;
  min-height: 44px;
}
.nom {
  font-size: 21px;
  padding-right: 18px;
  text-align: right;
}
.jalon-nom {
  font-style: italic;
}
.axe {
  position: relative;
  height: 44px;
  display: flex;
}
.grille {
  background-image: linear-gradient(to right, var(--filet) 1px, transparent 1px);
  background-size: calc(100% / 7) 100%;
  border-right: 1px solid var(--filet);
}
.sem {
  flex: 1;
  text-align: center;
  align-self: flex-end;
  padding-bottom: 4px;
}
.barre {
  position: absolute;
  top: 12px;
  height: 20px;
  background: var(--vert);
}
.jalon {
  position: absolute;
  top: 13px;
  width: 18px;
  height: 18px;
  background: var(--vert-fonce);
  transform: rotate(45deg);
}
.imprevu {
  position: absolute;
  left: 12px;
  top: 10px;
  font-style: italic;
  background: #fff;
  padding: 0 6px;
}
</style>
