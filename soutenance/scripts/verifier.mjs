// Contrôle de la présentation servie localement (npx slidev --port 3030) :
//  - aucune requête réseau ne sort de localhost ;
//  - corps des diapositives principales : au plus 30 mots hors titre et hors étiquettes de schéma ;
//  - aucun nom d'outil ni terme technique hors des mentions grises (.outil), diapositives 2 à 12 ;
//  - aucun « je » ni « nous » sur les diapositives ;
//  - tailles minimales : titre >= 34 px, texte >= 16 px partout ;
//  - aucun élément ne déborde du canevas de 1280 x 720.
import { chromium } from 'playwright-chromium'

const BASE = process.env.BASE ?? 'http://localhost:3030'
const PRINCIPALES = 13
const TOTAL = 21
const JARGON = ['dbt', 'airflow', 'postgresql', 'splink', 'fellegi', 'scd2', 'f-mesure', 'etl', 'dag', 'streamlit', 'docker', 'python']

const navigateur = await chromium.launch()
const page = await navigateur.newPage({ viewport: { width: 1280, height: 720 } })
const externes = new Set()
page.on('request', (r) => {
  const u = new URL(r.url())
  if (!['localhost', '127.0.0.1'].includes(u.hostname) && !u.protocol.startsWith('data') && !u.protocol.startsWith('blob')) externes.add(r.url())
})

const problemes = []
for (let n = 1; n <= TOTAL; n++) {
  await page.goto(`${BASE}/${n}?clicks=99`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const r = await page.evaluate(({ JARGON, n, PRINCIPALES }) => {
    const racine = document.querySelector('.slidev-page.slidev-page-' + n) ?? document.querySelector('.slidev-page')
    const canevas = racine.closest('#slide-content') ?? racine
    const cadre = canevas.getBoundingClientRect()
    const echelle = cadre.width / 1280
    const visible = (el) => {
      const st = getComputedStyle(el)
      if (st.display === 'none' || st.visibility === 'hidden') return false
      let e = el
      while (e && e !== racine) { if (parseFloat(getComputedStyle(e).opacity) === 0) return false; e = e.parentElement }
      return el.getClientRects().length > 0
    }
    const textes = []
    const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT)
    while (marcheur.nextNode()) {
      const t = marcheur.currentNode
      if (!t.textContent.trim()) continue
      const el = t.parentElement
      if (!visible(el) || el.closest('style,script,.numero')) continue
      textes.push({ el, t: t.textContent })
    }
    const corps = textes.filter(({ el }) => !el.closest('h1,.etq,.outil,.schema,.kicker,.etat'))
    const mots = corps.map((x) => x.t).join(' ').match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) ?? []
    const motsLarges = (textes.filter(({ el }) => !el.closest('h1,.etq,.outil,.kicker,.etat')).map((x) => x.t).join(' ').match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) ?? []).length
    const horsOutil = textes.filter(({ el }) => !el.closest('.outil')).map((x) => x.t).join(' ').toLowerCase()
    const jargon = n >= 2 && n <= 12 ? JARGON.filter((j) => new RegExp(`(^|[^\\p{L}])${j}([^\\p{L}]|$)`, 'u').test(horsOutil)) : []
    const tout = textes.map((x) => x.t).join(' ')
    const pronoms = (tout.match(/(^|[^\p{L}])(je|j’|j'|nous)(?=[^\p{L}]|$)/giu) ?? []).map((s) => s.trim())
    let minTaille = 99, minEl = ''
    let titre = null
    for (const { el, t } of textes) {
      const px = parseFloat(getComputedStyle(el).fontSize)
      if (el.closest('h1')) titre = Math.min(titre ?? 99, px)
      if (px < minTaille) { minTaille = px; minEl = t.trim().slice(0, 40) }
    }
    const debords = []
    for (const el of racine.querySelectorAll('*')) {
      if (!visible(el) || el.closest('svg') || el.closest('.capture')) continue
      const b = el.getBoundingClientRect()
      if (b.width === 0 || b.height === 0) continue
      const x0 = (b.left - cadre.left) / echelle, y0 = (b.top - cadre.top) / echelle
      const x1 = (b.right - cadre.left) / echelle, y1 = (b.bottom - cadre.top) / echelle
      if (x0 < -1 || y0 < -1 || x1 > 1281 || y1 > 721) debords.push(`${el.tagName.toLowerCase()}.${el.className} [${x0.toFixed(0)},${y0.toFixed(0)} → ${x1.toFixed(0)},${y1.toFixed(0)}]`)
      if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow === 'visible' && el.children.length === 0) debords.push(`texte large : ${el.textContent.trim().slice(0, 40)}`)
    }
    return { mots: mots.length, motsLarges, jargon, pronoms, minTaille, minEl, titre, debords: debords.slice(0, 5), principale: n <= PRINCIPALES }
  }, { JARGON, n, PRINCIPALES })
  const notes = []
  if (r.principale && n > 1 && n < PRINCIPALES && r.mots > 30) notes.push(`${r.mots} mots dans le corps`)
  if (r.jargon.length) notes.push(`jargon : ${r.jargon.join(', ')}`)
  if (r.pronoms.length) notes.push(`pronoms : ${r.pronoms.join(', ')}`)
  if (r.minTaille < 16) notes.push(`texte à ${r.minTaille}px (« ${r.minEl} »)`)
  if (r.titre !== null && r.titre < 34) notes.push(`titre à ${r.titre}px`)
  if (r.debords.length) notes.push(`débords : ${r.debords.join(' | ')}`)
  console.log(`${String(n).padStart(2)}  corps ${String(r.mots).padStart(3)} mots (${String(r.motsLarges).padStart(3)} avec schémas) · min ${r.minTaille}px · titre ${r.titre ?? '—'}px  ${notes.length ? '✗ ' + notes.join(' ; ') : '✓'}`)
  if (notes.length) problemes.push(n)
}
await navigateur.close()
console.log(`\nRequêtes hors localhost : ${externes.size}`)
for (const u of externes) console.log('  ' + u)
console.log(problemes.length || externes.size ? `\nÀ corriger : ${problemes.join(', ')}` : '\nTout passe.')
process.exitCode = problemes.length || externes.size ? 1 : 0
