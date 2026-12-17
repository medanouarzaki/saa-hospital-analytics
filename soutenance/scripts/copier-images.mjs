// Copie le logo et les captures du tableau de bord depuis le rapport.
// Les images restent suivies sous report/figures/ seulement ; ici, elles sont des copies locales.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ici = dirname(fileURLToPath(import.meta.url))
const figures = join(ici, '..', '..', 'report', 'figures')
const cible = join(ici, '..', 'public', 'images')
mkdirSync(cible, { recursive: true })

const fichiers = [
  'logos/INSEA-logo.png',
  'logos/HCP-logo.png',
  'tableau-de-bord/page-activite.png',
  'tableau-de-bord/page-rendez-vous-graphiques.png',
  'tableau-de-bord/page-donnees.png',
  'tableau-de-bord/page-sejours.png',
]
for (const f of fichiers) {
  const source = join(figures, f)
  if (!existsSync(source)) {
    console.warn(`image absente : ${f}`)
    continue
  }
  copyFileSync(source, join(cible, f.split('/').pop()))
}
console.log(`${fichiers.length} images copiées vers public/images/`)

// Logos des outils : paquet simple-icons (CC0), en couleur de marque. Copiés, jamais suivis.
// Version 15.22.0 : la dernière qui porte encore l'icône dbt. Splink n'a pas d'icône : il reste en texte.
const icones = join(ici, '..', 'node_modules', 'simple-icons', 'icons')
const outils = join(cible, 'outils')
mkdirSync(outils, { recursive: true })
const si = await import('simple-icons')
const slugs = { dbt: 'siDbt', python: 'siPython', postgresql: 'siPostgresql', apacheairflow: 'siApacheairflow', streamlit: 'siStreamlit', docker: 'siDocker', duckdb: 'siDuckdb' }
const marques = Object.fromEntries(Object.entries(slugs).map(([slug, nom]) => [slug, si[nom].hex]))
for (const [slug, hex] of Object.entries(marques)) {
  let svg = readFileSync(join(icones, `${slug}.svg`), 'utf8').replace('<path ', `<path fill="#${hex}" `)
  writeFileSync(join(outils, `${slug}.svg`), svg)
}
console.log(`${Object.keys(marques).length} logos d'outils copiés vers public/images/outils/`)
