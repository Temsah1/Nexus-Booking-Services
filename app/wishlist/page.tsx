import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WishlistGrid } from "@/components/wishlist/wishlist-grid"

export const metadata = {
  title: "Wishlist",
  description: "Your saved hotels and stays",
}

export default function WishlistPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="mb-8 font-serif text-4xl">Your Wishlist</h1>
          <WishlistGrid />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
