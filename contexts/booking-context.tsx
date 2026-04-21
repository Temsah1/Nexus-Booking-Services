'use client'

import * as React from 'react'

type BookingItem = {
  id: string
  hotelId: string
  hotelName: string
  checkIn: string
  checkOut: string
  guests: number
  rooms: Array<{
    id: string
    name: string
    quantity: number
    price: number
  }>
  totalAmount: number
  currency: string
  status: 'pending' | 'confirmed' | 'paid' | 'cancelled'
  createdAt: string
}

type BookingContextType = {
  bookings: BookingItem[]
  currentBooking: BookingItem | null
  setCurrentBooking: (booking: BookingItem | null) => void
  addBooking: (booking: BookingItem) => void
  updateBookingStatus: (id: string, status: BookingItem['status']) => void
  cancelBooking: (id: string) => void
  clearCurrentBooking: () => void
}

const BookingContext = React.createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = React.useState<BookingItem[]>([])
  const [currentBooking, setCurrentBooking] = React.useState<BookingItem | null>(null)
  const [mounted, setMounted] = React.useState(false)
  const isMountedRef = React.useRef(false)

  React.useEffect(() => {
    isMountedRef.current = true
    const saved = localStorage.getItem('nexus-bookings')
    if (saved) {
      try {
        setBookings(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load bookings:', e)
      }
    }
    setMounted(true)
    return () => {
      isMountedRef.current = false
    }
  }, [])

  React.useEffect(() => {
    if (mounted && isMountedRef.current) {
      localStorage.setItem('nexus-bookings', JSON.stringify(bookings))
    }
  }, [bookings, mounted])

  const addBooking = React.useCallback((booking: BookingItem) => {
    if (!isMountedRef.current) return
    setBookings((prev) => [...prev, booking])
  }, [])

  const updateBookingStatus = React.useCallback((id: string, status: BookingItem['status']) => {
    if (!isMountedRef.current) return
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    )
  }, [])

  const cancelBooking = React.useCallback((id: string) => {
    if (!isMountedRef.current) return
    updateBookingStatus(id, 'cancelled')
  }, [updateBookingStatus])

  const clearCurrentBooking = React.useCallback(() => {
    if (!isMountedRef.current) return
    setCurrentBooking(null)
  }, [])

  return (
    <BookingContext.Provider
      value={{
        bookings,
        currentBooking,
        setCurrentBooking,
        addBooking,
        updateBookingStatus,
        cancelBooking,
        clearCurrentBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = React.useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return context
}
