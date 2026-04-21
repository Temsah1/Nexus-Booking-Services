"use client"

import * as React from "react"
import { CheckCircle2, Globe2, Phone, Sparkles, UserPlus } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"

export default function BusinessForm() {
  const [submitted, setSubmitted] = React.useState(false)
  const [serviceProvider, setServiceProvider] = React.useState(false)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background/70 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-sm">
              <div className="flex flex-col gap-4">
                <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  <Sparkles className="h-4 w-4" />
                  Business & service registration
                </div>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  List a property or offer your hospitality services.
                </h1>
                <p className="max-w-2xl text-muted-foreground">
                  Complete the form below to get started with Nexus Booking. If you&apos;d
                  like to offer your services to travelers and operators, mark the
                  service provider option and tell us how you can help.
                </p>
              </div>

              {submitted ? (
                <div className="mt-10 rounded-3xl border border-border bg-background p-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold">Thanks for registering</h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Our team has received your submission and will reach out within 24-48 hours.
                  </p>
                  <Button className="mt-6" onClick={() => setSubmitted(false)}>
                    Submit another request
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-10 space-y-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="companyName">Business name</Label>
                      <Input id="companyName" placeholder="Nexus Hospitality" required />
                    </div>
                    <div>
                      <Label htmlFor="contactEmail">Business email</Label>
                      <Input id="contactEmail" type="email" placeholder="hello@nexusbooking.com" required />
                    </div>
                    <div>
                      <Label htmlFor="contactPhone">Phone</Label>
                      <Input id="contactPhone" type="tel" placeholder="+1 555 123 4567" required />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" type="url" placeholder="https://" />
                    </div>
                  </div>

                  <div className="rounded-3xl border border-border bg-background p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold">Offer services on Nexus Booking</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          If you&apos;d like to offer your services, register in this form.
                        </p>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-slate-100 px-4 py-2 text-sm">
                        <input
                          type="checkbox"
                          checked={serviceProvider}
                          onChange={(event) => setServiceProvider(event.target.checked)}
                          className="h-4 w-4 rounded border-border bg-background"
                        />
                        Register as service provider
                      </label>
                    </div>

                    {serviceProvider && (
                      <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="serviceType">Service type</Label>
                          <Input id="serviceType" placeholder="Concierge, transfer, event planning" required />
                        </div>
                        <div>
                          <Label htmlFor="experience">Years of experience</Label>
                          <Input id="experience" type="number" min={0} placeholder="5" required />
                        </div>
                        <div className="sm:col-span-2">
                          <Label htmlFor="serviceDetails">Tell us about your services</Label>
                          <Textarea id="serviceDetails" placeholder="Describe your hotel services, guest experiences, or operational support offerings." required />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="propertyCity">Property city</Label>
                      <Input id="propertyCity" placeholder="Dubai" />
                    </div>
                    <div>
                      <Label htmlFor="propertyCountry">Property country</Label>
                      <Input id="propertyCountry" placeholder="United Arab Emirates" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us how you want to work with Nexus Booking." />
                  </div>

                  <Button type="submit" size="lg">
                    Send registration
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-6">
              <Card className="rounded-[2rem] border border-border bg-background p-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Globe2 className="h-4 w-4" />
                  <span>Trusted by hospitality teams worldwide</span>
                </div>
                <div className="mt-6 space-y-4 text-sm">
                  <p>
                    Nexus Booking makes it simple to list a hotel, offer travel services,
                    or manage guests from a single modern platform.
                  </p>
                  <p>
                    Use the business registration form to connect with our operations
                    team, add inventory, and launch service offerings faster.
                  </p>
                </div>
              </Card>

              <Card className="rounded-[2rem] border border-border bg-background p-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <UserPlus className="h-4 w-4" />
                  <span>Admin-ready workflows for property managers.</span>
                </div>
                <div className="mt-6 grid gap-4">
                  <div className="rounded-3xl border border-border p-4">
                    <p className="font-medium">Add or edit listings</p>
                    <p className="text-sm text-muted-foreground">
                      Admins can manage hotels, edit room inventory, and review guests.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-border p-4">
                    <p className="font-medium">Flexible payment options</p>
                    <p className="text-sm text-muted-foreground">
                      Guests can pay in advance or choose pay upon arrival at checkout.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
