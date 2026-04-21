"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { type Hotel, formatCurrency } from "@/lib/data"

const steps = [
  { id: 1, label: "Dates & room" },
  { id: 2, label: "Guest details" },
  { id: 3, label: "Payment" },
]

export function BookingFlow({ hotel }: { hotel: Hotel }) {
  const [step, setStep] = React.useState(1)
  const [dateRange, setDateRange] = React.useState<{
    from: Date | undefined
    to: Date | undefined
  }>({
    from: new Date(2026, 4, 18),
    to: new Date(2026, 4, 22),
  })
  const [guests, setGuests] = React.useState("2")
  const [roomId, setRoomId] = React.useState(hotel.rooms[0].id)
  const [addOns, setAddOns] = React.useState<string[]>([])
  const [paymentMethod, setPaymentMethod] = React.useState<"card" | "arrival">("card")
  const [complete, setComplete] = React.useState(false)

  const selectedRoom = hotel.rooms.find((r) => r.id === roomId) ?? hotel.rooms[0]
  const nights =
    dateRange.from && dateRange.to
      ? Math.max(
          1,
          Math.round(
            (dateRange.to.getTime() - dateRange.from.getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 1

  const addOnCatalog = [
    { id: "breakfast", label: "Daily breakfast", price: 42 },
    { id: "airport", label: "Private airport transfer", price: 180 },
    { id: "spa", label: "Spa credit ($150)", price: 150 },
  ]
  const addOnsTotal = addOns.reduce(
    (sum, id) => sum + (addOnCatalog.find((a) => a.id === id)?.price ?? 0),
    0,
  )
  const subtotal = selectedRoom.pricePerNight * nights + addOnsTotal
  const taxes = Math.round(subtotal * 0.12)
  const fees = 45
  const total = subtotal + taxes + fees

  const dateLabel =
    dateRange.from && dateRange.to
      ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d, yyyy")}`
      : "Select dates"

  function next() {
    if (step < 3) setStep(step + 1)
  }
  function prev() {
    if (step > 1) setStep(step - 1)
  }

  function onConfirm(e: React.FormEvent) {
    e.preventDefault()
    setComplete(true)
    toast.success(
      paymentMethod === "arrival"
        ? "Booking confirmed"
        : "Payment received",
      {
        description:
          paymentMethod === "arrival"
            ? `${hotel.name} · ${dateLabel} · Pay upon arrival`
            : `${hotel.name} · ${dateLabel}`,
      },
    )
  }

  if (complete) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center py-20 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success ring-4 ring-success/10">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h1 className="mt-6 font-serif text-4xl tracking-tight">
          Your stay is booked.
        </h1>
        <p className="mt-3 text-muted-foreground">
          We&apos;ve emailed your itinerary. A concierge will reach out shortly
          to confirm arrival details and any add-ons.
        </p>
        <div className="mt-8 w-full rounded-2xl border border-border bg-card p-6 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Confirmation
            </span>
            <span className="font-mono text-xs">BK-10300</span>
          </div>
          <p className="mt-3 text-lg font-semibold">{hotel.name}</p>
          <p className="text-sm text-muted-foreground">{selectedRoom.name} · {nights} nights</p>
          <Separator className="my-4" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total charged</span>
            <span className="font-semibold">{formatCurrency(total)}</span>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/hotels">Browse more stays</Link>
          </Button>
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Button variant="ghost" size="sm" asChild className="mb-3 -ml-2">
        <Link href={`/hotels/${hotel.slug}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to {hotel.name}
        </Link>
      </Button>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Secure checkout
        </p>
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
          Complete your booking
        </h1>
      </div>

      {/* Stepper */}
      <ol className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-2">
        {steps.map((s, i) => {
          const active = s.id === step
          const done = s.id < step
          return (
            <li key={s.id} className="flex flex-1 items-center gap-2">
              <button
                onClick={() => s.id < step && setStep(s.id)}
                className={cn(
                  "flex flex-1 items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  active && "bg-secondary",
                  done && "text-foreground",
                  !active && !done && "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium",
                    active && "bg-primary text-primary-foreground",
                    done && "bg-success/15 text-success",
                    !active && !done && "bg-secondary text-muted-foreground",
                  )}
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Step {s.id}
                  </span>
                  <span className="font-medium">{s.label}</span>
                </div>
              </button>
              {i < steps.length - 1 && (
                <span className="hidden h-px flex-1 bg-border md:block" />
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        <form onSubmit={onConfirm} className="flex flex-col gap-6">
          {step === 1 && (
            <>
              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-base font-semibold">Trip dates</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  When are you traveling?
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-left hover:bg-secondary/60">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                            Check in – out
                          </p>
                          <p className="text-sm">{dateLabel}</p>
                        </div>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-auto p-0">
                      <Calendar
                        mode="range"
                        numberOfMonths={2}
                        selected={dateRange as any}
                        onSelect={(r: any) => setDateRange(r ?? { from: undefined, to: undefined })}
                        defaultMonth={dateRange.from}
                      />
                    </PopoverContent>
                  </Popover>

                  <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
                    <UsersRound className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        Guests
                      </p>
                      <Select value={guests} onValueChange={setGuests}>
                        <SelectTrigger className="h-auto border-0 bg-transparent p-0 shadow-none focus:ring-0">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["1", "2", "3", "4", "5", "6"].map((g) => (
                            <SelectItem key={g} value={g}>
                              {g} {g === "1" ? "guest" : "guests"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-base font-semibold">Choose a room</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {hotel.rooms.length} options available for your dates.
                </p>
                <RadioGroup
                  value={roomId}
                  onValueChange={setRoomId}
                  className="mt-5 grid gap-3"
                >
                  {hotel.rooms.map((r) => {
                    const active = roomId === r.id
                    return (
                      <label
                        key={r.id}
                        htmlFor={`room-${r.id}`}
                        className={cn(
                          "group grid cursor-pointer grid-cols-[96px_1fr_auto] items-center gap-4 rounded-xl border p-3 transition-colors",
                          active
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-foreground/20",
                        )}
                      >
                        <div className="relative aspect-square overflow-hidden rounded-lg">
                          <Image
                            src={r.image || "/placeholder.svg"}
                            alt={r.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{r.name}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {r.description}
                          </p>
                          <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <BedDouble className="h-3 w-3" /> {r.bed}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <UsersRound className="h-3 w-3" /> Sleeps {r.capacity}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm font-semibold">
                              {formatCurrency(r.pricePerNight)}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              / night
                            </p>
                          </div>
                          <RadioGroupItem id={`room-${r.id}`} value={r.id} />
                        </div>
                      </label>
                    )
                  })}
                </RadioGroup>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h2 className="text-base font-semibold">Enhance your stay</h2>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Optional add-ons you can change up until 24 hours before arrival.
                </p>
                <div className="mt-5 grid gap-3">
                  {addOnCatalog.map((a) => {
                    const active = addOns.includes(a.id)
                    return (
                      <label
                        key={a.id}
                        className={cn(
                          "flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors",
                          active
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-foreground/20",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={active}
                            onChange={(e) => {
                              setAddOns((prev) =>
                                e.target.checked
                                  ? [...prev, a.id]
                                  : prev.filter((x) => x !== a.id),
                              )
                            }}
                          />
                          <span
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-md border",
                              active
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border",
                            )}
                          >
                            {active && <CheckCircle2 className="h-3.5 w-3.5" />}
                          </span>
                          <div>
                            <p className="text-sm font-medium">{a.label}</p>
                            <p className="text-xs text-muted-foreground">
                              Added to your folio
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-medium">
                          {formatCurrency(a.price)}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </section>

              <div className="flex justify-end">
                <Button type="button" onClick={next} size="lg">
                  Continue to guest details
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <section className="rounded-2xl border border-border bg-card p-6">
                <FieldSet>
                  <FieldLegend>Primary guest</FieldLegend>
                  <FieldGroup className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="firstName">First name</FieldLabel>
                      <Input id="firstName" required defaultValue="Amelia" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                      <Input id="lastName" required defaultValue="Chen" />
                    </Field>
                    <Field className="sm:col-span-2">
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        required
                        defaultValue="amelia.chen@forsythe.co"
                      />
                      <FieldDescription>
                        Your itinerary and access codes are sent here.
                      </FieldDescription>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="phone">Phone</FieldLabel>
                      <Input id="phone" type="tel" defaultValue="+1 (415) 555-0138" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="country">Country</FieldLabel>
                      <Select defaultValue="US">
                        <SelectTrigger id="country">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="GB">United Kingdom</SelectItem>
                          <SelectItem value="FR">France</SelectItem>
                          <SelectItem value="JP">Japan</SelectItem>
                          <SelectItem value="SG">Singapore</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <FieldSet>
                  <FieldLegend>Trip preferences</FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="special">Special requests</FieldLabel>
                      <Input
                        id="special"
                        placeholder="Late check-in, high floor, dietary needs…"
                      />
                      <FieldDescription>
                        We&apos;ll share this with the property but can&apos;t guarantee fulfillment.
                      </FieldDescription>
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </section>

              <div className="flex justify-between">
                <Button type="button" variant="ghost" onClick={prev}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button type="button" onClick={next} size="lg">
                  Continue to payment
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  <h2 className="text-base font-semibold">Payment method</h2>
                  <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Lock className="h-3 w-3" /> Encrypted with TLS 1.3
                  </span>
                </div>
                <FieldGroup className="mt-5 grid gap-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="rounded-xl border border-border p-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={paymentMethod === "card"}
                          onChange={() => setPaymentMethod("card")}
                          className="h-4 w-4"
                        />
                        <span className="font-medium">Pay now</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Secure payment by card at checkout.
                      </p>
                    </label>

                    <label className="rounded-xl border border-border p-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="arrival"
                          checked={paymentMethod === "arrival"}
                          onChange={() => setPaymentMethod("arrival")}
                          className="h-4 w-4"
                        />
                        <span className="font-medium">Pay upon arrival</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Reserve now and settle the bill at the property.
                      </p>
                    </label>
                  </div>

                  {paymentMethod === "card" ? (
                    <>
                      <Field>
                        <FieldLabel htmlFor="card">Card number</FieldLabel>
                        <Input id="card" placeholder="1234 1234 1234 1234" />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel htmlFor="exp">Expiration</FieldLabel>
                          <Input id="exp" placeholder="MM / YY" />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="cvc">CVC</FieldLabel>
                          <Input id="cvc" placeholder="123" />
                        </Field>
                      </div>
                      <Field>
                        <FieldLabel htmlFor="cardname">Name on card</FieldLabel>
                        <Input id="cardname" defaultValue="Amelia Chen" />
                      </Field>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-border bg-secondary/5 p-4 text-sm text-muted-foreground">
                      <p className="font-medium">Pay on arrival selected</p>
                      <p className="mt-2">
                        You will only provide payment details directly at the hotel
                        or property during check-in.
                      </p>
                    </div>
                  )}
                </FieldGroup>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-primary" />
                  <div className="text-sm">
                    <p className="font-medium">Free cancellation until 48 hrs before arrival</p>
                    <p className="mt-1 text-muted-foreground">
                      After that, your first night is non-refundable. The rest is
                      fully refundable until check-in.
                    </p>
                  </div>
                </div>
              </section>

              <div className="flex justify-between">
                <Button type="button" variant="ghost" onClick={prev}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button type="submit" size="lg">
                  {paymentMethod === "arrival" ? "Confirm booking" : "Confirm & pay"} {formatCurrency(total)}
                </Button>
              </div>
            </>
          )}
        </form>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[16/10]">
              <Image
                src={hotel.heroImage || "/placeholder.svg"}
                alt={hotel.name}
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs text-muted-foreground">
                {hotel.city}, {hotel.country}
              </p>
              <h3 className="mt-0.5 text-base font-semibold">{hotel.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {selectedRoom.name}
              </p>
              <div className="mt-4 flex flex-col gap-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Dates</span>
                  <span>{dateLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Guests</span>
                  <span>{guests}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <dl className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">
                    {formatCurrency(selectedRoom.pricePerNight)} × {nights} nt
                  </dt>
                  <dd>{formatCurrency(selectedRoom.pricePerNight * nights)}</dd>
                </div>
                {addOnsTotal > 0 && (
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Add-ons</dt>
                    <dd>{formatCurrency(addOnsTotal)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Service fee</dt>
                  <dd>{formatCurrency(fees)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Taxes</dt>
                  <dd>{formatCurrency(taxes)}</dd>
                </div>
                <Separator className="my-2" />
                <div className="flex items-center justify-between text-base font-semibold">
                  <dt>Total</dt>
                  <dd>{formatCurrency(total)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
