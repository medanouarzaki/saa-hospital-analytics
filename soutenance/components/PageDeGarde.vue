<script setup lang="ts">
import { auteur } from '../identite'
</script>

<template>
  <div class="garde">
    <header class="bandeau">
      <img class="logo-insea" src="/images/INSEA-logo.png" alt="Logo de l'INSEA" />
      <div class="institution">
        <div class="nom">Institut National de Statistique et d’Économie Appliquée</div>
        <div class="etq">Rabat</div>
      </div>
      <img class="logo-hcp" src="/images/HCP-logo.png" alt="Logo du Haut-Commissariat au Plan" />
    </header>

    <main class="centre">
      <div class="mention">Soutenance du stage d’application</div>
      <h1 class="intitule">
        Conception et mise en œuvre d’une chaîne de données décisionnelle
        pour le Service d’Accueil et d’Admission&#8239;: de la modélisation à la restitution
      </h1>
      <div class="lieu">Service d’Accueil et d’Admission — Hôpital Sidi Saïd, Meknès</div>
    </main>

    <footer class="bas">
      <div class="col">
        <div class="etq">Présenté par</div>
        <div class="auteur">{{ auteur }}</div>
        <div class="etq">Filière Data &amp; Software Engineering</div>
      </div>
      <div class="col droite">
        <div class="ligne">Année universitaire 2025-2026</div>
        <div class="etq">Stage du 20 juillet au 31 août 2026</div>
        <div class="etq">Soutenance : 17 décembre 2026</div>
      </div>
    </footer>
    <div class="bande" />
  </div>
</template>

<style scoped>
.garde {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 36px 84px 0;
  background: #fff;
}
.bandeau {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--gris-filet);
}
.logo-insea {
  height: 62px;
}
.institution .nom {
  font-size: 18px;
  font-weight: 600;
  font-variant: small-caps;
  letter-spacing: 0.02em;
}
.logo-hcp {
  height: 32px;
  margin-left: auto;
}
.centre {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.mention {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 18px;
}
.intitule {
  font-size: 40px !important;
  line-height: 1.22 !important;
  font-weight: 700 !important;
  letter-spacing: -0.015em;
  max-width: 1020px !important;
  margin: 0 0 22px !important;
  text-wrap: balance;
}
.lieu {
  font-size: 23px;
  color: var(--gris);
}
.bas {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 30px;
}
.col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.droite {
  text-align: right;
}
.auteur {
  font-size: 24px;
  font-weight: 600;
}
.ligne {
  font-size: 18px;
  font-weight: 600;
}
.bande {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 10px;
  background: var(--accent);
}
</style>
