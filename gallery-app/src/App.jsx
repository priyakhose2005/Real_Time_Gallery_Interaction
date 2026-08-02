import Gallery from './components/Gallery'
import Feed from './components/Feed'
import ImageModal from './components/ImageModal'
import { useAppStore } from './store/useAppStore'

export default function App() {
  const user = useAppStore((s) => s.user)

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="font-display text-2xl">Aperture</h1>
            <p className="text-xs text-ink/40">a real-time gallery</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: user.color }}
            />
            <span className="text-sm">{user.name}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[1fr_320px]">
        <Gallery />
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Feed />
        </aside>
      </main>

      <ImageModal />
    </div>
  )
}
