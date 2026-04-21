import Link from "next/link"
import { Logo } from "@/components/logo"

const columns = [
  {
    title: "Stay",
    links: [
      { label: "All stays", href: "/hotels" },
      { label: "Editor's picks", href: "/hotels?tag=editors" },
      { label: "Boutique & Riads", href: "/hotels?tag=riad" },
      { label: "City escapes", href: "/hotels?sort=city" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Press", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Operators",
    links: [
      { label: "Admin dashboard", href: "/admin" },
      { label: "List your property", href: "/admin/hotels" },
      { label: "Analytics", href: "/admin/analytics" },
      { label: "Partner API", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Cancellation policy", href: "#" },
      { label: "Accessibility", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-pretty text-sm text-muted-foreground">
              A new standard for booking and operating premium stays, built for the
              modern hospitality team.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="md:col-span-1">
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Nexus Booking, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Cookies</Link>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] text-success-foreground ring-1 ring-success/25">
              All systems normal
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
