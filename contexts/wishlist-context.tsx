'use client'

import * as React from 'react'

type WishlistItem = {
  hotelId: string
  addedAt: string
}

type WishlistContextType = {
  wishlist: WishlistItem[]
  addToWishlist: (hotelId: string) => void
  removeFromWishlist: (hotelId: string) => void
  isInWishlist: (hotelId: string) => boolean
  clearWishlist: () => void
}

const WishlistContext = React.createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = React.useState<WishlistItem[]>([])
  const [mounted, setMounted] = React.useState(false)
  const isMountedRef = React.useRef(false)

  // Load from localStorage on mount
  React.useEffect(() => {
    isMountedRef.current = true
    const saved = localStorage.getItem('nexus-wishlist')
    if (saved) {
      try {
        setWishlist(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load wishlist:', e)
      }
    }
    setMounted(true)
    return () => {
      isMountedRef.current = false
    }
  }, [])

  // Save to localStorage when wishlist changes
  React.useEffect(() => {
    if (mounted && isMountedRef.current) {
      localStorage.setItem('nexus-wishlist', JSON.stringify(wishlist))
    }
  }, [wishlist, mounted])

  const addToWishlist = React.useCallback((hotelId: string) => {
    if (!isMountedRef.current) return
    setWishlist((prev) => {
      if (prev.some((item) => item.hotelId === hotelId)) {
        return prev
      }
      return [...prev, { hotelId, addedAt: new Date().toISOString() }]
    })
  }, [])

  const removeFromWishlist = React.useCallback((hotelId: string) => {
    if (!isMountedRef.current) return
    setWishlist((prev) => prev.filter((item) => item.hotelId !== hotelId))
  }, [])

  const isInWishlist = React.useCallback((hotelId: string) => {
    return wishlist.some((item) => item.hotelId === hotelId)
  }, [wishlist])

  const clearWishlist = React.useCallback(() => {
    if (!isMountedRef.current) return
    setWishlist([])
  }, [])

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = React.useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return context
}
