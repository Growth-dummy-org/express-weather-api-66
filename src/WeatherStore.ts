// Node/Express + TypeScript weather API (build variant 5)

export interface Weather {
  id: number
  name: string
  status?: string
}

const items: Weather[] = []
let seq = 0

export function all(): Weather[] {
  return items
}

export function add(name: string): Weather {
  const item: Weather = { id: ++seq, name }
  items.push(item)
  return item
}
