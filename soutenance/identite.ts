// Le nom de l'auteur vient d'un fichier local jamais suivi (identite.local.json),
// comme report/noms.tex pour le rapport. Sans lui, la valeur de repli s'affiche.
const fichiers = import.meta.glob('./identite.local.json', { eager: true, import: 'default' })
const brut = Object.values(fichiers)[0] as { auteur?: string } | undefined

export const auteur: string = brut?.auteur?.trim() || 'Prénom NOM'
