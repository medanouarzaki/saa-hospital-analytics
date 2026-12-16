<script setup lang="ts">
// Figure 5.1 du rapport, redessinée : les couches traversées, et ce qui fait passer de l'une à l'autre.
const couches = [
  { nom: 'zone d’atterrissage', texte: 'fichiers rangés par table et par date d’extraction, 912 partitions par table' },
  { passage: 'chargement : contrôles d’entrée, quarantaine, une transaction par partition' },
  { nom: 'source', texte: 'copie fidèle des fichiers, tout en texte : 11 tables, 175 colonnes, 346 149 lignes', cote: { nom: 'quarantaine', texte: 'lignes rejetées avec leur motif : 106' } },
  { passage: 'transformation : typage, normalisation, sans rien rejeter' },
  { nom: 'intermediate', texte: 'une vue par table source, colonnes typées : 11 modèles' },
  { passage: 'modélisation dimensionnelle' },
  { nom: 'marts', texte: 'dimensions, faits, agrégats : 19 modèles (schéma en étoile)' },
  { passage: 'rapprochement d’identités' },
  { nom: 'linkage', texte: 'paires prédites, grappes de fiches, évaluation contre la vérité terrain' },
  { passage: 'échange de tous les noms en une seule transaction' },
  { nom: 'instantane', texte: 'tables figées que lit le tableau de bord : aucun lecteur ne voit un état à moitié neuf' },
]
</script>

<template>
  <div class="archi schema">
    <template v-for="(c, i) in couches" :key="i">
      <div v-if="c.passage" class="passage etq"><ph-arrow-down class="f" /> {{ c.passage }}</div>
      <div v-else class="couche">
        <div class="nom">{{ c.nom }}</div>
        <div class="texte">{{ c.texte }}</div>
        <div v-if="c.cote" class="cote">
          <span class="nom q">{{ c.cote.nom }}</span>
          <span class="etq">{{ c.cote.texte }}</span>
        </div>
      </div>
    </template>
    <div class="passage etq"><ph-arrow-down class="f" /> tableau de bord : 9 pages, 40 indicateurs</div>
  </div>
</template>

<style scoped>
.archi {
  width: 1136px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.couche {
  display: grid;
  grid-template-columns: 200px 1fr auto;
  align-items: center;
  gap: 18px;
  padding: 6px 14px;
  border: 1.5px solid var(--gris-filet);
  border-radius: 8px;
}
.nom {
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 18px;
  font-weight: 600;
  color: var(--accent);
}
.texte {
  font-size: 18px;
}
.cote {
  display: flex;
  flex-direction: column;
  padding-left: 16px;
  border-left: 2px dashed var(--gris-filet);
}
.q {
  color: var(--gris);
}
.passage {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 22px;
  font-size: 16px;
}
.f {
  color: var(--gris);
}
</style>
