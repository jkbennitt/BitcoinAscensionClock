
# REST Express - Economic Metrics Dashboard

A full-stack web application that displays economic metrics including inflation, national debt, Bitcoin market cap, and VIX data with a Bitcoin-themed dark UI.

## 🚀 Features

- **Real-time Economic Data**: Fetches live data from multiple APIs
  - Bureau of Labor Statistics (BLS) for inflation data
  - U.S. Treasury API for national debt information
  - CoinGecko API for Bitcoin market cap
  - Alpha Vantage API for VIX data (optional with API key)
- **Modern UI**: Built with React, shadcn/ui, and Tailwind CSS
- **Database Integration**: PostgreSQL with Drizzle ORM
- **Session Management**: Secure authentication with PostgreSQL-backed sessions
- **Responsive Design**: Mobile-first approach with dark theme

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **shadcn/ui** component library
- **Tailwind CSS** for styling
- **TanStack Query** for data fetching
- **Wouter** for routing
- **Framer Motion** for animations

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** database
- **Passport.js** for authentication
- **Express Session** with PostgreSQL store

## 📦 Installation

1. **Clone and setup the project**:
   ```bash
   # The project is already set up in your Replit environment
   npm install
   ```

2. **Set up environment variables**:
   - The database is automatically provisioned in Replit
   - Optionally add your Alpha Vantage API key through the Secrets tab for VIX data

3. **Initialize the database**:
   ```bash
   npm run db:push
   ```

## 🚀 Development

Start the development server:
```bash
npm run dev
```

The application will be available at the provided Replit URL.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema changes

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Application pages
│   │   ├── lib/            # Utilities and configurations
│   │   └── hooks/          # Custom React hooks
├── server/                 # Backend Express application
│   ├── index.ts           # Main server file
│   ├── routes.ts          # API routes
│   └── storage.ts         # Database configuration
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Zod schemas and types
└── migrations/            # Database migrations
```

## 🔑 API Configuration

The application fetches data from multiple external APIs:

1. **Bureau of Labor Statistics** - No API key required
2. **U.S. Treasury** - No API key required  
3. **CoinGecko** - No API key required
4. **Alpha Vantage** - Optional API key for VIX data

To add your Alpha Vantage API key:
1. Go to the Secrets tab in Replit
2. Add a secret with key `ALPHA_VANTAGE_API_KEY`
3. Enter your API key as the value

## 🎨 Design System

The application uses a Bitcoin-themed design with:
- **Dark theme** as default
- **Bitcoin orange** (#F7931A) accent color
- **shadcn/ui** "new-york" style components
- **Responsive breakpoints** for mobile-first design
- **Accessibility features** with ARIA labels and keyboard navigation

## 🗄 Database

- **PostgreSQL** database with Neon serverless connection
- **Drizzle ORM** for type-safe database operations
- **Session storage** in PostgreSQL using connect-pg-simple
- **Automatic migrations** managed through Drizzle Kit

## 🚀 Deployment

The application is configured for deployment on Replit:

1. **Build Command**: `npm run build`
2. **Run Command**: `npm run start`
3. **Port**: 5000 (forwarded to 80/443 in production)

To deploy your application, use the Deployments tab in Replit.

## 📊 Economic Metrics

The dashboard displays:
- **Inflation Rate**: Current CPI inflation data
- **National Debt**: U.S. government debt levels
- **Bitcoin Market Cap**: Real-time Bitcoin market capitalization
- **VIX Index**: Volatility index (requires API key)
- **Confidence Metrics**: Calculated confidence scores
- **Overall Score**: Aggregated economic health indicator

## 🔐 Authentication

- Session-based authentication with Passport.js
- PostgreSQL session store for persistence
- Memory store fallback for development
- Secure session configuration with proper cookies

## 📱 Features

- **Real-time data updates** with configurable refresh intervals
- **Interactive charts** using Recharts
- **Responsive design** for all device sizes
- **Error handling** with graceful API fallbacks
- **Loading states** and user feedback
- **API key management** through secure environment variables

## 🤝 Contributing

1. Make your changes in the appropriate directories
2. Test your changes with `npm run dev`
3. Ensure TypeScript checks pass with `npm run check`
4. Build the project with `npm run build`

## 📄 License

MIT License - see the package.json for details.
