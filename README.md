# Gamer - Real-Time Sports Arbitrage Scanner

Gamer is a production-ready real-time sports arbitrage scanner built for Kenyan-accessible bookmakers. It aggregates odds, detects arbitrage opportunities, pushes live updates via WebSocket, and offers alerting and bankroll analytics.

## Tech Stack

- Backend: Python + FastAPI
- Frontend: React + Vite
- Database: MongoDB + Beanie
- Realtime: WebSockets
- Cache/Queue: Redis + Celery
- Scraping: Playwright + BeautifulSoup + httpx
- Authentication: JWT
- Styling: Tailwind CSS
- State management: Zustand
- Charts: Recharts
- Deployment: Docker + Docker Compose

## Repository Structure

- `backend/` - FastAPI backend service
- `frontend/` - React dashboard UI
- `docker-compose.yml` - Multi-service orchestration

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Setup

1. Copy environment variables:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Update `backend/.env` with your MongoDB, Redis, JWT, and alert credentials.

3. Start the services:
   ```bash
   docker compose up --build
   ```

4. Open the frontend at `http://localhost:5173`.
5. Backend API is available at `http://localhost:8000`.

## API Docs

Once running, the backend exposes Swagger UI at:

- `http://localhost:8000/docs`

## Development Notes

- The backend is asynchronous and uses Beanie for MongoDB ODM.
- The frontend is a modern React app with Tailwind CSS and Zustand state management.
- WebSocket live arbitrage updates are available through the `/ws/live` endpoint.

## Testing

Run backend tests from the `backend` directory:

```bash
cd backend
pytest
```
