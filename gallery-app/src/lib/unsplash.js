const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
const BASE_URL = 'https://api.unsplash.com'

// Check if the key is missing or still a placeholder
const isPlaceholder = !ACCESS_KEY || ACCESS_KEY.includes('YOUR_') || ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY_HERE'

if (!ACCESS_KEY) {
  // eslint-disable-next-line no-console
  console.warn(
    '[unsplash] VITE_UNSPLASH_ACCESS_KEY is not set. Register an app at ' +
      'https://unsplash.com/developers and add the key to your .env file.',
  )
} else if (isPlaceholder) {
  // eslint-disable-next-line no-console
  console.warn(
    '[unsplash] VITE_UNSPLASH_ACCESS_KEY contains a placeholder value. ' +
      'Replace it with your real Access Key from https://unsplash.com/oauth/applications',
  )
}

// 24 high-quality mock photos using public Unsplash hotlinks (working without API keys)
const MOCK_PHOTOS = [
  {
    id: "mock-1",
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=100",
    alt: "Beautiful sunny sandy beach under blue sky",
    width: 4000,
    height: 3000,
    author: "Sean Oulashin",
    authorLink: "https://unsplash.com/@seanyulashin",
    unsplashLink: "https://unsplash.com/photos/photo-1507525428034-b723cf961d3e"
  },
  {
    id: "mock-2",
    thumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=100",
    alt: "Green forest enveloped in morning mist and fog",
    width: 4000,
    height: 2600,
    author: "Lukasz Szmigiel",
    authorLink: "https://unsplash.com/@szmigieldesign",
    unsplashLink: "https://unsplash.com/photos/photo-1470071459604-3b5ec3a7fe05"
  },
  {
    id: "mock-3",
    thumb: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=100",
    alt: "Scenic wooden bridge path inside a deep forest",
    width: 4000,
    height: 2600,
    author: "Bailey Zindel",
    authorLink: "https://unsplash.com/@baileyzindel",
    unsplashLink: "https://unsplash.com/photos/photo-1447752875215-b2761acb3c5d"
  },
  {
    id: "mock-4",
    thumb: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=100",
    alt: "HTML code and coding screen in a dark room",
    width: 4000,
    height: 2600,
    author: "Artem Sapegin",
    authorLink: "https://unsplash.com/@sapegin",
    unsplashLink: "https://unsplash.com/photos/photo-1461749280684-dccba630e2f6"
  },
  {
    id: "mock-5",
    thumb: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=100",
    alt: "MacBook laptop with code on desk next to coffee cup",
    width: 4000,
    height: 2600,
    author: "Christopher Gower",
    authorLink: "https://unsplash.com/@cgower",
    unsplashLink: "https://unsplash.com/photos/photo-1498050108023-c5249f4df085"
  },
  {
    id: "mock-6",
    thumb: "https://images.unsplash.com/photo-1472214222541-d510753a8707?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1472214222541-d510753a8707?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1472214222541-d510753a8707?q=100",
    alt: "Beautiful green valley under glowing sunset sky",
    width: 4000,
    height: 2600,
    author: "Kace Rodriguez",
    authorLink: "https://unsplash.com/@kace",
    unsplashLink: "https://unsplash.com/photos/photo-1472214222541-d510753a8707"
  },
  {
    id: "mock-7",
    thumb: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=100",
    alt: "Mountain lake with boats floating under clear sky",
    width: 4000,
    height: 2600,
    author: "Pietro De Grandi",
    authorLink: "https://unsplash.com/@pietro_de_grandi",
    unsplashLink: "https://unsplash.com/photos/photo-1501785888041-af3ef285b470"
  },
  {
    id: "mock-8",
    thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=100",
    alt: "Sun beams filtering through green trees in deep woods",
    width: 4000,
    height: 2600,
    author: "Sebastian Unrau",
    authorLink: "https://unsplash.com/@sebastian_unrau",
    unsplashLink: "https://unsplash.com/photos/photo-1441974231531-c6227db76b6e"
  },
  {
    id: "mock-9",
    thumb: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=100",
    alt: "Modern white SUV driving through a dirt road in the forest",
    width: 4000,
    height: 2600,
    author: "Whyte Forest",
    authorLink: "https://unsplash.com/@whyteforest",
    unsplashLink: "https://unsplash.com/photos/photo-1533473359331-0135ef1b58bf"
  },
  {
    id: "mock-10",
    thumb: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=100",
    alt: "Field of beautiful spring flowers under sunset sky",
    width: 4000,
    height: 2600,
    author: "Anthony Delanoix",
    authorLink: "https://unsplash.com/@anthonydelanoix",
    unsplashLink: "https://unsplash.com/photos/photo-1470240731273-7821a6eeb6bd"
  },
  {
    id: "mock-11",
    thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=100",
    alt: "Yosemite valley river with giant stone cliffs",
    width: 4000,
    height: 2600,
    author: "Anneliese Phillips",
    authorLink: "https://unsplash.com/@anneliesephillips",
    unsplashLink: "https://unsplash.com/photos/photo-1506744038136-46273834b3fb"
  },
  {
    id: "mock-12",
    thumb: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=100",
    alt: "Forest landscape covered in deep white snow",
    width: 4000,
    height: 2600,
    author: "Galina N",
    authorLink: "https://unsplash.com/@galina_n",
    unsplashLink: "https://unsplash.com/photos/photo-1513836279014-a89f7a76ae86"
  },
  {
    id: "mock-13",
    thumb: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=100",
    alt: "Symmetrical front view of the Taj Mahal in India",
    width: 4000,
    height: 2600,
    author: "Julian Yu",
    authorLink: "https://unsplash.com/@julianyu",
    unsplashLink: "https://unsplash.com/photos/photo-1524492412937-b28074a5d7da"
  },
  {
    id: "mock-14",
    thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=100",
    alt: "Eiffel tower viewed from a cozy Parisian street",
    width: 4000,
    height: 2600,
    author: "Chris Karidis",
    authorLink: "https://unsplash.com/@chriskaridis",
    unsplashLink: "https://unsplash.com/photos/photo-1502602898657-3e91760cbb34"
  },
  {
    id: "mock-15",
    thumb: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=100",
    alt: "Sunlight shining on a cozy white bedroom interior",
    width: 4000,
    height: 2600,
    author: "Charlotte May",
    authorLink: "https://unsplash.com/@charlottemay",
    unsplashLink: "https://unsplash.com/photos/photo-1513694203232-719a280e022f"
  },
  {
    id: "mock-16",
    thumb: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=100",
    alt: "Adorable fluffy brown striped kitten",
    width: 4000,
    height: 2600,
    author: "Mikhail Vasilyev",
    authorLink: "https://unsplash.com/@mikhail_vasilyev",
    unsplashLink: "https://unsplash.com/photos/photo-1518791841217-8f162f1e1131"
  },
  {
    id: "mock-17",
    thumb: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=100",
    alt: "Happy golden retriever dog sticking out its tongue",
    width: 4000,
    height: 2600,
    author: "Karsten Winegeart",
    authorLink: "https://unsplash.com/@karsten_w",
    unsplashLink: "https://unsplash.com/photos/photo-1543466835-00a7907e9de1"
  },
  {
    id: "mock-18",
    thumb: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=100",
    alt: "Close-up portrait of a thoughtful man in black shirt",
    width: 4000,
    height: 2600,
    author: "Albert Dera",
    authorLink: "https://unsplash.com/@albertdera",
    unsplashLink: "https://unsplash.com/photos/photo-1503023345310-bd7c1de61c7d"
  },
  {
    id: "mock-19",
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=100",
    alt: "Studio portrait of a confident smiling woman",
    width: 4000,
    height: 2600,
    author: "Toya Harris",
    authorLink: "https://unsplash.com/@toyharris",
    unsplashLink: "https://unsplash.com/photos/photo-1534528741775-53994a69daeb"
  },
  {
    id: "mock-20",
    thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=100",
    alt: "Chubby funny pug dog looking directly at camera",
    width: 4000,
    height: 2600,
    author: "Charles Deluvio",
    authorLink: "https://unsplash.com/@charlesdeluvio",
    unsplashLink: "https://unsplash.com/photos/photo-1517841905240-472988babdf9"
  },
  {
    id: "mock-21",
    thumb: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=100",
    alt: "Wireless audio headphones placed on a bright yellow background",
    width: 4000,
    height: 2600,
    author: "C-Valenzuela",
    authorLink: "https://unsplash.com/@cvalenzuela",
    unsplashLink: "https://unsplash.com/photos/photo-1505740420928-5e560c06d30e"
  },
  {
    id: "mock-22",
    thumb: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=100",
    alt: "Platters of delicious cooked gourmet dinner food",
    width: 4000,
    height: 2600,
    author: "Lily Banse",
    authorLink: "https://unsplash.com/@lilybanse",
    unsplashLink: "https://unsplash.com/photos/photo-1504674900247-0877df9cc836"
  },
  {
    id: "mock-23",
    thumb: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=100",
    alt: "Healthy fresh vegetable salad bowl on table",
    width: 4000,
    height: 2600,
    author: "Anna Pelzer",
    authorLink: "https://unsplash.com/@annapelzer",
    unsplashLink: "https://unsplash.com/photos/photo-1512621776951-a57141f2eefd"
  },
  {
    id: "mock-24",
    thumb: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&fit=crop&q=80",
    regular: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1080&q=80",
    full: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=100",
    alt: "Futuristic dual monitor laptop workstation desktop computer setup",
    width: 4000,
    height: 2600,
    author: "Ilya Pavlov",
    authorLink: "https://unsplash.com/@ilyapavlov",
    unsplashLink: "https://unsplash.com/photos/photo-1531297484001-80022131f5a1"
  }
]

// Helper function to return mock photos
function getMockData({ pageParam, perPage, query }) {
  const filteredPhotos = query
    ? MOCK_PHOTOS.filter(
        (p) =>
          p.alt.toLowerCase().includes(query.toLowerCase()) ||
          p.author.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_PHOTOS

  const startIndex = (pageParam - 1) * perPage
  const endIndex = startIndex + perPage
  const photosPage = filteredPhotos.slice(startIndex, endIndex)

  return {
    photos: photosPage,
    nextPage: endIndex < filteredPhotos.length ? pageParam + 1 : undefined,
  }
}

/**
 * Fetch a page of curated photos from Unsplash.
 * Used by useInfiniteQuery in the Gallery component.
 */
export async function fetchPhotos({ pageParam = 1, perPage = 24, query = '' }) {
  if (!ACCESS_KEY || isPlaceholder) {
    // eslint-disable-next-line no-console
    console.log('[unsplash] No valid API key configured. Using local mock dataset.')
    return getMockData({ pageParam, perPage, query })
  }

  const endpoint = query
    ? `${BASE_URL}/search/photos?query=${encodeURIComponent(query)}&page=${pageParam}&per_page=${perPage}`
    : `${BASE_URL}/photos?page=${pageParam}&per_page=${perPage}&order_by=popular`

  try {
    const res = await fetch(endpoint, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
    })

    if (!res.ok) {
      if (res.status === 401) {
        // eslint-disable-next-line no-console
        console.warn('[unsplash] Invalid API key (401). Falling back to mock data.')
        return getMockData({ pageParam, perPage, query })
      }
      const body = await res.text().catch(() => '')
      throw new Error(`Unsplash request failed (${res.status}): ${body}`)
    }

    const data = await res.json()

    // Search endpoint wraps results in { results, total_pages }.
    // The list endpoint returns a bare array.
    const rawPhotos = query ? data.results : data

    const photos = rawPhotos.map((p) => ({
      id: p.id,
      thumb: p.urls.small,
      regular: p.urls.regular,
      full: p.urls.full,
      alt: p.alt_description || 'Unsplash photo',
      width: p.width,
      height: p.height,
      author: p.user?.name,
      authorLink: p.user?.links?.html,
      unsplashLink: p.links?.html,
    }))

    return {
      photos,
      nextPage: photos.length === perPage ? pageParam + 1 : undefined,
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[unsplash] Error loading from Unsplash API, falling back to mock data:', error)
    return getMockData({ pageParam, perPage, query })
  }
}
