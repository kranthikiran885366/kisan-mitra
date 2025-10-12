#!/bin/bash

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Start the backend server in the background
echo "🚀 Starting Kisan Mitra Backend Server on port 3001..."
(cd server && node server.js) &
BACKEND_PID=$!

# Wait a moment for backend to initialize
sleep 2

# Start Next.js frontend
echo "🌐 Starting Next.js Frontend on port 5000..."
npm run next:dev

# Cleanup: when frontend stops, stop backend too
kill $BACKEND_PID 2>/dev/null
