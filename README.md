# Private Chat - Self-Destructing Chat Rooms

A real-time, private chat application with self-destructing rooms built with Next.js 16, Elysia, and Upstash Redis.

## Features

- **Self-Destructing Rooms**: Chat rooms automatically delete after 10 minutes
- **Real-time Messaging**: Instant message delivery using Upstash Realtime
- **Privacy-First**: No user registration required, anonymous usernames
- **Room Capacity**: Maximum 2 users per room
- **Manual Destruction**: Users can manually destroy rooms at any time
- **Persistent Sessions**: Username stored locally across sessions
- **Responsive Design**: Terminal-inspired dark theme UI

## Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **TanStack React Query** - Data fetching and caching
- **@upstash/realtime** - Real-time messaging
- **date-fns** - Date formatting
- **nanoid** - ID generation

### Backend

- **Elysia** - High-performance Bun web framework
- **@elysia/eden** - Type-safe API client
- **@upstash/redis** - Redis database
- **Zod** - Schema validation

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js Frontend                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Home Page  │  │  Room Page   │  │   Proxy      │  │
│  │  (Create)    │  │  (Chat)      │  │  (Auth)      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│         │                  │                  │          │
│         └──────────────────┼──────────────────┘          │
│                            │                             │
│  ┌─────────────────────────┼──────────────────────┐     │
│  │  Client Layer           │                      │     │
│  │  • React Query           │  • Eden Treaty       │     │
│  │  • Realtime Client       │  • API Client        │     │
│  └─────────────────────────┼──────────────────────┘     │
└────────────────────────────┼────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────┐
│                    Next.js API Routes                    │
│  ┌──────────────────────────┼──────────────────────┐    │
│  │  Elysia App              │                      │    │
│  │  • /api/room/*           │  • Auth Middleware    │    │
│  │  • /api/messages/*       │  • Redis Operations   │    │
│  │  • /api/realtime         │  • Realtime Events    │    │
│  └──────────────────────────┼──────────────────────┘    │
└────────────────────────────┼────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────┐
│                    Upstash Redis                         │
│  • Room metadata (meta:{roomId})                        │
│  • Messages (messages:{roomId})                         │
│  • TTL management (auto-expiration)                      │
│  • Realtime pub/sub                                     │
└─────────────────────────────────────────────────────────┘
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── [[...slugs]]/
│   │   │   ├── route.ts          # Elysia API routes
│   │   │   └── auth.ts           # Authentication middleware
│   │   └── realtime/
│   │       └── route.ts          # Realtime WebSocket handler
│   ├── components/
│   │   └── providers.tsx         # React Query & Realtime providers
│   ├── room/
│   │   └── [roomId]/
│   │       └── page.tsx          # Chat room interface
│   ├── page.tsx                  # Home page (room creation)
│   └── layout.tsx                # Root layout
├── hooks/
│   └── use-username.ts           # Anonymous username generation
├── lib/
│   ├── client.ts                 # Eden treaty API client
│   ├── realtime.ts               # Realtime schema & types
│   ├── realtime-client.ts        # Client-side realtime hook
│   └── redis.ts                  # Redis client setup
└── proxy.ts                      # Next.js proxy (room access control)
```

## How It Works

### Room Creation Flow

1. User visits homepage and sees their anonymous username
2. User clicks "CREATE SECURE ROOM"
3. Backend generates unique room ID using nanoid
4. Room metadata stored in Redis with 10-minute TTL
5. User redirected to `/room/{roomId}`

### Room Access Flow

1. User visits `/room/{roomId}` via link
2. Proxy middleware checks room existence in Redis
3. If room doesn't exist → redirect with error
4. If room is full (2 users) → redirect with error
5. Otherwise, generate auth token and add to connected users
6. Token stored in httpOnly cookie

### Messaging Flow

1. User types message and presses Enter/Send
2. Message validated (max 1000 chars)
3. Message stored in Redis list with nanoid ID
4. Realtime event emitted to room channel
5. All connected clients receive event and refetch messages
6. Room TTL refreshed to maintain 10-minute window

### Self-Destruction

- **Automatic**: Room expires after 10 minutes of creation
- **Manual**: Any user can click "DESTROY NOW" button
- **Cleanup**: All Redis keys deleted (meta, messages, history)
- **Notification**: All users redirected to homepage with "destroyed" flag

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Upstash Redis
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token

# Upstash Realtime
UPSTASH_REALTIME_URL=your_realtime_url
UPSTASH_REALTIME_TOKEN=your_realtime_token
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Upstash Redis instance
- Upstash Realtime instance

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd youtube2
```

2. Install dependencies:

```bash
npm install
# or
bun install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
# Edit .env.local with your Upstash credentials
```

4. Run the development server:

```bash
npm run dev
# or
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Key Implementation Details

### Authentication

- Token-based authentication using httpOnly cookies
- Tokens stored in Redis room metadata
- Middleware validates token on every API request
- Proxy handles initial room access and token generation

### Data Storage

**Redis Keys:**

- `meta:{roomId}` - Room metadata (connected users, creation time)
- `messages:{roomId}` - Message list (Redis List)
- `history:{roomId}` - Message history (for TTL sync)

**TTL Management:**

- Rooms created with 10-minute (600s) TTL
- TTL refreshed on each new message
- All related keys expire simultaneously

### Real-time Updates

- Upstash Realtime for WebSocket connections
- Schema-defined events: `chat.message`, `chat.destroy`
- Client subscribes to room channel on mount
- Server emits events on message send/destroy

### Security

- Room capacity enforcement (max 2 users)
- Token validation on all protected routes
- HttpOnly, secure, SameSite cookies
- Input validation with Zod schemas
- Message length limits (sender: 100 chars, text: 1000 chars)

## Design Decisions

### Why Elysia?

- High performance Bun framework
- Built-in type safety with Eden
- Middleware composition
- Lightweight compared to Express

### Why Upstash Redis?

- Serverless Redis with HTTP API
- Built-in TTL support
- Realtime pub/sub integration
- No connection pooling needed

### Why Next.js Proxy?

- Native Next.js 16 feature
- Runs before page rendering
- Handles auth and redirects efficiently
- Type-safe with NextRequest/NextResponse

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires JavaScript enabled
- Requires localStorage support

## Limitations

- Maximum 2 users per room
- Messages limited to 1000 characters
- Room lifetime: 10 minutes
- No message editing or deletion
- No user presence indicators
- No file/image sharing

## Future Enhancements

- [ ] Custom username support
- [ ] Message reactions
- [ ] Room persistence option
- [ ] File sharing
- [ ] User avatars
- [ ] Message search
- [ ] Room themes
- [ ] Mobile app

## License

Private - All rights reserved

## Author

Built with Next.js 16, Elysia, and Upstash
