/**
 * Performance Optimization Utilities
 * Additional frontend scaling features
 */

// Prefetch critical resources
export function prefetchCriticalResources() {
  if (typeof window === 'undefined') return

  // Prefetch next page for faster navigation
  const prefetchLink = document.createElement('link')
  prefetchLink.rel = 'prefetch'
  prefetchLink.href = '/bookings'
  document.head.appendChild(prefetchLink)
}

// Intersection Observer for lazy loading
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
) {
  if (typeof window === 'undefined') return null

  return new IntersectionObserver(callback, {
    rootMargin: '50px',
    threshold: 0.1,
    ...options,
  })
}

// Debounce function for performance
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle function for performance
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Request animation frame for smooth animations
export function rafThrottle<T extends (...args: any[]) => any>(
  callback: T
): (...args: Parameters<T>) => void {
  let ticking = false

  return function tick(...args: Parameters<T>) {
    if (!ticking) {
      requestAnimationFrame(() => {
        callback(...args)
        ticking = false
      })
      ticking = true
    }
  }
}

// Memory cleanup for large datasets
export function cleanupLargeData(data: any[], maxSize: number = 1000) {
  if (data.length <= maxSize) return data
  return data.slice(0, maxSize)
}

// Preload images for critical above-the-fold content
export function preloadImages(imageUrls: string[]) {
  if (typeof window === 'undefined') return

  imageUrls.forEach((url) => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = url
    document.head.appendChild(link)
  })
}

// Get network connection type for adaptive loading
export function getEffectiveType(): 'slow-2g' | '2g' | '3g' | '4g' | null {
  if (typeof window === 'undefined') return null
  const connection = (navigator as any).connection
  return connection?.effectiveType || null
}

// Adjust quality based on network
export function getOptimalQuality(defaultQuality: number = 85): number {
  const effectiveType = getEffectiveType()
  
  switch (effectiveType) {
    case 'slow-2g':
    case '2g':
      return 60
    case '3g':
      return 75
    case '4g':
    default:
      return defaultQuality
  }
}

// Detect if device is low-end
export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false
  
  const hardwareConcurrency = navigator.hardwareConcurrency || 4
  const deviceMemory = (navigator as any).deviceMemory || 4
  
  return hardwareConcurrency <= 2 || deviceMemory <= 2
}

// Conditional rendering based on device capability
export function shouldRenderHeavyComponent(): boolean {
  return !isLowEndDevice()
}
