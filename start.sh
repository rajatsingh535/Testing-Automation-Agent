#!/bin/bash

# Testing Automation Agent - Quick Start Script

echo "🚀 Testing Automation Agent - Quick Start"
echo "========================================="
echo ""

# Check if MongoDB is running
echo "📊 Checking MongoDB..."
if pgrep -x "mongod" > /dev/null; then
    echo "✅ MongoDB is running"
else
    echo "⚠️  MongoDB is not running"
    echo ""
    echo "Starting MongoDB..."
    
    # Try to start MongoDB with brew
    if command -v brew &> /dev/null; then
        brew services start mongodb-community@7.0 2>/dev/null || brew services start mongodb-community 2>/dev/null
        sleep 2
        
        if pgrep -x "mongod" > /dev/null; then
            echo "✅ MongoDB started successfully"
        else
            echo "❌ Failed to start MongoDB"
            echo ""
            echo "Please install MongoDB:"
            echo "  brew tap mongodb/brew"
            echo "  brew install mongodb-community@7.0"
            echo "  brew services start mongodb-community@7.0"
            echo ""
            echo "Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas"
            echo "Update MONGODB_URI in .env with your Atlas connection string"
            exit 1
        fi
    else
        echo "❌ Homebrew not found. Please install MongoDB manually or use Atlas."
        exit 1
    fi
fi

echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if demo-app dependencies are installed
if [ ! -d "demo-app/node_modules" ]; then
    echo "📦 Installing demo app dependencies..."
    cd demo-app
    npm install
    cd ..
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo "⚠️  Please update LLM_API_KEY in .env for Phase 2+"
    echo ""
fi

echo "========================================="
echo "✨ Ready to start!"
echo ""
echo "Opening in separate terminals:"
echo "  Terminal 1: Main App (Frontend + Backend)"
echo "  Terminal 2: Demo App"
echo ""
echo "URLs:"
echo "  Main App:  http://localhost:3000"
echo "  Backend:   http://localhost:3001"
echo "  Demo App:  http://localhost:4000"
echo ""
echo "Press Ctrl+C in each terminal to stop"
echo "========================================="
echo ""

# Start main app in current terminal
echo "Starting main app..."
npm run dev
