# Pelates Frontend — Next.js 14

Client-facing website, booking system, admin dashboard, and trainer panel for Pelates Clinic.

## Setup

```bash
cp .env.example .env.local   # fill in your Supabase credentials
pnpm install
pnpm run dev                 # http://localhost:3000
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `NEXT_PUBLIC_API_URL` | NestJS backend URL (e.g. `http://localhost:3001/api`) |

## Routes

### Public
| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, services, testimonials, CTA |
| `/about` | About the clinic |
| `/services` | Services & pricing |
| `/contact` | Contact form |
| `/booking` | 4-step booking wizard |
| `/my-bookings` | Client's booking history (auth required) |

### Auth
| Route | Description |
|-------|-------------|
| `/login` | Sign in |
| `/register` | Create account |

### Admin Dashboard (role: `admin`)
| Route | Description |
|-------|-------------|
| `/admin` | Overview — stats, charts, recent bookings |
| `/admin/bookings` | Manage all bookings |
| `/admin/users` | User management |
| `/admin/trainers` | Trainer management |
| `/admin/trainers/[id]` | Trainer detail + availability schedule |
| `/admin/services` | Services & pricing management |
| `/admin/payments` | Payment records & revenue |
| `/admin/analytics` | Charts — revenue, bookings, distribution |

### Trainer Panel (role: `trainer`)
| Route | Description |
|-------|-------------|
| `/trainer` | My schedule & today's sessions |
| `/trainer/availability` | Set weekly availability |
| `/trainer/clients` | My client list |

## Scripts

```bash
pnpm run dev          # development server
pnpm run build        # production build
pnpm run start        # run production build
pnpm run lint         # ESLint
pnpm run type-check   # TypeScript check (no emit)
```
