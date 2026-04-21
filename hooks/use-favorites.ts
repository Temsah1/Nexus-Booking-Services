"use client"

import { useEffect, useState } from "react"

const STORAGE_KEY = "nexus-booking-favorites"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      const saved = raw ? JSON.parse(raw) : []
      setFavorites(Array.isArray(saved) ? saved : [])
    } catch (error) {
      setFavorites([])
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // ignore storage write failures
    }
  }, [favorites])

  function toggleFavorite(hotelId: string) {
    setFavorites((current) =>
      current.includes(hotelId)
        ? current.filter((id) => id !== hotelId)
        : [...current, hotelId],
    )
  }

  function isFavorite(hotelId: string) {
    return favorites.includes(hotelId)
  }

  return { favorites, toggleFavorite, isFavorite }
}
