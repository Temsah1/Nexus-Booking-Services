"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, LogOut, Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { WishlistButton } from "@/components/ui/wishlist-button"
import { useWishlist } from "@/contexts/wishlist-context"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/auth-context"
import { useLocale } from "@/contexts/locale-context"

const nav = [
  { label: "Stays", href: "/hotels" },
  { label: "Destinations", href: "/hotels?sort=popular" },
  { label: "For Business", href: "/business" },
  { label: "Journal", href: "/hotels?tag=editors" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Bookings", href: "/bookings" },
]

export function SiteHeader({
  variant = "default",
}: {
  variant?: "default" | "transparent"
}) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { locale, options, setLocale } = useLocale()
  const { wishlist } = useWishlist()

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-colors",
        variant === "transparent"
          ? "border-transparent bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40"
          : "border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  active && "bg-secondary text-foreground",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link href="/wishlist" className="relative">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {wishlist.length}
                </span>
              )}
            </Button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="hidden text-muted-foreground hover:text-foreground md:inline-flex"
              >
                {locale.country} · {locale.value}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[16rem]">
              <DropdownMenuLabel>Country & currency</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={locale.value}
                onValueChange={(value) => {
                  const selected = options.find((option) => option.value === value)
                  if (selected) setLocale(selected)
                }}
              >
                {options.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    <span>{option.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {option.country}
                    </span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <ThemeToggle />
          {user ? (
            <>
              {user.role === 'admin' && (
                <Button variant="ghost" size="sm" className="hidden md:inline-flex" asChild>
                  <Link href="/admin">Dashboard</Link>
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:inline-flex"
                onClick={logout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="hidden md:inline-flex" asChild>
                <Link href="/auth/login">Sign in</Link>
              </Button>
              <Button size="sm" className="hidden md:inline-flex" asChild>
                <Link href="/auth/signup">Sign up</Link>
              </Button>
            </>
          )}
          <Button size="sm" className="hidden md:inline-flex" asChild>
            <Link href="/hotels">Book a stay</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-1 px-4 pb-6">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-secondary"
                  >
                    {item.label}
                    {item.href === "/wishlist" && wishlist.length > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t">
                  {user ? (
                    <>
                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          className="block rounded-md px-3 py-2 text-sm hover:bg-secondary"
                        >
                          Dashboard
                        </Link>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start"
                        onClick={logout}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/auth/login"
                        className="block rounded-md px-3 py-2 text-sm hover:bg-secondary"
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/auth/signup"
                        className="block rounded-md px-3 py-2 text-sm hover:bg-secondary"
                      >
                        Sign up
                      </Link>
                    </>
                  )}
                  <div className="mt-6 rounded-2xl bg-secondary/80 p-3 text-sm text-muted-foreground">
                    <p className="mb-2 font-medium text-foreground">Country & currency</p>
                    {options.map((option) => (
                      <Button
                        key={option.value}
                        variant={option.value === locale.value ? "secondary" : "ghost"}
                        size="sm"
                        className="mb-2 w-full justify-between"
                        onClick={() => setLocale(option)}
                      >
                        <span>{option.label}</span>
                        <span className="text-xs text-muted-foreground">{option.country}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
