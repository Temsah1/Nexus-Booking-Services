"use client"

import * as React from "react"
import { currencyOptions, type LocaleOption } from "@/lib/data"

type LocaleContextValue = {
  locale: LocaleOption
  options: LocaleOption[]
  setLocale: (locale: LocaleOption) => void
}

const LocaleContext = React.createContext<LocaleContextValue | undefined>(undefined)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = React.useState<LocaleOption>(currencyOptions[1])

  React.useEffect(() => {
    const stored = window.localStorage.getItem("nexus-booking-locale")
    if (stored) {
      const saved = currencyOptions.find((option) => option.value === stored)
      if (saved) {
        setLocale(saved)
      }
    }
  }, [])

  React.useEffect(() => {
    window.localStorage.setItem("nexus-booking-locale", locale.value)
  }, [locale])

  return (
    <LocaleContext.Provider value={{ locale, options: currencyOptions, setLocale }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = React.useContext(LocaleContext)
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return context
}
