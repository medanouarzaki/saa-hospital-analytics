// Copie le logo et les captures du tableau de bord depuis le rapport.
// Les images restent suivies sous report/figures/ seulement ; ici, elles sont des copies locales.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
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
  'tableau-de-bord/page-rendez-vous.png',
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
