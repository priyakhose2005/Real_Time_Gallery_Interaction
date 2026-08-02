import { init, id, tx } from '@instantdb/react'
import { useState, useEffect } from 'react'

const APP_ID = import.meta.env.VITE_INSTANT_APP_ID

// Check if the key is missing or still a placeholder
const isPlaceholder = !APP_ID || APP_ID.includes('YOUR_') || APP_ID === 'YOUR_INSTANTDB_APP_ID'

if (!APP_ID) {
  // eslint-disable-next-line no-console
  console.warn(
    '[instant] VITE_INSTANT_APP_ID is not set. Real-time sync will not work until you add it to your .env file.',
  )
} else if (isPlaceholder) {
  // eslint-disable-next-line no-console
  console.warn(
    '[instant] VITE_INSTANT_APP_ID contains a placeholder value. Real-time sync will not work until you add your App ID.',
  )
}

// Local Storage Simulation Helpers
function getLocalFeedEvents() {
  try {
    const raw = localStorage.getItem('instant_mock_feedEvents')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function getLocalReactions(imageId) {
  try {
    const raw = localStorage.getItem('instant_mock_reactions')
    const all = raw ? JSON.parse(raw) : []
    return imageId ? all.filter(r => r.imageId === imageId) : all
  } catch {
    return []
  }
}

function getLocalComments(imageId) {
  try {
    const raw = localStorage.getItem('instant_mock_comments')
    const all = raw ? JSON.parse(raw) : []
    return imageId ? all.filter(c => c.imageId === imageId) : all
  } catch {
    return []
  }
}

function saveLocalFeedEvents(events) {
  localStorage.setItem('instant_mock_feedEvents', JSON.stringify(events))
}

// Seed helper to populate a few initial comments/reactions if empty, to make the UI look lively immediately
if (getLocalFeedEvents().length === 0) {
  const now = Date.now()
  const initialReactions = [
    {
      id: "init-r1",
      imageId: "mock-1",
      emoji: "❤️",
      userName: "Creative Beaver",
      userColor: "#4f46e5",
      createdAt: now - 3600000 * 2,
    },
    {
      id: "init-r2",
      imageId: "mock-2",
      emoji: "🔥",
      userName: "Silent Owl",
      userColor: "#059669",
      createdAt: now - 3600000,
    }
  ]
  const initialComments = [
    {
      id: "init-c1",
      imageId: "mock-1",
      text: "This beach looks incredibly relaxing!",
      userName: "Creative Beaver",
      userColor: "#4f46e5",
      createdAt: now - 3600000 * 2,
    },
    {
      id: "init-c2",
      imageId: "mock-2",
      text: "The morning fog in the forest is beautiful.",
      userName: "Silent Owl",
      userColor: "#059669",
      createdAt: now - 3600000,
    }
  ]
  const initialFeed = [
    {
      id: "init-f1",
      type: "comment",
      imageId: "mock-2",
      imageThumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&fit=crop&q=80",
      text: "The morning fog in the forest is beautiful.",
      userName: "Silent Owl",
      userColor: "#059669",
      createdAt: now - 3600000,
    },
    {
      id: "init-f2",
      type: "reaction",
      imageId: "mock-2",
      imageThumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&fit=crop&q=80",
      emoji: "🔥",
      userName: "Silent Owl",
      userColor: "#059669",
      createdAt: now - 3600000,
    },
    {
      id: "init-f3",
      type: "comment",
      imageId: "mock-1",
      imageThumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&fit=crop&q=80",
      text: "This beach looks incredibly relaxing!",
      userName: "Creative Beaver",
      userColor: "#4f46e5",
      createdAt: now - 3600000 * 2,
    },
    {
      id: "init-f4",
      type: "reaction",
      imageId: "mock-1",
      imageThumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&fit=crop&q=80",
      emoji: "❤️",
      userName: "Creative Beaver",
      userColor: "#4f46e5",
      createdAt: now - 3600000 * 2,
    }
  ]
  saveLocalReactions(initialReactions)
  saveLocalComments(initialComments)
  saveLocalFeedEvents(initialFeed)
}

function saveLocalReactions(reactions) {
  localStorage.setItem('instant_mock_reactions', JSON.stringify(reactions))
}

function saveLocalComments(comments) {
  localStorage.setItem('instant_mock_comments', JSON.stringify(comments))
}

// Initialize the real client with a fallback dummy ID if not set, to prevent instantdb from crashing on load
const realDb = init({ appId: APP_ID || '00000000-0000-0000-0000-000000000000' })

// Export a wrapped db object
export const db = {
  useQuery(query) {
    const res = realDb.useQuery(query)
    const [useFallback, setUseFallback] = useState(isPlaceholder || !!window.__instant_use_fallback)

    useEffect(() => {
      if (res.error) {
        // eslint-disable-next-line no-console
        console.warn('[instant] Query failed, falling back to local simulation:', res.error.message)
        window.__instant_use_fallback = true
        setUseFallback(true)
      }
    }, [res.error])

    useEffect(() => {
      const checkFallbackGlobal = () => {
        if (window.__instant_use_fallback && !useFallback) {
          setUseFallback(true)
        }
      }
      const interval = setInterval(checkFallbackGlobal, 500)
      return () => clearInterval(interval)
    }, [useFallback])

    const [localState, setLocalState] = useState({ isLoading: true, error: null, data: null })

    useEffect(() => {
      if (!useFallback) return

      const handleUpdate = () => {
        const data = {}
        if (query.feedEvents) {
          data.feedEvents = getLocalFeedEvents()
        }
        if (query.reactions) {
          const imageId = query.reactions.$?.where?.imageId
          data.reactions = getLocalReactions(imageId)
        }
        if (query.comments) {
          const imageId = query.comments.$?.where?.imageId
          data.comments = getLocalComments(imageId)
        }
        setLocalState({ isLoading: false, error: null, data })
      }

      handleUpdate()
      window.addEventListener('instant-local-update', handleUpdate)
      return () => window.removeEventListener('instant-local-update', handleUpdate)
    }, [useFallback, JSON.stringify(query)])

    if (useFallback) {
      return localState
    }

    return res
  },
  transact(txs) {
    if (isPlaceholder || window.__instant_use_fallback) {
      // Local transaction is handled directly in the functions below
      return
    }
    try {
      return realDb.transact(txs)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[instant] Transact failed, switching to local:', err)
      window.__instant_use_fallback = true
      window.dispatchEvent(new CustomEvent('instant-local-update'))
      throw err
    }
  }
}

export { id, tx }

/** Add an emoji reaction to an image and publish it to the global feed. */
export function addReaction({ imageId, emoji, imageThumb, user }) {
  const now = Date.now()
  const reactionId = id()
  const feedId = id()

  if (isPlaceholder || window.__instant_use_fallback) {
    // Add reaction locally
    const reactions = getLocalReactions()
    reactions.push({
      id: reactionId,
      imageId,
      emoji,
      userName: user.name,
      userColor: user.color,
      createdAt: now,
    })
    saveLocalReactions(reactions)

    // Add feed event locally
    const events = getLocalFeedEvents()
    events.unshift({
      id: feedId,
      type: 'reaction',
      imageId,
      imageThumb,
      emoji,
      userName: user.name,
      userColor: user.color,
      createdAt: now,
    })
    saveLocalFeedEvents(events)

    window.dispatchEvent(new CustomEvent('instant-local-update'))
    return
  }

  try {
    db.transact([
      tx.reactions[reactionId].update({
        imageId,
        emoji,
        userName: user.name,
        userColor: user.color,
        createdAt: now,
      }),
      tx.feedEvents[feedId].update({
        type: 'reaction',
        imageId,
        imageThumb,
        emoji,
        userName: user.name,
        userColor: user.color,
        createdAt: now,
      }),
    ])
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to add reaction, switching to local:', err)
    window.__instant_use_fallback = true
    addReaction({ imageId, emoji, imageThumb, user })
  }
}

/** Add a comment to an image and publish it to the global feed. */
export function addComment({ imageId, text, imageThumb, user }) {
  const now = Date.now()
  const commentId = id()
  const feedId = id()

  if (isPlaceholder || window.__instant_use_fallback) {
    // Add comment locally
    const comments = getLocalComments()
    comments.push({
      id: commentId,
      imageId,
      text,
      userName: user.name,
      userColor: user.color,
      createdAt: now,
    })
    saveLocalComments(comments)

    // Add feed event locally
    const events = getLocalFeedEvents()
    events.unshift({
      id: feedId,
      type: 'comment',
      imageId,
      imageThumb,
      text,
      userName: user.name,
      userColor: user.color,
      createdAt: now,
    })
    saveLocalFeedEvents(events)

    window.dispatchEvent(new CustomEvent('instant-local-update'))
    return
  }

  try {
    db.transact([
      tx.comments[commentId].update({
        imageId,
        text,
        userName: user.name,
        userColor: user.color,
        createdAt: now,
      }),
      tx.feedEvents[feedId].update({
        type: 'comment',
        imageId,
        imageThumb,
        text,
        userName: user.name,
        userColor: user.color,
        createdAt: now,
      }),
    ])
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to add comment, switching to local:', err)
    window.__instant_use_fallback = true
    addComment({ imageId, text, imageThumb, user })
  }
}

/** Delete a reaction (only meant to be called for the current user's own reaction). */
export function deleteReaction(reactionId) {
  if (isPlaceholder || window.__instant_use_fallback) {
    const reactions = getLocalReactions()
    const filtered = reactions.filter(r => r.id !== reactionId)
    saveLocalReactions(filtered)
    window.dispatchEvent(new CustomEvent('instant-local-update'))
    return
  }

  try {
    db.transact(tx.reactions[reactionId].delete())
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to delete reaction, switching to local:', err)
    window.__instant_use_fallback = true
    deleteReaction(reactionId)
  }
}

/** Delete a comment (only meant to be called for the current user's own comment). */
export function deleteComment(commentId) {
  if (isPlaceholder || window.__instant_use_fallback) {
    const comments = getLocalComments()
    const filtered = comments.filter(c => c.id !== commentId)
    saveLocalComments(filtered)
    window.dispatchEvent(new CustomEvent('instant-local-update'))
    return
  }

  try {
    db.transact(tx.comments[commentId].delete())
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to delete comment, switching to local:', err)
    window.__instant_use_fallback = true
    deleteComment(commentId)
  }
}
