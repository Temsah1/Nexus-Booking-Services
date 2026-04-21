/**
 * k6 Load Testing Suite
 * Tests API endpoints under various load conditions
 * 
 * Run: k6 run scripts/load-test.js
 */

import http from 'k6/http'
import { check, sleep, group } from 'k6'
import { Rate, Trend, Counter } from 'k6/metrics'

// Custom metrics
const searchLatency = new Trend('search_latency')
const bookingErrorRate = new Rate('booking_errors')
const cacheHitRate = new Rate('cache_hits')

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 100 },   // Ramp up to 100 users
    { duration: '5m', target: 100 },  // Stay at 100 users
    { duration: '2m', target: 200 },  // Ramp to 200 users
    { duration: '5m', target: 200 },  // Stay at 200 users
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed: ['rate<0.01'],     // Less than 1% errors
    search_latency: ['p(95)<300'],      // Search under 300ms
  },
}

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000'

// Simulated test data
const DESTINATIONS = ['New York', 'Paris', 'London', 'Tokyo', 'Dubai']
const DATES = ['2026-06-01', '2026-06-15', '2026-07-01']

export function setup() {
  // Health check before starting
  const health = http.get(`${BASE_URL}/api/health`)
  check(health, {
    'health check passes': (r) => r.status === 200,
  })
  
  return { baseUrl: BASE_URL }
}

export default function (data) {
  const baseUrl = data.baseUrl
  
  group('Search Flow', () => {
    // Simulate user searching for hotels
    const destination = DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)]
    const checkIn = DATES[Math.floor(Math.random() * DATES.length)]
    
    const searchPayload = JSON.stringify({
      query: destination,
      checkIn,
      checkOut: '2026-06-10',
      guests: 2,
      page: 1,
      limit: 20,
    })
    
    const searchStart = Date.now()
    const searchRes = http.post(`${baseUrl}/api/trpc/hotel.search`, searchPayload, {
      headers: { 'Content-Type': 'application/json' },
    })
    searchLatency.add(Date.now() - searchStart)
    
    check(searchRes, {
      'search returns 200': (r) => r.status === 200,
      'search returns results': (r) => {
        try {
          const body = JSON.parse(r.body)
          return body.result?.data?.hits !== undefined
        } catch {
          return false
        }
      },
    })
    
    sleep(Math.random() * 2 + 1) // Think time: 1-3 seconds
  })
  
  group('Hotel Details', () => {
    // View hotel details
    const hotelSlug = 'aurora-grand-reykjavik'
    
    const detailRes = http.get(
      `${baseUrl}/api/trpc/hotel.getBySlug?input=${encodeURIComponent(
        JSON.stringify({ slug: hotelSlug })
      )}`
    )
    
    check(detailRes, {
      'hotel details returns 200': (r) => r.status === 200,
      'hotel data is valid': (r) => {
        try {
          const body = JSON.parse(r.body)
          return body.result?.data?.hotel?.name !== undefined
        } catch {
          return false
        }
      },
    })
    
    sleep(Math.random() * 3 + 2) // Think time: 2-5 seconds
  })
  
  group('Availability Check', () => {
    // Check room availability (high-frequency endpoint)
    const availRes = http.post(
      `${baseUrl}/api/trpc/hotel.getBySlug`,
      JSON.stringify({
        slug: 'aurora-grand-reykjavik',
        checkIn: '2026-06-01',
        checkOut: '2026-06-05',
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )
    
    const hasCacheHeader = availRes.headers['X-Cache'] === 'HIT'
    cacheHitRate.add(hasCacheHeader)
    
    check(availRes, {
      'availability returns 200': (r) => r.status === 200,
    })
    
    sleep(Math.random() * 2 + 1)
  })
  
  // Only 5% of users proceed to booking
  if (Math.random() < 0.05) {
    group('Booking Flow', () => {
      const bookingPayload = JSON.stringify({
        hotelId: 'test-hotel-id',
        rooms: [{ roomId: 'test-room-id', quantity: 1 }],
        checkIn: '2026-06-01',
        checkOut: '2026-06-05',
        guests: [{ firstName: 'Test', lastName: 'User', isPrimary: true }],
      })
      
      const bookingRes = http.post(
        `${baseUrl}/api/trpc/booking.create`,
        bookingPayload,
        { headers: { 'Content-Type': 'application/json' } }
      )
      
      const hasError = bookingRes.status !== 200
      bookingErrorRate.add(hasError)
      
      check(bookingRes, {
        'booking handled': (r) => r.status === 200 || r.status === 401, // 401 if not authenticated
      })
      
      sleep(3)
    })
  }
}

export function teardown(data) {
  // Cleanup, generate report
  console.log('Load test completed')
  console.log(`Base URL: ${data.baseUrl}`)
}
