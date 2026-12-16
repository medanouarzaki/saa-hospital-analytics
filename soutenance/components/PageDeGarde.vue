<script setup lang="ts">
import { auteur } from '../identite'
</script>

<template>
  <div class="garde">
    <header class="tete">
      <img class="insea" src="/images/INSEA-logo.png" alt="Logo de l’INSEA" />
      <div class="institutions">
        <div>Royaume du Maroc</div>
        <div>Haut-Commissariat au Plan</div>
        <div class="fort">Institut National de Statistique et d’Économie Appliquée</div>
      </div>
      <img class="hcp" src="/images/HCP-logo.png" alt="Logo du Haut-Commissariat au Plan" />
    </header>
    <div class="filet" />

    <div class="centre">
      <div class="mention">Soutenance du stage d’application</div>
      <div class="filet court" />
      <h1 class="intitule">
        Conception et mise en œuvre d’une chaîne de données décisionnelle
        pour le Service d’Accueil et d’Admission&#8239;: de la modélisation à la restitution
      </h1>
      <div class="filet court" />
    </div>

    <div class="colonnes">
      <div>
        <div class="intit">Réalisé par&#8239;:</div>
        <div class="valeur">{{ auteur }}</div>
        <div class="intit">Filière Data &amp; Software Engineering</div>
      </div>
      <div class="droite">
        <div class="intit">Organisme d’accueil&#8239;:</div>
        <div class="valeur">Hôpital Sidi Saïd, Meknès</div>
        <div class="intit">Stage du 20 juillet au 31 août 2026</div>
      </div>
    </div>
    <div class="derniere">Année universitaire 2025-2026 — Soutenance du 17 décembre 2026</div>
  </div>
</template>

<style scoped>
.garde {
  position: absolute;
  inset: 0;
  padding: 30px 72px 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Fira Sans', sans-serif;
  color: var(--encre);
  background: #fff;
}
.tete {
  width: 100%;
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  align-items: center;
}
.insea {
  height: 78px;
  justify-self: start;
}
.hcp {
  height: 34px;
  justify-self: end;
}
.institutions {
  text-align: center;
  font-size: 18px;
  line-height: 1.35;
  color: var(--gris);
}
.institutions .fort {
  color: var(--encre);
  font-weight: 600;
}
.filet {
  width: 100%;
  height: 2px;
  background: var(--vert);
  margin-top: 16px;
}
.filet.court {
  width: 180px;
  height: 2px;
  margin: 0;
}
.centre {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  text-align: center;
  padding-bottom: 12px;
}
.mention {
  font-size: 24px;
  font-weight: 600;
  color: var(--vert);
}
.intitule {
  font-size: 38px;
  line-height: 1.25;
  font-weight: 600;
  margin: 0;
  max-width: 1040px;
  white-space: normal;
  text-wrap: balance;
}
.intitule::after {
  display: none !important;
}
.lieu {
  font-size: 24px;
  color: var(--gris);
}
.colonnes {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  font-size: 20px;
  line-height: 1.4;
}
.intit {
  color: var(--gris);
}
.valeur {
  font-size: 24px;
  font-weight: 600;
}
.valeur-ligne {
  color: var(--encre);
}
.droite {
  text-align: right;
}
.derniere {
  width: 100%;
  margin-top: 16px;
  padding-top: 10px;
  border-top: 1px solid var(--filet);
  text-align: center;
  font-size: 18px;
  color: var(--gris);
}
</style>
