import type { Site } from '../data/sites'

/** Lowercase words without accents: "Résumé, Genève" → ["resume", "geneve"]. */
export function words(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

/** Whether a and b differ by at most one letter added, removed, changed, or two neighbours swapped. */
function withinOneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (i === a.length && a.length === b.length) return true
  if (a.length === b.length) {
    const swapped = a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)
    return swapped || a.slice(i + 1) === b.slice(i + 1)
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a]
  return short.slice(i) === long.slice(i + 1)
}

// Shorter typed words must be exact: "cv" would match almost anything, and "case" would match "career".
const TYPO_MIN_LENGTH = 5

/** Whether a typed word starts `word`, allowing one typo in typed words of TYPO_MIN_LENGTH letters or more. */
function startsWord(typed: string, word: string): boolean {
  if (word.startsWith(typed)) return true
  if (typed.length < TYPO_MIN_LENGTH) return false
  return [typed.length - 1, typed.length, typed.length + 1].some(
    (n) => n <= word.length && withinOneEdit(typed, word.slice(0, n)),
  )
}

// Words a question is padded with (English and French), ignored by the search. Some would otherwise match
// by their first letters: "in" → "interactive", "me" → "medium", "for" → "formation".
const FILLER = new Set(
  `fabien gautreault
  a an the and or of to in on at for with by from as is are was were be been being am do does did done has have had
  he him his she her they them their it its this that these those i me my you your we our what who whom whose which
  where when why how can could would should will shall may might must tell show give find get see let any some all
  more most much very there here please summarize about
  le la les l un une des de du d et ou en au aux est sont etait ce cet cette ces que qui quoi quel quelle quels
  quelles comment pourquoi ou quand son sa ses il elle ils elles lui leur leurs pour sur avec dans par se`.split(/\s+/),
)

/** The words of a query the search looks for: without filler words or single letters. */
function queryWords(query: string): string[] {
  return words(query).filter((w) => w.length > 1 && !FILLER.has(w))
}

/** How many words of the query start a word of the site's title or related words. */
function score(site: Site, typed: string[]): number {
  const own = words([site.title, ...site.keywords].join(' '))
  return typed.filter((t) => own.some((word) => startsWord(t, word))).length
}

/** The sites a query selects: those matching the most of its words. None when no word matches any site. */
export function selectSites(sites: Site[], query: string): Site[] {
  const typed = queryWords(query)
  const scores = sites.map((s) => score(s, typed))
  const best = Math.max(0, ...scores)
  return best ? sites.filter((_, i) => scores[i] === best) : []
}
