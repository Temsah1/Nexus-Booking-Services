// Service Worker for Offline Support
const CACHE_NAME = 'nexus-booking-v1'
const STATIC_CACHE = 'nexus-static-v1'

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/hotels',
  '/manifest.json',
  '/icon.svg',
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS)
    })
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).then((fetchResponse) => {
        // Cache successful responses
        if (fetchResponse.status === 200) {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, fetchResponse.clone())
          })
        }
        return fetchResponse
      })
    })
  )
})

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== STATIC_CACHE)
          .map((name) => caches.delete(name))
      )
    })
  )
})
