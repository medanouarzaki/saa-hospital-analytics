# Soutenance — présentation Slidev

- Installer et lancer : `npm install`, puis `npm run dev` (ouvre http://localhost:3030). Aucune connexion Internet requise.
- Le logo et les captures sont copiés depuis `report/figures/` au lancement ; le nom de l'auteur vient de `identite.local.json` (non suivi).
- Mode présentateur (notes et chronomètre) : touche `p`, ou http://localhost:3030/presenter.
- Touches utiles : flèches ou espace pour avancer, `o` pour la vue d'ensemble, `f` pour le plein écran, `g` pour aller à une diapositive.
- Export PDF (état final des révélations) : `npm run export` → `exports/soutenance.pdf`.
- Export PNG avec les états intermédiaires : `npx slidev export --format png --with-clicks --output exports/png`.
- Script parlé : notes de chaque diapositive, compté et réécrit dans `script.md` par `npm run mots`.
- Contrôle (serveur lancé) : `node scripts/verifier.mjs` — réseau local seul, tailles, débordements, mots du corps.
