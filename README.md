# Investor Calculator

A full-stack web application for calculating investment returns using dollar-cost averaging. The application uses real stock market data from Yahoo Finance to simulate investment scenarios.

## Features

- **Investment Calculator**: Calculate returns with dollar-cost averaging strategy
- **Real-time Stock Data**: Uses yfinance to fetch actual market data
- **User Authentication**: JWT-based authentication with Google OAuth support
- **Portfolio Management**: Save and manage multiple investment scenarios
- **Responsive UI**: Modern interface built with Next.js and Shadcn UI

## Tech Stack

### Backend
- **FastAPI**: High-performance async web framework
- **SQLAlchemy**: ORM for database operations
- **PostgreSQL**: Relational database
- **yfinance**: Yahoo Finance data fetching
- **JWT**: Authentication tokens

### Frontend
- **Next.js**: React framework with App Router
- **Shadcn UI**: Modern component library
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript

## Project Structure

```
investor-calculator/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── config/         # Configuration
│   │   ├── database/       # Database models and connection
│   │   ├── models/         # SQLAlchemy models
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── requirements.txt
│   ├── Dockerfile
│   └── run_app.py
├── frontend/                # Next.js frontend
│   ├── src/
│   │   ├── app/            # Next.js app router pages
│   │   ├── components/     # React components
│   │   └── lib/            # Utilities and API client
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## Quick Start with Docker

1. **Clone the repository** (if applicable)

2. **Start the application**:
   ```bash
   docker-compose up --build
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Database: localhost:5432

## Manual Setup

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Start PostgreSQL** (locally or via Docker):
   ```bash
   docker run -d --name postgres -p 5432:5432 -e POSTGRES_DB=investor_calculator -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=password postgres:15-alpine
   ```

6. **Run the backend**:
   ```bash
   python run_app.py
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

4. **Run the frontend**:
   ```bash
   npm run dev
   ```

## API Documentation

Once the backend is running, visit http://localhost:8000/docs for interactive API documentation.

## Key Features

### Investment Calculator
- Input stock ticker, initial investment, monthly contribution, and time period
- Real-time ticker validation
- Dollar-cost averaging simulation
- Detailed monthly breakdown of investments

### Authentication
- Google OAuth integration
- JWT token-based authentication
- Secure API endpoints

### Portfolio Management
- Save investment scenarios
- Track multiple portfolios
- Historical performance analysis

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests (when implemented)
cd frontend
npm test
```

### Code Formatting
```bash
# Backend
black .
isort .

# Frontend
npm run lint
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql+psycopg2://admin:password@localhost:5432/investor_calculator
DEBUG=true
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
GOOGLE_CLIENT_ID=your-google-client-id
CORS_ALLOW_ORIGINS=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
