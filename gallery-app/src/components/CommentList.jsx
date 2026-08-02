import { useState } from 'react'
import { db, addComment, deleteComment } from '../lib/instant'
import { useAppStore } from '../store/useAppStore'
import { timeAgoShort } from '../lib/utils'

function timeAgo(ts) {
  return timeAgoShort(ts)
}

export default function CommentList({ image }) {
  const user = useAppStore((s) => s.user)
  const [draft, setDraft] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { isLoading, error, data } = db.useQuery({
    comments: {
      $: { where: { imageId: image.id } },
    },
  })

  const comments = [...(data?.comments ?? [])].sort((a, b) => a.createdAt - b.createdAt)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text || submitting) return
    if (text.length > 280) {
      return
    }
    setSubmitting(true)
    try {
      await addComment({ imageId: image.id, text, imageThumb: image.thumb, user })
      setDraft('')
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to submit comment:', err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {error && <p className="text-sm text-red-500">Couldn't load comments.</p>}

        {isLoading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-2 animate-pulse">
              <div className="h-7 w-7 rounded-full bg-line" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2.5 w-24 rounded bg-line" />
                <div className="h-2.5 w-40 rounded bg-line" />
              </div>
            </div>
          ))}

        {!isLoading && comments.length === 0 && (
          <p className="text-sm text-ink/40">No comments yet — say something first.</p>
        )}

        {comments.map((c) => (
          <div key={c.id} className="group flex gap-2 animate-slideIn">
            <div
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
              style={{ backgroundColor: c.userColor }}
            >
              {c.userName?.[0] ?? '?'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium text-ink">{c.userName}</span>
                <span className="text-[11px] text-ink/35">{timeAgo(c.createdAt)}</span>
                {c.userName === user.name && (
                  <button
                    onClick={() => deleteComment(c.id)}
                    className="ml-auto text-[11px] text-ink/30 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100 focus-ring"
                  >
                    delete
                  </button>
                )}
              </div>
              <p className="text-sm text-ink/80 break-words">{c.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-line p-3">
        <div className="flex items-center gap-2">
          <div
            className="h-7 w-7 shrink-0 rounded-full text-[11px] font-semibold text-white flex items-center justify-center"
            style={{ backgroundColor: user.color }}
          >
            {user.name[0]}
          </div>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a comment…"
            maxLength={280}
            className="focus-ring flex-1 rounded-full border border-line bg-white px-3.5 py-2 text-sm outline-none placeholder:text-ink/35"
          />
          <button
            type="submit"
            disabled={!draft.trim() || submitting}
            className="focus-ring rounded-full bg-ink px-3.5 py-2 text-sm font-medium text-white disabled:opacity-30"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  )
}
