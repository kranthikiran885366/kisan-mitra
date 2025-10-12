#!/bin/bash

# Start the backend server in the background
echo "🚀 Starting Kisan Mitra Backend Server on port 3001..."
cd server && node server.js &
BACKEND_PID=$!

# Wait a moment for backend to initialize
sleep 2

# Return to root and start Next.js frontend
echo "🌐 Starting Next.js Frontend on port 5000..."
cd ..
npm run dev

# Cleanup: when frontend stops, stop backend too
kill $BACKEND_PID 2>/dev/null
