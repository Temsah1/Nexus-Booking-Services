# Nexus Booking - Booking.com-Scale Architecture

This document outlines the production-ready, scalable architecture implemented to support Booking.com-level traffic and reliability.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CDN (Vercel Edge)                        │
└─────────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js Application Cluster                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │   Server 1   │  │   Server 2   │  │   Server N   │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Redis      │    │ Elasticsearch │    │  PostgreSQL  │
│  (Caching)   │    │   (Search)    │    │   (Primary)   │
└──────────────┘    └──────────────┘    └──────────────┘
                                               │
                                        ┌──────┴──────┐
                                        ▼              ▼
                                 ┌──────────┐   ┌──────────┐
                                 │ Replica 1 │   │ Replica 2 │
                                 └──────────┘   └──────────┘
```

## Infrastructure Components

### 1. Database Layer (PostgreSQL)

**Features:**
- **Multi-tenancy support** via Tenant model
- **Read replicas** for horizontal read scaling
- **Connection pooling** with Prisma
- **Full-text search** with pg_trgm extension
- **Vector support** for AI recommendations (pgvector)
- **Optimistic locking** for concurrent bookings

**Scaling Strategies:**
- Sharding by geography for >100M hotels
- Read replicas for search-heavy workloads
- Materialized views for aggregations

### 2. Caching Layer (Redis)

**Features:**
- Distributed caching with Redis Cluster
- Stale-while-revalidate pattern
- Distributed locking for booking operations
- Session store
- Rate limiting with sliding windows

**Cache Strategies:**
| Data Type | TTL | Pattern |
|-----------|-----|---------|
| Hotel Details | 1 hour | Stale-while-revalidate |
| Availability | 1 minute | Short TTL, frequent refresh |
| Search Results | 3 minutes | Query-based cache |
| User Sessions | 24 hours | Redis-native |

### 3. Search Engine (Elasticsearch)

**Features:**
- Full-text search with fuzzy matching
- Geo-distance search
- Faceted filtering (price, amenities, rating)
- Autocomplete suggestions
- Analytics logging

**Index Sharding:**
- 3 primary shards per index
- 1 replica for fault tolerance

### 4. API Layer (tRPC)

**Features:**
- Type-safe API with TypeScript
- Automatic input validation (Zod)
- Rate limiting middleware
- Request batching
- Optimistic updates

**Endpoints:**
- `hotel.search` - Elasticsearch-powered search
- `hotel.getBySlug` - Cached hotel details
- `booking.create` - Transactional booking with inventory management
- `booking.getMyBookings` - Paginated booking history

### 5. Real-time System (Pusher/WebSockets)

**Features:**
- Live availability updates
- Booking confirmation broadcasts
- Rate limit warnings
- Event batching for high throughput

### 6. Image CDN (Cloudinary)

**Features:**
- Automatic format optimization (WebP, AVIF)
- Responsive image generation
- Blur placeholders
- On-the-fly transformations

## Security Measures

### Rate Limiting
- **Strict:** 5 requests/minute (bookings)
- **Standard:** 60 requests/minute (searches)
- **Lenient:** 100 requests/minute (static content)
- **Burst handling:** Token bucket algorithm

### DDoS Protection
- IP-based request tracking
- Progressive penalties for suspicious traffic
- Automatic blocking at edge (Cloudflare/Vercel)

### Data Protection
- PII encryption at rest
- TLS 1.3 for all communications
- Secure session management
- GDPR-compliant data retention

## Performance Optimization

### Database
- Index on frequently queried columns
- Partial indexes for active hotels only
- Query result caching
- N+1 query elimination with Prisma

### Frontend
- Next.js App Router for SSR/Streaming
- Image optimization with next/image
- Code splitting and lazy loading
- Edge caching for static assets

### API
- Response compression (gzip/brotli)
- Request/response payload limits
- Pagination with cursor-based navigation
- Field selection to reduce payload size

## Deployment & Operations

### Multi-Region Setup
- Primary: `iad1` (US East)
- Secondary: `fra1` (Europe)
- Tertiary: `sin1` (Asia Pacific)

### CI/CD Pipeline
1. Lint & Type Check
2. Unit Tests
3. E2E Tests
4. Deploy to Staging
5. Smoke Tests
6. Deploy to Production
7. Database Migrations
8. Search Index Update

### Monitoring
- **Health Checks:** `/api/health` endpoint
- **Metrics:** Prometheus + Grafana
- **Error Tracking:** Sentry
- **Performance:** Vercel Analytics

### Cron Jobs
- Availability sync every 6 hours
- Search index update every 12 hours
- Booking reminders daily at 9 AM

## Development Setup

```bash
# Start all infrastructure services
docker-compose up -d

# Run database migrations
pnpm db:migrate

# Seed test data
pnpm db:seed

# Build search index
pnpm search:index

# Start development server
pnpm dev
```

## Load Testing

```bash
# Run k6 load tests
pnpm load-test

# Or directly
k6 run scripts/load-test.js
```

Default test configuration:
- 100 concurrent users for 5 minutes
- Ramp to 200 users
- Tests search, details, availability, and booking flows

## Scaling Checklist

Before going live:

- [ ] Database migrations applied
- [ ] Elasticsearch index created and populated
- [ ] Redis connection verified
- [ ] CDN configured for static assets
- [ ] SSL certificates installed
- [ ] Rate limiting enabled
- [ ] Error tracking configured (Sentry)
- [ ] Health checks passing
- [ ] Load tests passing (p95 < 500ms)
- [ ] Backup strategy configured
- [ ] Monitoring dashboards created
- [ ] Incident response runbook ready

## Cost Optimization

### Infrastructure Tiers

**Starter (1K hotels):**
- Vercel Pro ($20/month)
- PostgreSQL on RDS (db.t3.micro)
- Upstash Redis (free tier)
- Elasticsearch (single node)

**Growth (100K hotels):**
- Vercel Enterprise
- PostgreSQL read replicas
- Redis Cluster
- Elasticsearch cluster (3 nodes)

**Scale (1M+ hotels):**
- Multi-region deployment
- Database sharding
- CDN for all assets
- Dedicated Elasticsearch cluster

## Support & Troubleshooting

### Common Issues

**Database Connection Errors:**
- Check connection pool settings
- Verify `DATABASE_URL` format
- Monitor active connections

**Search Not Returning Results:**
- Verify Elasticsearch is running
- Check index exists: `GET /nexus_hotels_v1/_stats`
- Reindex if needed: `pnpm search:index`

**Cache Misses:**
- Check Redis connection
- Verify cache key format
- Monitor hit rate in Grafana

## License

Copyright (c) 2026 Nexus Booking. All rights reserved.
