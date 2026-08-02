# Aperture — Real-Time Gallery Interaction

A multi-user gallery where reactions and comments on Unsplash photos sync
instantly across everyone viewing the app, alongside a global live activity
feed.

## Setup instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Get an Unsplash access key**
   - Create an app at https://unsplash.com/developers
   - Copy the "Access Key"

3. **Get an InstantDB app id**
   - Create a free app at https://www.instantdb.com/dash
   - Copy the App ID from the dashboard (no schema setup needed — see below)

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in:
   ```
   VITE_UNSPLASH_ACCESS_KEY=...
   VITE_INSTANT_APP_ID=...
   ```

5. **Run locally**
   ```bash
   npm run dev
   ```

6. **Build / deploy**
   ```bash
   npm run build
   ```
   Deploy the `dist/` folder to Vercel/Netlify/Cloudflare Pages, and set the
   same two env vars in the host's dashboard (they must be prefixed `VITE_`
   to be exposed to the client build).

## API handling strategy

- **Unsplash** is read-only, paginated data, so it's a natural fit for
  **React Query's `useInfiniteQuery`** (`src/components/Gallery.jsx`). Each
  page request is deduped/cached automatically, and an `IntersectionObserver`
  sentinel (`useInfiniteScrollTrigger`) triggers `fetchNextPage()` when the
  user scrolls near the bottom — no scroll event listeners or manual
  throttling needed.
- The Unsplash client (`src/lib/unsplash.js`) normalizes the two response
  shapes (`/photos` list vs `/search/photos`) into one photo object so the
  rest of the app never has to think about which endpoint was used.
- **InstantDB** is the opposite kind of data: multi-user, write-heavy,
  needs-to-be-instant. Reads go through `db.useQuery`, which is a live
  subscription — no manual polling or refetching. Writes go through
  `db.transact`, batching the "create the reaction/comment" and "publish a
  feed event" into a single atomic transaction so the feed can never get out
  of sync with the underlying data.

## InstantDB schema & usage

InstantDB is schemaless-by-default — namespaces are created on first write.
Three namespaces are used (see `src/lib/instant.js`):

| Namespace     | Fields                                                                 | Purpose |
|---------------|-------------------------------------------------------------------------|---------|
| `reactions`   | `imageId, emoji, userName, userColor, createdAt`                        | Per-image emoji reactions |
| `comments`    | `imageId, text, userName, userColor, createdAt`                         | Per-image comments |
| `feedEvents`  | `type, imageId, imageThumb, emoji?, text?, userName, userColor, createdAt` | Global activity stream |

- **Image-level sync**: `EmojiBar` and `CommentList` both query
  `reactions`/`comments` filtered `where: { imageId }`. Because InstantDB
  queries are live subscriptions, every open tab viewing that image
  re-renders the instant another user reacts or comments — no websockete
  wiring required on our end.
- **Feed vs image view**: every reaction/comment write also writes a
  `feedEvents` row in the *same transaction*. The `Feed` component queries
  `feedEvents` ordered by `createdAt desc`, completely independent of which
  image is open, so the two views can never drift out of sync with each
  other.
- **Identity**: there's no auth system (out of scope for this task), so
  `useAppStore` (Zustand) generates a random name + color per browser tab on
  first load and persists it in `sessionStorage` for that tab's session —
  enough to attribute reactions/comments consistently and support "delete
  your own" (bonus).

## Key React decisions

- **Zustand** holds only genuinely global, non-server UI state: the current
  user identity and which image is focused in the modal. Everything else
  (photos, reactions, comments, feed) is server state and deliberately *not*
  duplicated into Zustand — it lives in React Query / InstantDB's own caches,
  which already handle loading/error/refetch for us.
- **React Query** owns all Unsplash data. **InstantDB's `useQuery`** owns all
  real-time data. Two different tools because they solve two different
  problems (paginated fetch-once-then-cache vs. live subscription) — trying
  to force both through one library would have meant reinventing whichever
  one didn't fit.
- **Component decomposition**: `Gallery` (grid + pagination) never touches
  interaction logic directly — it delegates to `ImageCard`, which delegates
  reactions to `EmojiBar`. The same `EmojiBar` is reused unmodified inside
  `ImageModal`, so the grid and the focused view can never show
  inconsistent reaction counts.
- **Controlled inputs**: the comment box in `CommentList` is a controlled
  input with its own `useState`, cleared only after a successful write, so a
  failed write doesn't lose what the user typed.
- **Immutability**: all reaction/comment lists are derived with `.map`/
  `.sort`/`Map` grouping rather than mutated in place; InstantDB's `tx` API is
  itself immutable (each `.update()` returns a new transaction step).

## Challenges faced and how they were solved

- **Feed and image view getting out of sync**: originally considered writing
  the feed event as a separate write after the reaction/comment succeeded.
  Solved by batching both writes into one `db.transact([...])` call, so
  they're atomic — a feed event can never exist without its underlying
  reaction/comment, or vice versa.
- **Toggle vs. duplicate reactions**: tapping the same emoji repeatedly would
  otherwise create duplicate reaction rows for one user. `EmojiBar` looks up
  whether the current user already has that exact emoji on that image and
  deletes it instead of re-adding, giving intuitive toggle behavior for
  free (this also naturally implements the "delete your own reaction" bonus).
- **Layout shift while images load**: used the `width`/`height` Unsplash
  already returns to reserve `aspect-ratio` space for each card's skeleton,
  avoiding the grid reflowing as images pop in.

## What would be improved with more time

- Debounce/searchable gallery (a search box wired to the `query` param
  already supported by `fetchPhotos`).
- Optimistic UI for reactions/comments instead of waiting on the
  transaction round-trip (InstantDB supports this; skipped here to keep the
  data flow easier to reason about for review).
- Basic conflict handling notice when two people react simultaneously —
  currently last-write-wins on the grouping computation, which is invisible
  to users but could show a subtle "+1 just now" pulse.
- Rate limiting / profanity filtering on comments before deployment to a
  public link.

## Disallowed items — confirmed absent

- No class components anywhere.
- No copy-pasted boilerplate solution — schema, transaction batching, and
  toggle logic above are project-specific decisions.
- Loading and error states are handled explicitly in `Gallery`, `EmojiBar`,
  `CommentList`, and `Feed` (skeletons + inline error messages).
- No UI kit that hides logic — Tailwind utility classes only, all
  interaction logic is plain React + InstantDB/React Query hooks.
