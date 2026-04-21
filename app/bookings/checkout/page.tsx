import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PaymentForm } from "@/components/booking/payment-form"
import { useBooking } from "@/contexts/booking-context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { hotels } from "@/lib/data"

export const metadata = {
  title: "Checkout",
  description: "Complete your booking payment",
}

export default function CheckoutPage() {
  const { currentBooking, addBooking, updateBookingStatus, clearCurrentBooking } = useBooking()
  const router = useRouter()

  if (!currentBooking) {
    router.push('/hotels')
    return null
  }

  const hotel = hotels.find(h => h.id === currentBooking.hotelId)

  const handlePaymentComplete = async (paymentMethodId: string) => {
    // Create booking record
    const booking = {
      ...currentBooking,
      id: 'booking_' + Math.random().toString(36).substr(2, 9),
      status: 'paid' as const,
      createdAt: new Date().toISOString(),
    }
    
    addBooking(booking)
    clearCurrentBooking()
    
    toast.success('Payment successful! Your booking is confirmed.')
    router.push('/bookings')
  }

  const handleCancel = () => {
    clearCurrentBooking()
    router.push('/hotels')
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="mb-8 font-serif text-4xl">Checkout</h1>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <PaymentForm
                amount={currentBooking.totalAmount}
                currency={currentBooking.currency}
                hotelName={currentBooking.hotelName}
                onPaymentComplete={handlePaymentComplete}
                onCancel={handleCancel}
              />
            </div>
            <div className="space-y-6">
              <div className="rounded-lg border bg-card p-6">
                <h2 className="mb-4 font-semibold text-lg">Booking Summary</h2>
                {hotel && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold">{hotel.name}</h3>
                      <p className="text-sm text-muted-foreground">{hotel.city}, {hotel.country}</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Check-in</span>
                        <span>{new Date(currentBooking.checkIn).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Check-out</span>
                        <span>{new Date(currentBooking.checkOut).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Guests</span>
                        <span>{currentBooking.guests}</span>
                      </div>
                    </div>
                    <div className="space-y-2 pt-4 border-t">
                      {currentBooking.rooms.map((room) => (
                        <div key={room.id} className="flex justify-between text-sm">
                          <span>{room.name} x {room.quantity}</span>
                          <span>${room.price * room.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between pt-4 border-t text-lg font-semibold">
                      <span>Total</span>
                      <span>${currentBooking.totalAmount}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
