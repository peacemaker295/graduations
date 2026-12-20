import records from './guests.json'

const guests = new Map()
for (const { slug, name, message } of records) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid guest slug: ${slug}`)
  }
  if (guests.has(slug)) throw new Error(`Duplicate guest slug: ${slug}`)
  if (typeof name !== 'string' || !name.trim() || typeof message !== 'string' || !message.trim()) {
    throw new Error(`Guest "${slug}" needs a name and a message.`)
  }
  guests.set(slug, { name: name.trim(), message: message.trim() })
}

export function findGuest(slug) {
  return guests.get(slug)
}

export function guestSlugs() {
  return Array.from(guests.keys(), slug => ({ slug }))
}
