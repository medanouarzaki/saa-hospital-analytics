<script setup lang="ts">
// Figures 3.1 (dépendances) et 3.2 (planification) du rapport, redessinées.
// Semaines S30 à S36 ; données reprises de report/figures/planification.csv.
const semaines = [30, 31, 32, 33, 34, 35, 36]
const gantt = [
  { nom: 'Comprendre le service et relever les écrans', d: 30, f: 34 },
  { nom: 'Établir les sources et les chiffres de référence', d: 32, f: 34 },
  { nom: 'Concevoir et générer le jeu de données', d: 32, f: 34 },
  { nom: 'Construire la chaîne de traitement', d: 32, f: 34 },
  { nom: 'Rapprocher les identités et mesurer la qualité', d: 33, f: 33 },
  { nom: 'Restituer', d: 32, f: 34 },
  { nom: 'Rédiger', d: 32, f: 36 },
]
const col = 52
</script>

<template>
  <div class="phases schema">
    <div class="deps">
      <div class="etq titre">Dépendances</div>
      <div class="duo">
        <div class="p">Comprendre le service</div>
        <div class="p">Établir les sources</div>
      </div>
      <div class="f">↘ ↙</div>
      <div class="p">Concevoir et générer les données</div>
      <div class="f">↓</div>
      <div class="p">Construire la chaîne</div>
      <div class="f">↓</div>
      <div class="p">Rapprocher et mesurer la qualité</div>
      <div class="f">↓</div>
      <div class="p">Restituer</div>
      <div class="f">↓</div>
      <div class="p">Rédiger</div>
    </div>

    <div class="plan">
      <div class="etq titre">Planification, semaines du stage</div>
      <div class="ligne entete">
        <div />
        <div class="axe">
          <span v-for="s in semaines" :key="s" class="sem etq" :style="{ width: col + 'px' }">S{{ s }}</span>
        </div>
      </div>
      <div class="ligne">
        <div class="lib etq"><em>Observation au poste</em></div>
        <div class="axe"><span class="jalon" :style="{ left: (31 - 30) * col + col / 2 - 8 + 'px' }" /></div>
      </div>
      <div v-for="g in gantt" :key="g.nom" class="ligne">
        <div class="lib etq">{{ g.nom }}</div>
        <div class="axe">
          <span class="barre" :style="{ left: (g.d - 30) * col + 'px', width: (g.f - g.d + 1) * col + 'px' }" />
        </div>
      </div>
      <div class="notes">
        <p><strong>Une phase non prévue</strong> <span class="etq">: une relecture critique, entre construction et rédaction, a ouvert un travail de reprise et de vérification.</span></p>
        <p><strong>Une erreur de cadrage corrigée</strong> <span class="etq">: 140 lits annoncés par la presse, 40 lits fonctionnels au recueil 2024. Le cadrage se trompait d’un facteur 3,5 sur la capacité et 7,3 sur les séjours ; tout a été recalculé.</span></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phases {
  width: 1136px;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 40px;
}
.titre {
  font-weight: 600;
  margin-bottom: 8px;
}
.deps {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.duo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 100%;
}
.p {
  width: 100%;
  text-align: center;
  font-size: 16px;
  padding: 6px 8px;
  border: 1.5px solid var(--accent-moyen);
  border-radius: 6px;
  line-height: 1.2;
}
.f {
  color: var(--gris);
  font-size: 16px;
  line-height: 1.1;
}
.ligne {
  display: grid;
  grid-template-columns: 330px 1fr;
  align-items: center;
  min-height: 30px;
}
.lib {
  font-size: 16px;
  padding-right: 12px;
  text-align: right;
}
.axe {
  position: relative;
  height: 30px;
  display: flex;
  border-left: 1px solid var(--gris-filet);
}
.entete .axe {
  border-left: none;
}
.sem {
  text-align: center;
  font-size: 16px;
}
.barre {
  position: absolute;
  top: 7px;
  height: 16px;
  border-radius: 3px;
  background: var(--accent);
}
.jalon {
  position: absolute;
  top: 7px;
  width: 16px;
  height: 16px;
  background: var(--accent);
  transform: rotate(45deg);
}
.notes {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 18px;
}
</style>
