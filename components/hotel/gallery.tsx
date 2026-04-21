"use client"

import * as React from "react"
import Image from "next/image"
import { Expand } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [hero, ...rest] = images
  const side = rest.slice(0, 4)

  return (
    <section className="relative">
      <div className="grid grid-cols-1 gap-2 overflow-hidden rounded-2xl md:grid-cols-4 md:grid-rows-2">
        <div className="relative aspect-[16/10] md:col-span-2 md:row-span-2 md:aspect-auto">
          <Image
            src={hero || "/placeholder.svg"}
            alt={alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
            className="object-cover"
          />
        </div>
        {side.map((src, i) => (
          <div key={i} className="relative hidden aspect-[4/3] md:block">
            <Image
              src={src || "/placeholder.svg"}
              alt={`${alt} — view ${i + 2}`}
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="secondary"
            size="sm"
            className="absolute bottom-4 right-4 shadow-md"
          >
            <Expand className="mr-2 h-4 w-4" /> View all {images.length} photos
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{alt}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {images.map((src, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={src || "/placeholder.svg"}
                  alt={`${alt} — view ${i + 1}`}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
