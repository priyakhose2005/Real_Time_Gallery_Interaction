import { create } from 'zustand'

const ADJECTIVES = ['Amber', 'Quiet', 'Bright', 'Lucky', 'Swift', 'Gentle', 'Bold', 'Mellow']
const ANIMALS = ['Otter', 'Falcon', 'Lynx', 'Heron', 'Fox', 'Sparrow', 'Panther', 'Wren']
const COLORS = ['#3B6EF0', '#F0743B', '#2FAE6B', '#C23BF0', '#F0C93B', '#3BC5F0', '#F03B6E', '#7A3BF0']

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function makeIdentity() {
  return {
    id: crypto.randomUUID(),
    name: `${randomFrom(ADJECTIVES)} ${randomFrom(ANIMALS)}`,
    color: randomFrom(COLORS),
  }
}

// Persist the random identity for the tab session only (per assignment's
// "basic user identity" bonus) — not real auth, just enough to attribute
// reactions/comments to a consistent name+color per visitor.
const STORAGE_KEY = 'gallery-user-identity'

function loadIdentity() {
  try {
    const cached = sessionStorage.getItem(STORAGE_KEY)
    if (cached) return JSON.parse(cached)
  } catch {
    // ignore storage errors
  }
  const fresh = makeIdentity()
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
  } catch {
    // ignore storage errors
  }
  return fresh
}

export const useAppStore = create((set) => ({
  user: loadIdentity(),
  activeImage: null,
  setActiveImage: (image) => set({ activeImage: image }),
  clearActiveImage: () => set({ activeImage: null }),
}))
