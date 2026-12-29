// A tiny, offline example. It never opens mail or writes files.
import { pathToFileURL } from 'node:url'

const clients = new Set(['CL-042', 'CL-107'])

export function route(subject) {
  const tags = [...subject.matchAll(/\[(CL-\d{3})\]/gi)]
  const ids = new Set(tags.map(match => match[1].toUpperCase()))
  if (!ids.size) return 'Review / Missing ID'
  if (ids.size > 1) return 'Review / Conflicting IDs'
  const [id] = ids
  if (!clients.has(id)) return 'Review / Unknown client'
  return `Clients/${id}/agreement.pdf`
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const subjects = process.argv.slice(2)
  const samples = [
    '[CL-042] Signed agreement',
    'Re: Fwd: Signed agreement',
    '[CL-042] Revised agreement for [CL-107]'
  ]
  for (const subject of subjects.length ? subjects : samples) {
    console.log(subject, '->', route(subject))
  }
}
