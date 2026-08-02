import { memo, useState } from 'react'
import EmojiBar from './EmojiBar'
import EmojiPickerModal from './EmojiPickerModal'
import { useAppStore } from '../store/useAppStore'

function ImageCard({ image }) {
  const setActiveImage = useAppStore((s) => s.setActiveImage)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="rounded-2xl border border-line bg-white overflow-hidden group">
      <button
        onClick={() => setActiveImage(image)}
        className="focus-ring block w-full"
        aria-label={`Open ${image.alt}`}
      >
        {!loaded && (
          <div
            className="w-full animate-pulse bg-line"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          />
        )}
        <img
          src={image.thumb}
          alt={image.alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
            loaded ? 'block' : 'hidden'
          }`}
        />
      </button>

      <div className="p-3">
        <EmojiBar image={image} size="sm" onOpenPicker={() => setPickerOpen(true)} />
        {image.author && (
          <p className="mt-2 truncate text-[11px] text-ink/40">by {image.author}</p>
        )}
      </div>

      {pickerOpen && (
        <EmojiPickerModal image={image} onClose={() => setPickerOpen(false)} />
      )}
    </div>
  )
}

export default memo(ImageCard)
