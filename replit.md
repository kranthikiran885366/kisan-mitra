# Kisan Mitra - Farmer's Companion App

## Overview
Kisan Mitra is a comprehensive agricultural platform that helps farmers with crop guidance, weather updates, market rates, community forums, and expert consultations. The application has been successfully migrated from Vercel to Replit.

## Project Architecture

### Technology Stack
- **Frontend**: Next.js 14.2.16 (React 18.3.1)
- **Backend**: Express.js server with Node.js
- **Database**: MongoDB (via Mongoose)
- **UI Components**: Radix UI, Tailwind CSS, Framer Motion
- **Authentication**: JWT tokens with bcrypt

### Structure
```
├── app/                    # Next.js app directory (frontend pages)
├── components/             # Reusable React components
├── server/                 # Express backend server
│   ├── routes/            # API routes
│   ├── models/            # MongoDB models
│   ├── services/          # Business logic services
│   ├── middleware/        # Express middleware
│   └── scripts/           # Database seeding scripts
├── lib/                   # Shared utilities and API client
├── hooks/                 # Custom React hooks
└── styles/                # Global styles
```

## Recent Changes (October 12, 2025)

### Vercel to Replit Migration
1. **Port Configuration**: 
   - Frontend (Next.js) runs on port 5000 (Replit's required port)
   - Backend (Express) runs on port 3001 (internal)
   - Configured host binding to 0.0.0.0 for Replit compatibility

2. **API Proxying**:
   - Next.js rewrites configured to proxy `/api/*` requests to backend
   - Frontend API client updated to use relative URLs
   - CORS configured to allow Replit domains

3. **Unified Startup**:
   - Created `start.sh` script to run both frontend and backend
   - Backend starts first on port 3001
   - Frontend starts on port 5000 and proxies API requests

4. **Environment Variables**:
   - MONGODB_URI: Database connection string
   - JWT_SECRET: Authentication secret key
   - BACKEND_PORT: Internal backend port (default: 3001)
   - Optional: TWILIO_*, OPENWEATHER_API_KEY for additional features

## Environment Setup

### Required Secrets (Added via Replit Secrets)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation

### Optional Secrets (for extended features)
- `OPENWEATHER_API_KEY`: For weather data integration
- `TWILIO_ACCOUNT_SID`: For SMS notifications
- `TWILIO_AUTH_TOKEN`: For SMS notifications  
- `TWILIO_PHONE_NUMBER`: For SMS notifications

## Running the Application

### Development
The application automatically starts when you run the Replit project. The workflow executes:
```bash
npm run dev  # Runs start.sh
```

This starts both:
- Express backend on http://localhost:3001
- Next.js frontend on http://localhost:5000 (accessible via Replit URL)

### Production Deployment
The deployment is configured for Replit's Autoscale deployment:
- Build: Installs dependencies and builds Next.js
- Run: Starts both backend and frontend servers

## Database Configuration

### MongoDB Atlas Setup
If using MongoDB Atlas, ensure:
1. Replit's IP addresses are whitelisted in MongoDB Atlas Network Access
2. Database user has appropriate permissions
3. Connection string is properly formatted in MONGODB_URI secret

### Alternative: Replit Database
Consider using Replit's built-in PostgreSQL database for easier management and automatic whitelisting.

## API Structure

### Backend Routes (Express)
- `/api/auth` - User authentication and registration
- `/api/weather` - Weather updates and alerts
- `/api/crops` - Crop recommendations and guidance
- `/api/market` - Market prices and trends
- `/api/marketplace` - Farmer marketplace
- `/api/schemes` - Government schemes
- `/api/community` - Community forum
- `/api/expert` - Expert consultations
- `/api/doctor` - Crop disease diagnosis
- `/api/assistant` - AI assistant
- `/api/whatsapp` - WhatsApp integration

### Frontend API Client
Located in `lib/api.ts`, provides typed API methods for all endpoints.

## Known Issues & Notes

1. **MongoDB Connection**: If database shows "disconnected", ensure MongoDB Atlas has Replit's IP whitelisted
2. **WhatsApp Service**: Requires Twilio credentials to be configured
3. **React Hydration Warnings**: Minor Next.js warnings that don't affect functionality
4. **Metadata Warnings**: Next.js 14 viewport/themeColor metadata structure updates needed

## Development Tips

### Seeding Database
```bash
npm run seed:all           # Seed all data
npm run seed:marketplace   # Seed marketplace data
npm run seed:weather      # Seed weather data
```

### Backend Only
```bash
npm run backend
```

### Frontend Only
```bash
npm run next:dev
```

## User Preferences
- None specified yet

## Project Status
✅ Successfully migrated from Vercel to Replit
✅ Frontend and backend running without errors
✅ Environment variables configured (MONGODB_URI, JWT_SECRET)
✅ Deployment configuration set for production
✅ Development workflow running successfully
⚠️  MongoDB connection requires IP whitelisting in Atlas (see Database Configuration section)
🔄 Optional features (SMS, Weather API) pending configuration

## Migration Summary (October 12, 2025)
The application has been fully migrated to Replit with the following improvements:
- ✅ Dual-server architecture properly configured
- ✅ API proxying through Next.js rewrites
- ✅ Environment secrets securely managed
- ✅ Production deployment ready for Autoscale
- ✅ CORS configured for Replit domains
