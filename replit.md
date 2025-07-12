# Economic Metrics Dashboard

## Overview

This application is a full-stack web dashboard that fetches and displays economic metrics including inflation, national debt, Bitcoin market cap, and VIX data. The app calculates confidence metrics and presents them in a visual format with a clock-like interface. It's built with a modern tech stack featuring React on the frontend and Express on the backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Form Handling**: React Hook Form with Zod for validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with a single `/api/metrics` endpoint
- **Session Management**: Express sessions with PostgreSQL storage

## Key Components

### Database Layer
- **Schema**: Defined in `shared/schema.ts` using Drizzle ORM
- **Migrations**: Managed through Drizzle Kit with migrations stored in `./migrations`
- **Connection**: Uses Neon serverless PostgreSQL with connection pooling

### API Integration
- **External APIs**: 
  - Bureau of Labor Statistics (BLS) for inflation data
  - U.S. Treasury API for national debt information
  - CoinGecko API for Bitcoin market cap
  - Alpha Vantage API for VIX data (optional with API key)
- **Error Handling**: Graceful fallbacks when external APIs fail

### Authentication & Sessions
- **Session Store**: PostgreSQL-backed sessions using `connect-pg-simple`
- **User Management**: Basic user schema with in-memory storage fallback

### UI Components
- **Design System**: shadcn/ui components with "new-york" style
- **Theme**: Dark theme with Bitcoin orange accents
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Accessibility**: ARIA labels and keyboard navigation support

## Data Flow

1. **User Input**: User optionally enters Alpha Vantage API key for VIX data
2. **API Request**: Frontend sends POST request to `/api/metrics`
3. **Data Fetching**: Backend concurrently fetches from multiple external APIs:
   - BLS API for Consumer Price Index (inflation)
   - Treasury API for national debt
   - CoinGecko API for Bitcoin market cap
   - Alpha Vantage API for VIX (if key provided)
4. **Data Processing**: Backend calculates confidence metrics based on economic indicators
5. **Response**: Structured metrics data returned to frontend
6. **Visualization**: Frontend renders data in cards and clock visualization using HTML5 Canvas

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query
- **Backend**: Express.js, Node.js
- **Database**: Drizzle ORM, Neon serverless PostgreSQL
- **Build Tools**: Vite, TypeScript, ESBuild

### UI Dependencies
- **Component Library**: Radix UI primitives
- **Styling**: Tailwind CSS, class-variance-authority
- **Icons**: Lucide React
- **Utilities**: clsx, date-fns

### External APIs
- **BLS API**: Free tier for inflation data
- **Treasury API**: Free government API for debt data
- **CoinGecko API**: Free tier for cryptocurrency data
- **Alpha Vantage API**: Requires API key for VIX data

## Deployment Strategy

### Development Environment
- **Dev Server**: Vite dev server with HMR for frontend
- **Backend**: tsx for TypeScript execution with hot reload
- **Database**: Local PostgreSQL or Neon development database

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend assets in production

### Environment Variables
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment setting (development/production)
- **REPL_ID**: Replit-specific environment detection

### Hosting Considerations
- **Database**: Requires PostgreSQL-compatible database (Neon recommended)
- **Runtime**: Node.js environment with support for ES modules
- **Build Process**: Requires build step for both frontend and backend
- **Session Storage**: Uses database for session persistence

The application is designed for easy deployment on platforms like Replit, Vercel, or any Node.js hosting service with PostgreSQL support.