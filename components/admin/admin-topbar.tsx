import { Bell, ChevronDown, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function AdminTopbar({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/80 backdrop-blur px-6">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Workspace</span>
          <ChevronDown className="h-3 w-3" />
          <span className="font-medium text-foreground">Nexus Booking HQ</span>
        </div>
        <h1 className="font-serif text-lg font-semibold tracking-tight">{title}</h1>
      </div>
      {description && (
        <p className="hidden xl:block text-sm text-muted-foreground max-w-md truncate">
          {description}
        </p>
      )}
      <div className="ml-auto flex items-center gap-2">
        {action ?? (
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            New booking
          </Button>
        )}
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}
