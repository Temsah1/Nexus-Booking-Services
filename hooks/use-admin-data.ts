"use client"

import { useEffect, useState } from "react"
import { hotels as defaultHotels, users as defaultUsers, type Hotel, type User } from "@/lib/data"

const HOTEL_KEY = "nexus-booking-admin-hotels"
const USER_KEY = "nexus-booking-admin-users"

export function useAdminData() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    try {
      const storedHotels = window.localStorage.getItem(HOTEL_KEY)
      const parsedHotels = storedHotels ? JSON.parse(storedHotels) : null
      setHotels(Array.isArray(parsedHotels) ? parsedHotels : defaultHotels)
    } catch {
      setHotels(defaultHotels)
    }

    try {
      const storedUsers = window.localStorage.getItem(USER_KEY)
      const parsedUsers = storedUsers ? JSON.parse(storedUsers) : null
      setUsers(Array.isArray(parsedUsers) ? parsedUsers : defaultUsers)
    } catch {
      setUsers(defaultUsers)
    }
  }, [])

  useEffect(() => {
    if (hotels.length > 0) {
      window.localStorage.setItem(HOTEL_KEY, JSON.stringify(hotels))
    }
  }, [hotels])

  useEffect(() => {
    if (users.length > 0) {
      window.localStorage.setItem(USER_KEY, JSON.stringify(users))
    }
  }, [users])

  function addHotel(hotel: Hotel) {
    setHotels((current) => [hotel, ...current])
  }

  function updateHotel(hotel: Hotel) {
    setHotels((current) =>
      current.map((currentHotel) =>
        currentHotel.id === hotel.id ? hotel : currentHotel,
      ),
    )
  }

  function updateUserStatus(userId: string, status: User["status"]) {
    setUsers((current) =>
      current.map((user) =>
        user.id === userId ? { ...user, status } : user,
      ),
    )
  }

  function addUser(user: User) {
    setUsers((current) => [user, ...current])
  }

  return {
    hotels,
    users,
    addHotel,
    updateHotel,
    updateUserStatus,
    addUser,
  }
}
