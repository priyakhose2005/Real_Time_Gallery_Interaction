import { useMemo, useState, useCallback } from 'react'
import { db, addReaction, deleteReaction } from '../lib/instant'
import { useAppStore } from '../store/useAppStore'

const QUICK_EMOJIS = ['❤️', '😂', '🔥', '😮', '👏']

/**
 * Shows live reaction counts for one image and lets the current user add
 * or remove their own reaction. Reads are live via db.useQuery, so every
 * tab viewing the same image updates instantly.
 */
export default function EmojiBar({ image, size = 'md', onOpenPicker }) {
  const user = useAppStore((s) => s.user)
  const [pending, setPending] = useState(false)

  const { isLoading, error, data } = db.useQuery({
    reactions: { $: { where: { imageId: image.id } } },
  })

  const reactions = data?.reactions ?? []

  const grouped = useMemo(() => {
    const map = new Map()
    for (const r of reactions) {
      const entry = map.get(r.emoji) ?? { emoji: r.emoji, count: 0, mine: null }
      entry.count += 1
      if (r.userName === user.name) entry.mine = r.id
      map.set(r.emoji, entry)
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count)
  }, [reactions, user.name])

  const handleReact = useCallback(
    async (emoji) => {
      if (pending) return
      // If the user already reacted with this emoji, tapping again removes it.
      const existing = grouped.find((g) => g.emoji === emoji && g.mine)
      setPending(true)
      try {
        if (existing) {
          await deleteReaction(existing.mine)
        } else {
          await addReaction({ imageId: image.id, emoji, imageThumb: image.thumb, user })
        }
      } finally {
        setPending(false)
      }
    },
    [grouped, image.id, image.thumb, user],
  )

  const chipClass =
    size === 'sm'
      ? 'text-xs px-2 py-0.5 gap-1'
      : 'text-sm px-2.5 py-1 gap-1.5'

  if (error) {
    return <p className="text-xs text-red-500">Couldn't load reactions.</p>
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {isLoading &&
        Array.from({ length: 3 }).map((_, i) => (
          <span
            key={i}
            className="h-6 w-10 rounded-full bg-line/70 animate-pulse"
          />
        ))}

      {!isLoading &&
        grouped.map((g) => (
          <button
            key={g.emoji}
            onClick={() => handleReact(g.emoji)}
            className={`focus-ring flex items-center rounded-full border transition-colors ${chipClass} ${
              g.mine
                ? 'bg-accentSoft border-accent text-accent'
                : 'bg-white border-line text-ink hover:border-accent/50'
            }`}
          >
            <span>{g.emoji}</span>
            <span className="font-medium">{g.count}</span>
          </button>
        ))}

      {!isLoading &&
        QUICK_EMOJIS.filter((e) => !grouped.some((g) => g.emoji === e))
          .slice(0, size === 'sm' ? 2 : 5)
          .map((e) => (
            <button
              key={e}
              onClick={() => handleReact(e)}
              disabled={pending}
              className={`focus-ring rounded-full border border-dashed border-line text-ink/40 hover:text-ink hover:border-ink/40 transition-colors ${chipClass}`}
            >
              {e}
            </button>
          ))}

      {onOpenPicker && (
        <button
          onClick={onOpenPicker}
          className="focus-ring rounded-full border border-dashed border-line px-2 py-1 text-xs text-ink/40 hover:text-ink hover:border-ink/40"
        >
          + more
        </button>
      )}
    </div>
  )
}
