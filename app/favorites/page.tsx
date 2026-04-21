import FavoritesClient from "./client"

export const metadata = {
  title: "Favorites",
  description: "Your saved hotels and favorite stays on Nexus Booking.",
}

export default function FavoritesPage() {
  return <FavoritesClient />
}
