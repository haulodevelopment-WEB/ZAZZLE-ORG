#!/usr/bin/env bash

# =======================================================================
#                           ZAZZLE SALON (v1.0)
#            Haute Coiffure & Luxury Beauty Experience — Dev Server
# =======================================================================

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "======================================================================="
echo "                          ZAZZLE SALON (v1.0)                          "
echo "           Haute Coiffure & Luxury Beauty Experience — Dev Server     "
echo "======================================================================="
echo ""

# 0. Free ports 3000 and 8080 if previously occupied
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
lsof -ti :8080 | xargs kill -9 2>/dev/null || true

# 1. Start Frontend Server on port 3000
echo "[1/3] Starting Frontend Server on http://localhost:3000..."
python3 -m http.server 3000 --directory "$DIR/frontend" > /dev/null 2>&1 &
FRONTEND_PID=$!

cleanup() {
  echo ""
  echo "Shutting down servers..."
  kill $FRONTEND_PID 2>/dev/null
  exit 0
}
trap cleanup SIGINT SIGTERM EXIT

echo "Frontend URL    : http://localhost:3000/home/home.html"
echo ""

# 2. Open in Default Browser
echo "[2/3] Opening Zazzle Salon in browser..."
sleep 1
if [[ "$OSTYPE" == "darwin"* ]]; then
  open "http://localhost:3000/home/home.html"
elif command -v xdg-open > /dev/null; then
  xdg-open "http://localhost:3000/home/home.html"
fi

# 3. Start Spring Boot Backend
echo ""
echo "[3/3] Starting Spring Boot Application (if needed)..."
echo "Backend Port    : http://localhost:8080"
echo ""
echo "======================================================================="
echo "  Zazzle Salon is live! Press Ctrl+C in this terminal to stop server.  "
echo "======================================================================="
echo ""

if [ -f "$DIR/mvnw" ]; then
  chmod +x "$DIR/mvnw"
  ./mvnw spring-boot:run &
  BACKEND_PID=$!
fi

# Always keep frontend web server alive
wait $FRONTEND_PID
