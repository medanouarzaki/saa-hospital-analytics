<script setup lang="ts">
// Figure D.1 du rapport, redessinée : six dimensions autour de six faits.
const haut = [
  { nom: 'dim_date', note: 'calendrier construit' },
  { nom: 'dim_patient', note: 'historisée : une ligne par version', fort: true },
  { nom: 'dim_service', note: '' },
]
const bas = [
  { nom: 'dim_activite', note: '' },
  { nom: 'dim_agent', note: '' },
  { nom: 'dim_organisme', note: '' },
]
const faits = [
  ['fct_sejour', 'un séjour'],
  ['fct_passage', 'un passage, les 3 types'],
  ['fct_passage_urgence', 'un passage aux urgences'],
  ['fct_rendez_vous', 'un rendez-vous'],
  ['fct_facturation', 'une facture'],
  ['fct_encaissement', 'un encaissement'],
]
</script>

<template>
  <div class="etoile schema">
    <div class="schema-etoile">
      <div class="rangee">
        <div v-for="d in haut" :key="d.nom" class="dim" :class="{ fort: d.fort }">
          <div class="code">{{ d.nom }}</div>
          <div v-if="d.note" class="etq">{{ d.note }}</div>
        </div>
      </div>
      <div class="faits">
        <div class="etq titre">Les six faits — une ligne par…</div>
        <div class="grille">
          <div v-for="f in faits" :key="f[0]" class="fait">
            <span class="code">{{ f[0] }}</span>
            <span class="etq">{{ f[1] }}</span>
          </div>
        </div>
      </div>
      <div class="rangee">
        <div v-for="d in bas" :key="d.nom" class="dim">
          <div class="code">{{ d.nom }}</div>
        </div>
      </div>
    </div>
    <div class="notes">
      <div><strong>19 modèles</strong> <span class="etq">: 6 dimensions, 6 faits, 8 agrégats, dont 1 vue posée hors de l’outil de transformation</span></div>
      <div><strong>dim_patient</strong> <span class="etq">: 29 107 versions de fiche pour 25 842 identifiants, dont 3 265 en ont plusieurs. Un passage de janvier reste rattaché à l’adresse connue en janvier.</span></div>
      <div><strong>3 contrôles</strong> <span class="etq">à chaque construction : continuité des versions, aucun chevauchement, une seule version courante.</span></div>
      <div><strong>4 dimensions sur 6</strong> <span class="etq">n’affichent que leur code : aucune source n’en nomme les libellés.</span></div>
    </div>
  </div>
</template>

<style scoped>
.etoile {
  width: 1136px;
  display: grid;
  grid-template-columns: 700px 1fr;
  gap: 40px;
}
.schema-etoile {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.rangee {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.dim {
  border: 1.5px solid var(--gris-filet);
  border-radius: 8px;
  padding: 10px 12px;
  text-align: center;
}
.dim.fort {
  border-color: var(--accent);
  background: var(--accent-pale);
}
.code {
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 17px;
  font-weight: 600;
}
.faits {
  border: 2px solid var(--accent);
  border-radius: 10px;
  padding: 12px 16px;
}
.titre {
  margin-bottom: 8px;
}
.grille {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 20px;
}
.fait {
  display: flex;
  flex-direction: column;
}
.fait .code {
  color: var(--accent);
}
.notes {
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 18px;
}
</style>
