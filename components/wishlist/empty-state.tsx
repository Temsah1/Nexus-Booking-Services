'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function EmptyState() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <Heart className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="mb-2 font-serif text-2xl">Your wishlist is empty</h2>
      <p className="mb-6 max-w-md text-muted-foreground">
        Save your favorite hotels and stays by clicking the heart icon on any hotel card.
      </p>
      <Button asChild>
        <Link href="/hotels">Browse hotels</Link>
      </Button>
    </div>
  )
}
