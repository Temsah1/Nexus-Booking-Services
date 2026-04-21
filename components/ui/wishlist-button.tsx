'use client'

import * as React from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/contexts/wishlist-context'
import { cn } from '@/lib/utils'

interface WishlistButtonProps {
  hotelId: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function WishlistButton({ hotelId, className, size = 'md' }: WishlistButtonProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [isAnimating, setIsAnimating] = React.useState(false)

  const inWishlist = isInWishlist(hotelId)

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsAnimating(true)
    
    if (inWishlist) {
      removeFromWishlist(hotelId)
    } else {
      addToWishlist(hotelId)
    }
    
    setTimeout(() => setIsAnimating(false), 300)
  }

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  }

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleWishlist}
      className={cn(
        sizeClasses[size],
        'rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-300',
        isAnimating && 'scale-125',
        className
      )}
      aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        size={iconSizes[size]}
        className={cn(
          'transition-all duration-300',
          inWishlist ? 'fill-red-500 text-red-500' : 'text-foreground'
        )}
      />
    </Button>
  )
}
