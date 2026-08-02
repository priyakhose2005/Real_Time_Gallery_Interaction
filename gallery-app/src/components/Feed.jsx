import { db } from '../lib/instant'
import { useAppStore } from '../store/useAppStore'
import { timeAgo } from '../lib/utils'

function FeedItem({ event, onFocus }) {
  const isReaction = event.type === 'reaction'
  return (
    <button
      onClick={() => onFocus(event)}
      className="focus-ring flex w-full items-center gap-3 rounded-xl p-2.5 text-left hover:bg-white animate-slideIn"
    >
      <img
        src={event.imageThumb}
        alt=""
        className="h-11 w-11 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm">
          <span className="font-medium" style={{ color: event.userColor }}>
            {event.userName}
          </span>{' '}
          {isReaction ? (
            <>reacted {event.emoji} to an image</>
          ) : (
            <>commented: <span className="text-ink/60">"{event.text}"</span></>
          )}
        </p>
        <p className="text-[11px] text-ink/35">{timeAgo(event.createdAt)}</p>
      </div>
    </button>
  )
}

export default function Feed() {
  const setActiveImage = useAppStore((s) => s.setActiveImage)

  const { isLoading, error, data } = db.useQuery({
    feedEvents: {
      $: { order: { createdAt: 'desc' }, limit: 60 },
    },
  })

  const events = data?.feedEvents ?? []

  const handleFocus = (event) => {
    // We only stored id/thumb in the feed event, but that's enough to open
    // the modal — the modal itself streams full reactions/comments by id.
    if (!event.imageId || !event.imageThumb) return
    setActiveImage({
      id: event.imageId,
      thumb: event.imageThumb,
      regular: event.imageThumb,
      alt: 'Gallery image',
      author: null,
    })
  }

  return (
    <div className="rounded-2xl border border-line bg-paper">
      <div className="border-b border-line px-4 py-3">
        <h2 className="font-display text-lg">Live activity</h2>
        <p className="text-xs text-ink/40">Every reaction and comment, as it happens</p>
      </div>

      <div className="max-h-[70vh] overflow-y-auto p-2 space-y-1">
        {error && <p className="p-3 text-sm text-red-500">Couldn't load the feed.</p>}

        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 animate-pulse">
              <div className="h-11 w-11 rounded-lg bg-line" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded bg-line" />
                <div className="h-2 w-1/4 rounded bg-line" />
              </div>
            </div>
          ))}

        {!isLoading && events.length === 0 && (
          <p className="p-3 text-sm text-ink/40">
            Nothing yet — react or comment on an image to start the feed.
          </p>
        )}

        {events.map((event) => (
          <FeedItem key={event.id} event={event} onFocus={handleFocus} />
        ))}
      </div>
    </div>
  )
}
