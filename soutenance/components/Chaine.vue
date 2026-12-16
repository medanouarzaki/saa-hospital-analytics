<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Le schéma central : cinq blocs révélés un à un, puis l'exécution quotidienne.
// Clic 0 : le premier bloc ; clics 1 à 4 : les suivants ; clic 5 : la ligne du quotidien.
const { $clicks } = useSlideContext()
const clics = computed(() => $clicks.value)

const blocs = [
  { verbe: 'Recevoir', texte: 'les fichiers extraits du jour', outil: 'zone d’atterrissage · chargeur' },
  { verbe: 'Contrôler', texte: 'les lignes suspectes sont mises de côté, rien n’est corrigé en silence', outil: 'quarantaine' },
  { verbe: 'Organiser', texte: 'des événements et leur contexte, prêts à compter', outil: 'dbt · schéma en étoile' },
  { verbe: 'Relier', texte: 'retrouver les dossiers d’une même personne', outil: 'Splink' },
  { verbe: 'Afficher', texte: 'un tableau de bord pour le responsable', outil: 'Streamlit' },
]
</script>

<template>
  <div class="chaine schema">
    <div class="rangee">
      <template v-for="(b, i) in blocs" :key="b.verbe">
        <div v-if="i > 0" class="fleche" :class="{ cache: clics < i }">
          <ph-arrow-right />
        </div>
        <div class="bloc" :class="{ cache: clics < i, actif: clics === i && clics < 5 }">
          <div class="pastille">
            <ph-tray-arrow-down v-if="i === 0" />
            <ph-shield-check v-else-if="i === 1" />
            <ph-squares-four v-else-if="i === 2" />
            <ph-link-simple v-else-if="i === 3" />
            <ph-presentation-chart v-else />
          </div>
          <div class="verbe">{{ b.verbe }}</div>
          <div class="texte">{{ b.texte }}</div>
          <div class="outil">{{ b.outil }}</div>
        </div>
      </template>
    </div>

    <div class="quotidien" :class="{ cache: clics < 5 }">
      <ph-clock-clockwise class="i" />
      <span class="q">Exécution automatique et quotidienne, rejouable sans doublon</span>
      <span class="outil">Airflow · 12 tâches</span>
    </div>

    <div class="outils outil" :class="{ cache: clics < 5 }">
      Python · PostgreSQL · dbt · Splink · Airflow · Streamlit · Docker
    </div>
  </div>
</template>

<style scoped>
.chaine {
  width: 1136px;
}
.rangee {
  display: flex;
  align-items: stretch;
}
.bloc {
  width: 196px;
  flex: none;
  border: 1.5px solid var(--gris-filet);
  border-radius: 10px;
  padding: 18px 16px 14px;
  display: flex;
  flex-direction: column;
  transition: opacity 180ms ease;
}
.bloc.actif {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}
.pastille {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: var(--accent-pale);
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 32px;
  margin-bottom: 14px;
}
.verbe {
  font-size: 25px;
  font-weight: 700;
  margin-bottom: 6px;
}
.texte {
  font-size: 18px;
  line-height: 1.32;
  color: var(--encre);
  flex: 1;
}
.bloc .outil {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid var(--gris-filet);
}
.fleche {
  flex: 1;
  display: grid;
  place-items: center;
  color: var(--gris);
  font-size: 24px;
  transition: opacity 180ms ease;
}
.quotidien {
  margin-top: 30px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  border-radius: 10px;
  background: var(--accent-pale);
  transition: opacity 180ms ease;
}
.quotidien .i {
  font-size: 30px;
  color: var(--accent);
}
.quotidien .q {
  font-size: 22px;
  font-weight: 600;
}
.quotidien .outil {
  margin-left: auto;
}
.outils {
  margin-top: 20px;
  text-align: center;
  transition: opacity 180ms ease;
}
.cache {
  opacity: 0;
}
</style>
