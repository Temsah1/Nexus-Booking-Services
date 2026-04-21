export type Amenity =
  | "Wifi"
  | "Pool"
  | "Spa"
  | "Gym"
  | "Restaurant"
  | "Bar"
  | "Parking"
  | "Pet friendly"
  | "Airport shuttle"
  | "Beach access"
  | "Business center"
  | "Room service"

export type Hotel = {
  id: string
  slug: string
  name: string
  city: string
  country: string
  rating: number
  reviews: number
  pricePerNight: number
  currency: string
  heroImage: string
  gallery: string[]
  tags: string[]
  amenities: Amenity[]
  description: string
  rooms: Room[]
  highlights: string[]
  coordinates?: { lat: number; lng: number }
}

export type Room = {
  id: string
  name: string
  description: string
  capacity: number
  bed: string
  pricePerNight: number
  image: string
}

export type Booking = {
  id: string
  guest: string
  email: string
  avatar?: string
  hotel: string
  hotelId: string
  room: string
  checkIn: string
  checkOut: string
  nights: number
  total: number
  status: "Confirmed" | "Pending" | "Cancelled" | "Checked-in" | "Completed"
  createdAt: string
}

export type User = {
  id: string
  name: string
  email: string
  avatar?: string
  bookings: number
  lifetimeValue: number
  status: "Active" | "Invited" | "Suspended"
  joined: string
  country: string
}

export const hotels: Hotel[] = [
  {
    id: "h_01",
    slug: "aurora-grand-reykjavik",
    name: "Aurora Grand Reykjavík",
    city: "Reykjavík",
    country: "Iceland",
    rating: 4.9,
    reviews: 1284,
    pricePerNight: 482,
    currency: "USD",
    heroImage: "/aurora-grand-hotel-reykjavik-northern-lights-view.jpg",
    gallery: [
      "/hotel-lobby-scandinavian-design.jpg",
      "/hotel-suite-panoramic-window-snow.jpg",
      "/hotel-spa-geothermal-pool.jpg",
      "/hotel-restaurant-nordic-cuisine.jpg",
      "/hotel-exterior-winter-aurora.jpg",
    ],
    tags: ["Editor's pick", "Northern lights"],
    amenities: [
      "Wifi",
      "Spa",
      "Gym",
      "Restaurant",
      "Bar",
      "Parking",
      "Airport shuttle",
      "Room service",
    ],
    description:
      "Perched along Reykjavík's old harbor, Aurora Grand pairs Nordic minimalism with geothermal warmth. Expect panoramic aurora views, a basalt-stone spa, and a tasting-menu restaurant led by a Michelin-trained chef.",
    highlights: [
      "Private aurora viewing deck",
      "Geothermal rooftop pool",
      "12-course tasting menu",
    ],
    rooms: [
      {
        id: "r_01",
        name: "Harbor King Room",
        description: "King bed, harbor view, heated floors.",
        capacity: 2,
        bed: "1 King",
        pricePerNight: 482,
        image: "/hotel-king-room-harbor-view.jpg",
      },
      {
        id: "r_02",
        name: "Aurora Suite",
        description: "Floor-to-ceiling windows facing the bay.",
        capacity: 3,
        bed: "1 King + Sofa",
        pricePerNight: 748,
        image: "/hotel-aurora-suite-panoramic.jpg",
      },
      {
        id: "r_03",
        name: "Skyline Penthouse",
        description: "Private terrace with outdoor hot tub.",
        capacity: 4,
        bed: "2 Kings",
        pricePerNight: 1240,
        image: "/hotel-penthouse-terrace-hot-tub.jpg",
      },
    ],
  },
  {
    id: "h_02",
    slug: "palazzo-celeste-florence",
    name: "Palazzo Celeste",
    city: "Florence",
    country: "Italy",
    rating: 4.8,
    reviews: 942,
    pricePerNight: 628,
    currency: "USD",
    heroImage: "/palazzo-celeste-florence-renaissance-hotel-courtya.jpg",
    gallery: [
      "/florence-hotel-renaissance-suite.jpg",
      "/florence-hotel-courtyard-evening.jpg",
      "/florence-hotel-rooftop-duomo-view.jpg",
      "/florence-hotel-library-lounge.jpg",
    ],
    tags: ["Heritage", "Rooftop bar"],
    amenities: ["Wifi", "Restaurant", "Bar", "Spa", "Room service", "Business center"],
    description:
      "A restored 15th-century palazzo in the heart of Florence, steps from the Duomo. Frescoed ceilings meet custom Italian linens, with a rooftop aperitivo bar overlooking the terracotta skyline.",
    highlights: ["View of the Duomo", "Frescoed ceilings", "Rooftop aperitivo bar"],
    rooms: [
      {
        id: "r_01",
        name: "Classic Frescoed Room",
        description: "Original frescoes, queen bed.",
        capacity: 2,
        bed: "1 Queen",
        pricePerNight: 628,
        image: "/florence-classic-frescoed-room.jpg",
      },
      {
        id: "r_02",
        name: "Duomo View Suite",
        description: "Private balcony with cathedral view.",
        capacity: 2,
        bed: "1 King",
        pricePerNight: 940,
        image: "/florence-duomo-view-suite.jpg",
      },
    ],
  },
  {
    id: "h_03",
    slug: "saikai-ryokan-kyoto",
    name: "Saikai Ryokan",
    city: "Kyoto",
    country: "Japan",
    rating: 4.9,
    reviews: 612,
    pricePerNight: 540,
    currency: "USD",
    heroImage: "/saikai-ryokan-kyoto-traditional-japanese-hotel-gar.jpg",
    gallery: [
      "/kyoto-ryokan-tatami-room.jpg",
      "/kyoto-ryokan-onsen-cedar-bath.jpg",
      "/kyoto-ryokan-kaiseki-dinner.jpg",
      "/kyoto-ryokan-zen-garden.jpg",
    ],
    tags: ["Traditional", "Onsen"],
    amenities: ["Wifi", "Spa", "Restaurant", "Room service"],
    description:
      "A family-run ryokan tucked between the Kamo River and Gion's lantern-lit streets. Tatami suites with private cedar onsens and a nightly kaiseki menu sourced from local farms.",
    highlights: ["Private cedar onsen", "9-course kaiseki", "Tea ceremony daily"],
    rooms: [
      {
        id: "r_01",
        name: "Tatami Garden Room",
        description: "Private garden, futon bedding.",
        capacity: 2,
        bed: "2 Futons",
        pricePerNight: 540,
        image: "/kyoto-tatami-garden-room.jpg",
      },
      {
        id: "r_02",
        name: "Onsen Suite",
        description: "Private indoor/outdoor hot spring.",
        capacity: 3,
        bed: "3 Futons",
        pricePerNight: 820,
        image: "/kyoto-onsen-suite-private-spring.jpg",
      },
    ],
  },
  {
    id: "h_04",
    slug: "the-dunes-tulum",
    name: "The Dunes Tulum",
    city: "Tulum",
    country: "Mexico",
    rating: 4.7,
    reviews: 1876,
    pricePerNight: 395,
    currency: "USD",
    heroImage: "/the-dunes-tulum-beachfront-boutique-hotel.jpg",
    gallery: [
      "/tulum-hotel-beach-palapa.jpg",
      "/tulum-hotel-cenote-pool.jpg",
      "/tulum-hotel-yoga-platform.jpg",
      "/tulum-hotel-jungle-suite.jpg",
    ],
    tags: ["Beachfront", "Wellness"],
    amenities: [
      "Wifi",
      "Pool",
      "Beach access",
      "Spa",
      "Restaurant",
      "Bar",
      "Pet friendly",
    ],
    description:
      "Beachfront eco-resort between the jungle and the sea. Thatched palapas, cenote pools, and a daily sunrise yoga practice on a floating deck.",
    highlights: ["Private cenote pool", "Sunrise yoga deck", "Farm-to-palapa kitchen"],
    rooms: [
      {
        id: "r_01",
        name: "Jungle Palapa",
        description: "Thatched palapa, king bed.",
        capacity: 2,
        bed: "1 King",
        pricePerNight: 395,
        image: "/tulum-jungle-palapa-room.jpg",
      },
      {
        id: "r_02",
        name: "Beachfront Villa",
        description: "Private plunge pool, ocean view.",
        capacity: 4,
        bed: "2 Kings",
        pricePerNight: 890,
        image: "/tulum-beachfront-villa-plunge-pool.jpg",
      },
    ],
  },
  {
    id: "h_05",
    slug: "the-monarch-new-york",
    name: "The Monarch, New York",
    city: "New York",
    country: "United States",
    rating: 4.6,
    reviews: 3210,
    pricePerNight: 712,
    currency: "USD",
    heroImage: "/the-monarch-new-york-luxury-midtown-hotel.jpg",
    gallery: [
      "/new-york-hotel-art-deco-lobby.jpg",
      "/new-york-hotel-skyline-suite.jpg",
      "/new-york-hotel-jazz-bar.jpg",
      "/new-york-hotel-rooftop-pool.jpg",
    ],
    tags: ["City icon", "Jazz bar"],
    amenities: [
      "Wifi",
      "Gym",
      "Pool",
      "Restaurant",
      "Bar",
      "Business center",
      "Room service",
      "Parking",
    ],
    description:
      "Midtown art-deco landmark with skyline suites, a subterranean jazz bar, and a rooftop pool. A block from Bryant Park and 10 minutes from Broadway.",
    highlights: ["Skyline suites", "Live jazz nightly", "Rooftop pool"],
    rooms: [
      {
        id: "r_01",
        name: "Deluxe King",
        description: "Skyline view, king bed.",
        capacity: 2,
        bed: "1 King",
        pricePerNight: 712,
        image: "/new-york-deluxe-king-skyline.jpg",
      },
      {
        id: "r_02",
        name: "Art Deco Suite",
        description: "Separate living room, walk-in closet.",
        capacity: 3,
        bed: "1 King + Sofa",
        pricePerNight: 1180,
        image: "/new-york-art-deco-suite.jpg",
      },
    ],
  },
  {
    id: "h_06",
    slug: "the-atlas-marrakech",
    name: "The Atlas Marrakech",
    city: "Marrakech",
    country: "Morocco",
    rating: 4.8,
    reviews: 856,
    pricePerNight: 310,
    currency: "USD",
    heroImage: "/the-atlas-marrakech-riad-hotel-courtyard.jpg",
    gallery: [
      "/marrakech-riad-courtyard-fountain.jpg",
      "/marrakech-riad-rooftop-sunset.jpg",
      "/marrakech-riad-hammam.jpg",
      "/marrakech-riad-tagine-dinner.jpg",
    ],
    tags: ["Riad", "Medina"],
    amenities: ["Wifi", "Pool", "Spa", "Restaurant", "Bar", "Airport shuttle"],
    description:
      "A restored riad inside the Medina walls with zellige-tiled courtyards, a cedar-beam hammam, and a rooftop terrace that overlooks the Koutoubia minaret.",
    highlights: ["Rooftop mint tea service", "Cedar hammam", "Zellige courtyards"],
    rooms: [
      {
        id: "r_01",
        name: "Courtyard Room",
        description: "Garden view, zellige tiles.",
        capacity: 2,
        bed: "1 Queen",
        pricePerNight: 310,
        image: "/marrakech-courtyard-room.jpg",
      },
      {
        id: "r_02",
        name: "Medina Suite",
        description: "Private terrace over the Medina.",
        capacity: 3,
        bed: "1 King + Day bed",
        pricePerNight: 560,
        image: "/marrakech-medina-suite-terrace.jpg",
      },
    ],
  },
]

export function getHotel(slug: string) {
  return hotels.find((h) => h.slug === slug)
}

export const allAmenities: Amenity[] = [
  "Wifi",
  "Pool",
  "Spa",
  "Gym",
  "Restaurant",
  "Bar",
  "Parking",
  "Pet friendly",
  "Airport shuttle",
  "Beach access",
  "Business center",
  "Room service",
]

export const bookings: Booking[] = [
  {
    id: "BK-10294",
    guest: "Amelia Chen",
    email: "amelia.chen@forsythe.co",
    avatar: "/avatars/amelia.jpg",
    hotel: "Aurora Grand Reykjavík",
    hotelId: "h_01",
    room: "Aurora Suite",
    checkIn: "2026-05-02",
    checkOut: "2026-05-06",
    nights: 4,
    total: 2992,
    status: "Confirmed",
    createdAt: "2026-04-11",
  },
  {
    id: "BK-10293",
    guest: "Marcus Okafor",
    email: "marcus@okaforstudio.com",
    avatar: "/avatars/marcus.jpg",
    hotel: "Palazzo Celeste",
    hotelId: "h_02",
    room: "Duomo View Suite",
    checkIn: "2026-04-22",
    checkOut: "2026-04-25",
    nights: 3,
    total: 2820,
    status: "Checked-in",
    createdAt: "2026-04-09",
  },
  {
    id: "BK-10292",
    guest: "Sofia Romano",
    email: "sofia.romano@maison.fr",
    avatar: "/avatars/sofia.jpg",
    hotel: "The Dunes Tulum",
    hotelId: "h_04",
    room: "Beachfront Villa",
    checkIn: "2026-06-14",
    checkOut: "2026-06-21",
    nights: 7,
    total: 6230,
    status: "Confirmed",
    createdAt: "2026-04-08",
  },
  {
    id: "BK-10291",
    guest: "Daniel Park",
    email: "daniel.park@northwind.io",
    hotel: "Saikai Ryokan",
    hotelId: "h_03",
    room: "Onsen Suite",
    checkIn: "2026-04-18",
    checkOut: "2026-04-20",
    nights: 2,
    total: 1640,
    status: "Pending",
    createdAt: "2026-04-07",
  },
  {
    id: "BK-10290",
    guest: "Isabelle Laurent",
    email: "isabelle@laurent.com",
    hotel: "The Monarch, New York",
    hotelId: "h_05",
    room: "Art Deco Suite",
    checkIn: "2026-04-14",
    checkOut: "2026-04-17",
    nights: 3,
    total: 3540,
    status: "Completed",
    createdAt: "2026-04-02",
  },
  {
    id: "BK-10289",
    guest: "Omar Haddad",
    email: "omar@haddadcreative.com",
    hotel: "The Atlas Marrakech",
    hotelId: "h_06",
    room: "Medina Suite",
    checkIn: "2026-05-28",
    checkOut: "2026-06-03",
    nights: 6,
    total: 3360,
    status: "Confirmed",
    createdAt: "2026-04-06",
  },
  {
    id: "BK-10288",
    guest: "Hannah Weiss",
    email: "hannah.weiss@bmail.de",
    hotel: "Palazzo Celeste",
    hotelId: "h_02",
    room: "Classic Frescoed Room",
    checkIn: "2026-04-16",
    checkOut: "2026-04-18",
    nights: 2,
    total: 1256,
    status: "Cancelled",
    createdAt: "2026-04-05",
  },
  {
    id: "BK-10287",
    guest: "Rahul Menon",
    email: "rahul@menonco.in",
    hotel: "The Dunes Tulum",
    hotelId: "h_04",
    room: "Jungle Palapa",
    checkIn: "2026-07-01",
    checkOut: "2026-07-05",
    nights: 4,
    total: 1580,
    status: "Confirmed",
    createdAt: "2026-04-04",
  },
  {
    id: "BK-10286",
    guest: "Ines Martel",
    email: "ines@martel.pt",
    hotel: "Aurora Grand Reykjavík",
    hotelId: "h_01",
    room: "Harbor King Room",
    checkIn: "2026-04-20",
    checkOut: "2026-04-23",
    nights: 3,
    total: 1446,
    status: "Checked-in",
    createdAt: "2026-04-03",
  },
  {
    id: "BK-10285",
    guest: "Jun Tanaka",
    email: "jun@tanaka.jp",
    hotel: "Saikai Ryokan",
    hotelId: "h_03",
    room: "Tatami Garden Room",
    checkIn: "2026-05-09",
    checkOut: "2026-05-12",
    nights: 3,
    total: 1620,
    status: "Confirmed",
    createdAt: "2026-04-02",
  },
]

export const users: User[] = [
  {
    id: "U-2491",
    name: "Amelia Chen",
    email: "amelia.chen@forsythe.co",
    avatar: "/avatars/amelia.jpg",
    bookings: 14,
    lifetimeValue: 28420,
    status: "Active",
    joined: "2024-01-12",
    country: "Singapore",
  },
  {
    id: "U-2490",
    name: "Marcus Okafor",
    email: "marcus@okaforstudio.com",
    avatar: "/avatars/marcus.jpg",
    bookings: 9,
    lifetimeValue: 17820,
    status: "Active",
    joined: "2024-03-04",
    country: "Nigeria",
  },
  {
    id: "U-2489",
    name: "Sofia Romano",
    email: "sofia.romano@maison.fr",
    avatar: "/avatars/sofia.jpg",
    bookings: 22,
    lifetimeValue: 41200,
    status: "Active",
    joined: "2023-11-19",
    country: "France",
  },
  {
    id: "U-2488",
    name: "Daniel Park",
    email: "daniel.park@northwind.io",
    bookings: 3,
    lifetimeValue: 4920,
    status: "Invited",
    joined: "2026-03-28",
    country: "South Korea",
  },
  {
    id: "U-2487",
    name: "Isabelle Laurent",
    email: "isabelle@laurent.com",
    bookings: 6,
    lifetimeValue: 12060,
    status: "Active",
    joined: "2024-08-22",
    country: "Canada",
  },
  {
    id: "U-2486",
    name: "Omar Haddad",
    email: "omar@haddadcreative.com",
    bookings: 4,
    lifetimeValue: 8140,
    status: "Active",
    joined: "2025-01-16",
    country: "Morocco",
  },
  {
    id: "U-2485",
    name: "Hannah Weiss",
    email: "hannah.weiss@bmail.de",
    bookings: 1,
    lifetimeValue: 0,
    status: "Suspended",
    joined: "2025-10-02",
    country: "Germany",
  },
  {
    id: "U-2484",
    name: "Rahul Menon",
    email: "rahul@menonco.in",
    bookings: 7,
    lifetimeValue: 9860,
    status: "Active",
    joined: "2024-05-30",
    country: "India",
  },
]

export const revenueSeries = [
  { month: "Oct", revenue: 184200, bookings: 412 },
  { month: "Nov", revenue: 209800, bookings: 468 },
  { month: "Dec", revenue: 276400, bookings: 582 },
  { month: "Jan", revenue: 231600, bookings: 498 },
  { month: "Feb", revenue: 254300, bookings: 541 },
  { month: "Mar", revenue: 289700, bookings: 612 },
  { month: "Apr", revenue: 318420, bookings: 684 },
]

export const occupancySeries = [
  { day: "Mon", occupancy: 72 },
  { day: "Tue", occupancy: 76 },
  { day: "Wed", occupancy: 81 },
  { day: "Thu", occupancy: 85 },
  { day: "Fri", occupancy: 93 },
  { day: "Sat", occupancy: 97 },
  { day: "Sun", occupancy: 88 },
]

export const channelMix = [
  { channel: "Direct", share: 42 },
  { channel: "Web", share: 28 },
  { channel: "Partners", share: 18 },
  { channel: "Corporate", share: 12 },
]

export const kpis = {
  revenue: {
    value: 318420,
    delta: 12.4,
    currency: "USD",
  },
  bookings: {
    value: 684,
    delta: 8.1,
  },
  hotels: {
    value: 24,
    delta: 2,
  },
  cancellations: {
    value: 3.2,
    delta: -0.4,
    suffix: "%",
  },
}

export const statusColor: Record<Booking["status"], string> = {
  Confirmed: "bg-primary/10 text-primary ring-primary/20",
  Pending: "bg-warning/15 text-warning-foreground ring-warning/25",
  Cancelled: "bg-destructive/10 text-destructive ring-destructive/20",
  "Checked-in": "bg-success/15 text-success-foreground ring-success/25",
  Completed: "bg-muted text-muted-foreground ring-border",
}

export function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso))
}

export type LocaleOption = {
  label: string
  value: string
  country: string
}

export const currencyOptions: LocaleOption[] = [
  { label: "US Dollar", value: "USD", country: "United States" },
  { label: "Euro", value: "EUR", country: "European Union" },
  { label: "British Pound", value: "GBP", country: "United Kingdom" },
  { label: "Japanese Yen", value: "JPY", country: "Japan" },
  { label: "Canadian Dollar", value: "CAD", country: "Canada" },
  { label: "Australian Dollar", value: "AUD", country: "Australia" },
]

const exchangeRates: Record<string, number> = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110,
  CAD: 1.25,
  AUD: 1.35,
}

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
  if (fromCurrency === toCurrency) return amount
  const amountInUSD = amount / exchangeRates[fromCurrency]
  return amountInUSD * exchangeRates[toCurrency]
}
