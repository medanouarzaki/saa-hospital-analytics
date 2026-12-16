<script setup lang="ts">
import { auteur } from '../identite'
</script>

<template>
  <div class="merci">
    <img src="/images/INSEA-logo.png" alt="Logo de l’INSEA" class="logo" />
    <div class="grand">Merci de votre attention</div>
    <div class="filet" />
    <div class="intitule">Chaîne de données décisionnelle pour le Service d’Accueil et d’Admission</div>
    <div class="lieu">Hôpital Sidi Saïd, Meknès — stage d’application 2026</div>
    <div class="auteur">{{ auteur }}</div>
  </div>
</template>

<style scoped>
.merci {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  font-family: 'Fira Sans', sans-serif;
  background: #fff;
  text-align: center;
}
.logo {
  height: 96px;
  margin-bottom: 18px;
}
.grand {
  font-size: 48px;
  font-weight: 600;
}
.filet {
  width: 180px;
  height: 2px;
  background: var(--vert);
}
.intitule {
  font-size: 26px;
}
.lieu {
  font-size: 22px;
  color: var(--gris);
}
.auteur {
  margin-top: 14px;
  font-size: 24px;
  font-weight: 600;
}
</style>
