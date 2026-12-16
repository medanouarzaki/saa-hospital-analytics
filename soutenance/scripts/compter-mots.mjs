// Compte les mots du script parlé (notes du présentateur), diapositive par diapositive,
// et écrit le script complet dans script.md.
// Cible : diapositives 1 à 17, entre 1 250 et 1 300 mots, à environ 130 mots par minute.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseSync } from '@slidev/parser'

const ici = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(join(ici, 'slides.md'), 'utf8')
const { slides } = parseSync(source, join(ici, 'slides.md'))

// Durées prévues (secondes) des diapositives principales.
const durees = [15, 15, 35, 40, 45, 35, 45, 45, 70, 55, 50, 45, 55, 50, 40, 40, 5]
const titresDeRepli = { 1: 'Page de garde', 17: 'Merci de votre attention' }
const MOTS_PAR_MINUTE = 130

const nettoyer = (note) => (note ?? '').replace(/\[click(:\d+)?\]/g, '').replace(/\s+/g, ' ').trim()
const compter = (texte) => (texte.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) ?? []).length

let total = 0
const lignes = []
const md = ['# Script de la soutenance', '', 'Texte des notes du présentateur, diapositive par diapositive.', '']
slides.forEach((s, i) => {
  const n = i + 1
  const fm = s.frontmatter ?? {}
  const titre = (s.title || titresDeRepli[n] || '').replace(/\s+/g, ' ').trim()
  const texte = nettoyer(s.note)
  const mots = compter(texte)
  const principal = n <= durees.length
  if (principal) total += mots
  const cible = principal ? Math.round((durees[i] * MOTS_PAR_MINUTE) / 60) : null
  const repere = fm.annexe ?? String(n)
  lignes.push(`${repere.padStart(3)}  ${String(mots).padStart(4)} mots${cible ? `  (cible ≈ ${cible}, ${durees[i]} s)` : ''}  ${titre}`)
  md.push(`## ${repere}. ${titre}`, '')
  if (principal) md.push(`*${mots} mots, environ ${Math.round((mots / MOTS_PAR_MINUTE) * 60)} s*`, '')
  if (fm.annexe) md.push('*Annexe : réponse courte à la question probable.*', '')
  md.push(...(s.note ?? '').trim().split(/\n\s*\n/).map((p) => nettoyer(p)).filter(Boolean).flatMap((p) => [p, '']))
})

console.log(lignes.join('\n'))
console.log(`\nTotal des diapositives 1 à 17 : ${total} mots, soit ${(total / MOTS_PAR_MINUTE).toFixed(1)} min à ${MOTS_PAR_MINUTE} mots par minute.`)
const ok = total >= 1250 && total <= 1300
console.log(ok ? 'Dans la fourchette 1 250 – 1 300.' : 'HORS de la fourchette 1 250 – 1 300.')

md.splice(3, 0, `Total des diapositives 1 à 17 : ${total} mots (environ ${(total / MOTS_PAR_MINUTE).toFixed(1)} minutes).`, '')
writeFileSync(join(ici, 'script.md'), md.join('\n'))
process.exitCode = ok ? 0 : 1
