/**
 * Returns true when a link looks like a real URL (not a placeholder).
 */
export function isValidLink(value) {
  if (!value || typeof value !== 'string') return false
  const trimmed = value.trim()
  // Reject empty values and placeholder tokens like [YOUR GITHUB]
  if (!trimmed || trimmed.includes('[')) return false
  return (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  )
}

export function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const group = item[key] || 'Other'
    if (!acc[group]) acc[group] = []
    acc[group].push(item)
    return acc
  }, {})
}

export function orderedGroups(items, key, preferredOrder = []) {
  const groups = groupBy(items, key)
  const keys = Object.keys(groups)
  const ordered = [
    ...preferredOrder.filter((name) => keys.includes(name)),
    ...keys.filter((name) => !preferredOrder.includes(name)),
  ]
  return ordered.map((name) => ({ name, items: groups[name] }))
}

export function scrollToId(id) {
  const el = document.getElementById(id.replace('#', ''))
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
