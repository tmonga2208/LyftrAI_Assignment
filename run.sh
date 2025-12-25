#!/bin/bash
set -e

echo ">>> Setting up Universal Scraper..."

# Backend Setup
echo ">>> [Backend] Setting up Python environment..."
cd backend
rm -rf venv
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
playwright install chromium
cd ..

# Frontend Setup
echo ">>> [Frontend] installing dependencies..."
cd frontend
npm install
cd ..

# Start Services
echo ">>> Starting Services..."
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:5173"

(cd backend && source venv/bin/activate && uvicorn main:app --reload --port 8000) &
PID_BACKEND=$!

(cd frontend && npm run dev) &
PID_FRONTEND=$!

cleanup() {
    echo ">>> Shutting down..."
    kill $PID_BACKEND
    kill $PID_FRONTEND
}

trap cleanup EXIT
wait
