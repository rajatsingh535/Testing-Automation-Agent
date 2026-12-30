#!/bin/bash

echo "🔍 Testing Automation Agent - Status Check"
echo "==========================================="
echo ""

# Check backend
if curl -s http://localhost:3001/api/health > /dev/null 2>&1; then
    echo "✅ Backend:  Running on port 3001"
else
    echo "❌ Backend:  Not running"
fi

# Check frontend
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Frontend: Running on port 3000"
else
    echo "❌ Frontend: Not running"
fi

# Check demo app
if curl -s http://localhost:4000 > /dev/null 2>&1; then
    echo "✅ Demo App: Running on port 4000"
else
    echo "⚪ Demo App: Not running (optional)"
fi

echo ""
echo "==========================================="
echo ""

# If backend is not running
if ! curl -s http://localhost:3001/api/health > /dev/null 2>&1; then
    echo "⚠️  Backend is not running. Start it with:"
    echo "   npm run dev"
    exit 1
fi

# If frontend is not running
if ! curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "⚠️  Frontend is not running. Start it with:"
    echo "   npm run dev"
    exit 1
fi

echo "🎉 All services are running!"
echo ""
echo "📱 Access the app:"
echo "   http://localhost:3000"
echo ""
echo "🐛 Demo app (optional):"
echo "   cd demo-app && npm start"
echo "   http://localhost:4000"
