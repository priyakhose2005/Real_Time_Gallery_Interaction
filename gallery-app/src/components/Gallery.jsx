import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchPhotos } from '../lib/unsplash'
import { useInfiniteScrollTrigger } from '../hooks/useInfiniteScrollTrigger'
import ImageCard from './ImageCard'

export default function Gallery() {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['photos'],
    queryFn: ({ pageParam }) => fetchPhotos({ pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  })

  const sentinelRef = useInfiniteScrollTrigger(
    () => {
      if (hasNextPage && !isFetchingNextPage) fetchNextPage()
    },
    { enabled: hasNextPage },
  )

  const photos = data?.pages.flatMap((p) => p.photos) ?? []

  if (isError) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-600">Couldn't load images.</p>
        <p className="mt-1 text-sm text-red-500">
          {error?.message ?? 'Check that VITE_UNSPLASH_ACCESS_KEY is set correctly.'}
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {isLoading &&
          Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl bg-line aspect-square"
            />
          ))}

        {!isLoading &&
          photos.map((photo) => (
            <ImageCard key={photo.id} image={photo} />
          ))}
      </div>

      <div ref={sentinelRef} className="h-10 flex items-center justify-center">
        {isFetchingNextPage && (
          <span className="text-xs text-ink/40">Loading more…</span>
        )}
      </div>
    </div>
  )
}
