<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Schéma d'architecture, de gauche à droite, construit en 5 clics.
// Clic 0 : les fichiers ; clics 1 à 4 : PostgreSQL, dbt, rapprochement, Streamlit ;
// clic 5 : le cadre de l'exécution quotidienne (Airflow) et Docker.
// Logos : icônes simple-icons uniquement, 56 px, centrées sur leur étape. Splink n'en a pas : texte.
const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value)
const op = (i: number) => (c.value >= i ? 1 : 0)

const X = [104, 344, 584, 824, 1064] // centres des cinq étapes
const Y = 176 // axe des formes
const DROITE = [50, 58, 82, 68, 66] // demi-largeurs à droite de chaque forme
const GAUCHE = [52, 58, 84, 68, 66] // demi-largeurs à gauche
const logos = [null, 'postgresql', 'dbt', 'duckdb', 'streamlit']
const etapes = [
  { nom: 'Fichiers du jour', sous: 'un fichier par table', verbe: 'recevoir' },
  { nom: 'PostgreSQL', sous: 'copie fidèle, contrôlée', verbe: 'contrôler' },
  { nom: 'Modèles dbt', sous: '', verbe: 'organiser' },
  { nom: 'Rapprochement', sous: 'Splink, sur DuckDB', verbe: 'relier' },
  { nom: 'Tableau de bord', sous: 'Streamlit', verbe: 'afficher' },
]
// Satellites de l'étoile, décalés de 30° pour qu'aucune flèche ne les touche.
const sat = Array.from({ length: 6 }, (_, k) => {
  const a = Math.PI / 6 + (k * Math.PI) / 3
  return { x: X[2] + 36 + 36 * Math.cos(a), y: Y + 36 * Math.sin(a) }
})
const xFleche = (X[0] + DROITE[0] + X[1] - GAUCHE[1]) / 2
</script>

<template>
  <svg class="archi" viewBox="0 0 1168 436" width="1168" height="436">
    <defs>
      <marker id="pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#1a1a1a" />
      </marker>
      <marker id="pointe-brique" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#a63d2a" />
      </marker>
    </defs>

    <!-- Logos au-dessus des étapes -->
    <template v-for="(l, i) in logos" :key="'l' + i">
      <image v-if="l" :href="`/images/outils/${l}.svg`" :x="X[i] - 28" y="34" width="56" height="56" :opacity="op(i)" class="anim" />
    </template>

    <!-- Flèches entre étapes, à distance des formes -->
    <g v-for="i in 4" :key="'f' + i" :opacity="op(i)" class="anim">
      <line :x1="X[i - 1] + DROITE[i - 1] + 12" :y1="Y" :x2="X[i] - GAUCHE[i] - 12" :y2="Y" class="trait" marker-end="url(#pointe)" />
    </g>
    <!-- Le chargeur, sur la première flèche -->
    <g :opacity="op(1)" class="anim">
      <image href="/images/outils/python.svg" :x="xFleche - 16" :y="Y - 50" width="32" height="32" />
      <text :x="xFleche" :y="Y + 32" class="legende">chargeur</text>
    </g>

    <!-- 1. Fichiers du jour -->
    <g :opacity="op(0)" class="anim">
      <rect :x="X[0] - 34" :y="Y - 64" width="80" height="104" class="forme-fond" />
      <rect :x="X[0] - 42" :y="Y - 56" width="80" height="104" class="forme-fond" />
      <path :d="`M${X[0] - 50} ${Y - 48} h62 l18 18 v86 h-80 z`" class="forme" />
      <path :d="`M${X[0] + 12} ${Y - 48} v18 h18`" class="trait-fin" />
      <line v-for="k in 4" :key="k" :x1="X[0] - 38" :x2="X[0] + 18" :y1="Y - 14 + k * 14" :y2="Y - 14 + k * 14" class="trait-fin" />
    </g>

    <!-- 2. PostgreSQL, et la quarantaine à l'écart -->
    <g :opacity="op(1)" class="anim">
      <path :d="`M${X[1] - 56} ${Y - 46} v92 a56 14 0 0 0 112 0 v-92`" class="forme" />
      <ellipse :cx="X[1]" :cy="Y - 46" rx="56" ry="14" class="forme" />
      <path :d="`M${X[1] - 56} ${Y - 14} a56 14 0 0 0 112 0`" class="trait-fin" />
      <path :d="`M${X[1] - 56} ${Y + 18} a56 14 0 0 0 112 0`" class="trait-fin" />
      <line :x1="X[1] + 50" :y1="Y - 68" :x2="X[1] + 84" :y2="Y - 88" class="trait-brique" marker-end="url(#pointe-brique)" />
      <path :d="`M${X[1] + 92} ${Y - 100} v26 a26 7 0 0 0 52 0 v-26`" class="forme-brique" />
      <ellipse :cx="X[1] + 118" :cy="Y - 100" rx="26" ry="7" class="forme-brique" />
      <text :x="X[1] + 118" :y="Y - 118" class="legende brique-t">quarantaine</text>
    </g>

    <!-- 3. dbt : couche intermédiaire, puis étoile -->
    <g :opacity="op(2)" class="anim">
      <rect :x="X[2] - 84" :y="Y - 22" width="40" height="44" class="forme" />
      <line :x1="X[2] - 34" :y1="Y" :x2="X[2] + 14" :y2="Y" class="trait-fin" marker-end="url(#pointe)" />
      <line v-for="(s, k) in sat" :key="'r' + k" :x1="X[2] + 36" :y1="Y" :x2="s.x" :y2="s.y" class="trait-fin" />
      <rect v-for="(s, k) in sat" :key="'s' + k" :x="s.x - 8" :y="s.y - 8" width="16" height="16" class="forme" />
      <rect :x="X[2] + 23" :y="Y - 13" width="26" height="26" class="forme-pleine" />
    </g>

    <!-- 4. Rapprochement -->
    <g :opacity="op(3)" class="anim">
      <rect :x="X[3] - 68" :y="Y - 42" width="72" height="52" class="forme" />
      <rect :x="X[3] - 4" :y="Y - 10" width="72" height="52" class="forme" />
      <line v-for="k in 2" :key="'a' + k" :x1="X[3] - 60" :x2="X[3] - 16" :y1="Y - 34 + k * 12" :y2="Y - 34 + k * 12" class="trait-fin" />
      <line v-for="k in 2" :key="'b' + k" :x1="X[3] + 4" :x2="X[3] + 48" :y1="Y - 2 + k * 12" :y2="Y - 2 + k * 12" class="trait-fin" />
    </g>

    <!-- 5. Tableau de bord -->
    <g :opacity="op(4)" class="anim">
      <rect :x="X[4] - 64" :y="Y - 48" width="128" height="84" class="forme" />
      <rect v-for="(h, k) in [22, 40, 30, 56, 46]" :key="k" :x="X[4] - 46 + k * 20" :y="Y + 26 - h" width="12" :height="h" class="barre" />
      <line :x1="X[4]" :y1="Y + 36" :x2="X[4]" :y2="Y + 50" class="trait" />
      <line :x1="X[4] - 26" :y1="Y + 50" :x2="X[4] + 26" :y2="Y + 50" class="trait" />
    </g>

    <!-- Noms, légendes, verbes -->
    <g v-for="(e, i) in etapes" :key="e.nom" :opacity="op(i)" class="anim">
      <text :x="X[i]" :y="Y + 106" class="nom">{{ e.nom }}</text>
      <template v-if="i === 2">
        <text :x="X[i]" :y="Y + 130" class="legende">dans PostgreSQL :</text>
        <text :x="X[i]" :y="Y + 152" class="legende">intermédiaire, puis étoile</text>
      </template>
      <text v-else :x="X[i]" :y="Y + 130" class="legende">{{ e.sous }}</text>
      <text :x="X[i]" :y="Y + 188" class="verbe">{{ e.verbe }}</text>
    </g>

    <!-- 6. Exécution quotidienne : le trait s'interrompt autour des étiquettes -->
    <g :opacity="op(5)" class="anim">
      <rect x="4" y="18" width="1160" height="396" class="cadre" />
      <rect x="988" y="2" width="164" height="32" fill="#fff" />
      <image href="/images/outils/docker.svg" x="1000" y="5" width="26" height="26" />
      <text x="1034" y="25" class="cadre-texte">Docker</text>
      <rect x="16" y="398" width="404" height="32" fill="#fff" />
      <image href="/images/outils/apacheairflow.svg" x="28" y="401" width="26" height="26" />
      <text x="62" y="421" class="cadre-texte">Airflow : exécutée chaque jour, 12 tâches</text>
    </g>
  </svg>
</template>

<style scoped>
.archi {
  display: block;
  margin: auto 0;
  font-family: 'Fira Sans', sans-serif;
}
.anim {
  transition: opacity 200ms ease;
}
.trait {
  stroke: #1a1a1a;
  stroke-width: 1.6;
  fill: none;
}
.trait-fin {
  stroke: #5c5c5c;
  stroke-width: 1.2;
  fill: none;
}
.trait-brique {
  stroke: var(--brique);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
}
.forme {
  fill: #fff;
  stroke: #1a1a1a;
  stroke-width: 1.6;
}
.forme-fond {
  fill: #fff;
  stroke: #9a9a9a;
  stroke-width: 1.2;
}
.forme-pleine {
  fill: var(--vert);
  stroke: var(--vert-fonce);
  stroke-width: 1.2;
}
.forme-brique {
  fill: #fff;
  stroke: var(--brique);
  stroke-width: 1.4;
}
.barre {
  fill: var(--vert);
}
.nom {
  font-size: 22px;
  font-weight: 600;
  text-anchor: middle;
  fill: #1a1a1a;
}
.legende {
  font-size: 18px;
  text-anchor: middle;
  fill: #5c5c5c;
}
.brique-t {
  fill: var(--brique);
}
.verbe {
  font-size: 28px;
  font-weight: 400;
  text-anchor: middle;
  fill: var(--vert);
}
.cadre {
  fill: none;
  stroke: #5c5c5c;
  stroke-width: 1.4;
  stroke-dasharray: 7 5;
}
.cadre-texte {
  font-size: 18px;
  fill: #1a1a1a;
}
</style>
