import { cn } from "@/lib/utils"
import Link from "next/link"

export function Logo({
  className,
  href = "/",
  showWordmark = true,
}: {
  className?: string
  href?: string
  showWordmark?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-foreground",
        className,
      )}
      aria-label="Nexus Booking home"
    >
      <span
        aria-hidden="true"
        className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm ring-1 ring-primary/20 transition-transform group-hover:-rotate-3"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
        >
          <path
            d="M12 2.5l1.8 5.55h5.83l-4.72 3.43 1.8 5.55L12 13.6l-4.72 3.43 1.8-5.55L4.37 8.05h5.83L12 2.5z"
            fill="currentColor"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[15px] font-semibold tracking-tight">
          Nexus <span className="text-primary">Booking</span>
        </span>
      )}
    </Link>
  )
}
