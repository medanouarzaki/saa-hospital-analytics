<script setup lang="ts">
import { auteur } from '../identite'
</script>

<template>
  <div class="merci">
    <div class="centre">
      <div class="grand">Merci de votre attention</div>
      <div class="filet" />
      <div class="intitule">Chaîne de données décisionnelle pour le Service d’Accueil et d’Admission</div>
      <div class="etq">Hôpital Sidi Saïd, Meknès · stage d’application 2026</div>
      <div class="auteur">{{ auteur }}</div>
    </div>
    <div class="bande" />
  </div>
</template>

<style scoped>
.merci {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 0 96px;
  background: #fff;
}
.grand {
  font-size: 52px;
  font-weight: 750;
  letter-spacing: -0.02em;
}
.filet {
  width: 96px;
  height: 4px;
  background: var(--accent);
  margin: 26px 0;
}
.intitule {
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 6px;
}
.auteur {
  margin-top: 30px;
  font-size: 22px;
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
