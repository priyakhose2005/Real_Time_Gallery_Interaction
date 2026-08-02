import { useEffect } from 'react'
import EmojiBar from './EmojiBar'
import CommentList from './CommentList'
import { useAppStore } from '../store/useAppStore'

export default function ImageModal() {
  const image = useAppStore((s) => s.activeImage)
  const clearActiveImage = useAppStore((s) => s.clearActiveImage)

  useEffect(() => {
    if (!image) return
    const onKey = (e) => {
      if (e.key === 'Escape') clearActiveImage()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [image, clearActiveImage])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      onClick={clearActiveImage}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-5xl h-[85vh] overflow-hidden rounded-2xl bg-paper shadow-2xl animate-pop"
      >
        <div className="hidden md:flex md:w-2/3 items-center justify-center bg-black">
          <img
            src={image.regular}
            alt={image.alt}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="flex w-full md:w-1/3 flex-col">
          <div className="flex items-center justify-between border-b border-line p-4">
            <div>
              <p className="font-display text-lg leading-tight">Image details</p>
              {image.author && (
                <p className="text-xs text-ink/40">by {image.author}</p>
              )}
            </div>
            <button
              onClick={clearActiveImage}
              className="focus-ring rounded-full border border-line px-2.5 py-1 text-xs hover:bg-line/50"
            >
              Close
            </button>
          </div>

          <div className="md:hidden">
            <img src={image.thumb} alt={image.alt} className="w-full max-h-56 object-cover mx-auto" />
          </div>

          <div className="border-b border-line p-4">
            <EmojiBar image={image} />
          </div>

          <div className="flex-1 min-h-0">
            <CommentList image={image} />
          </div>
        </div>
      </div>
    </div>
  )
}
