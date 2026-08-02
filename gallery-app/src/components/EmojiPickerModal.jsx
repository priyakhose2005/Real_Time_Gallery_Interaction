import EmojiPicker, { Theme } from 'emoji-picker-react'
import { addReaction } from '../lib/instant'
import { useAppStore } from '../store/useAppStore'

/** Bonus: full emoji picker instead of a hardcoded quick-react set. */
export default function EmojiPickerModal({ image, onClose }) {
  const user = useAppStore((s) => s.user)

  const handlePick = (emojiData) => {
    if (!emojiData?.emoji) return
    addReaction({
      imageId: image.id,
      emoji: emojiData.emoji,
      imageThumb: image.thumb,
      user,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} className="animate-pop">
        <EmojiPicker onEmojiClick={handlePick} theme={Theme.LIGHT} autoFocusSearch />
      </div>
    </div>
  )
}
