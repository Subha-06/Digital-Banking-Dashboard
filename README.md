# Digital Banking Dashboard

A secure digital banking dashboard built with **Java + Spring Boot microservices** and an **Angular** frontend. Features clean architecture, REST API design, MSSQL persistence, comprehensive testing, and CI/CD integration.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Angular Frontend                          │
│                         (Port 4200)                              │
└─────────────────────────┬───────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  Auth Service   │ │ Account Service │ │Transaction Svc  │
│   (Port 8081)   │ │   (Port 8082)   │ │  (Port 8083)    │
└────────┬────────┘ └────────┬────────┘ └────────┬────────┘
         │                   │                   │
         └───────────────────┼───────────────────┘
                             ▼
                    ┌─────────────────┐
                    │     MSSQL       │
                    │   (Port 1433)   │
                    └─────────────────┘
```

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot 3 (Web, Validation, Security, Data JPA, Actuator)
- JWT Authentication
- MSSQL (Azure SQL compatible)
- OpenAPI/Swagger (springdoc)
- Flyway for database migrations
- JUnit 5, Spring Boot Test

### Frontend
- Angular 17+ (standalone components)
- TypeScript, RxJS
- Tailwind CSS
- Angular Material (optional)

### DevOps
- Docker + docker-compose
- GitHub Actions CI/CD

## 📋 Prerequisites

- Java 17
- Node.js 18+
- Docker Desktop
- Maven 3.8+

## 🚀 Quick Start

### 1. Clone and Setup Environment

```bash
# Clone the repository
git clone <repository-url>
cd digital-banking-dashboard

# Copy environment file
cp .env.example .env

# Edit .env with your settings (especially change passwords for production)
```

### 2. Start the Database

```bash
# Start MSSQL container
docker-compose up -d mssql

# Wait for it to be healthy (check with)
docker-compose ps
```

### 3. Run Backend Services

Each service can be run individually:

```bash
# Auth Service
cd backend/auth-service
mvn spring-boot:run

# In another terminal - Account Service
cd backend/account-service
mvn spring-boot:run

# In another terminal - Transaction Service
cd backend/transaction-service
mvn spring-boot:run
```

### 4. Run Frontend

```bash
cd frontend/web
npm install
npm start
```

The application will be available at `http://localhost:4200`

## 🐳 Running with Docker (Full Stack)

```bash
# Build and start all services
docker-compose --profile full up --build

# Or start only the database for local development
docker-compose up -d mssql
```

## 📡 API Endpoints

### Auth Service (Port 8081)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login and get JWT |
| GET | `/auth/me` | Get current user profile |

### Account Service (Port 8082)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/accounts` | List user's accounts |
| POST | `/accounts` | Create new account |
| GET | `/accounts/{id}` | Get account details |

### Transaction Service (Port 8083)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/transactions` | List transactions (paginated) |
| POST | `/transfers` | Create transfer between accounts |

## 🧪 Running Tests

### Backend Tests
```bash
# Run all tests for a service
cd backend/auth-service
mvn test

# Run with coverage
mvn verify
```

### Frontend Tests
```bash
cd frontend/web
npm test
```

## 📁 Project Structure

```
digital-banking-dashboard/
├── README.md
├── docker-compose.yml
├── .env.example
├── .github/
│   └── workflows/
│       └── ci.yml
├── backend/
│   ├── auth-service/        # Authentication & JWT
│   ├── account-service/     # Account management
│   ├── transaction-service/ # Transactions & transfers
│   └── common-lib/          # Shared DTOs & utilities
└── frontend/
    └── web/                 # Angular application
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 1433 |
| `DB_NAME` | Database name | digital_bank |
| `DB_USER` | Database user | sa |
| `DB_PASSWORD` | Database password | - |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_ISSUER` | JWT issuer claim | digital-bank |
| `JWT_EXP_MINUTES` | Token expiration | 60 |

## 📖 API Documentation

Once services are running, access Swagger UI:
- Auth Service: http://localhost:8081/swagger-ui.html
- Account Service: http://localhost:8082/swagger-ui.html
- Transaction Service: http://localhost:8083/swagger-ui.html

## 🏷️ Development Phases

- [x] **Phase 0**: Project Scaffolding
- [ ] **Phase 1**: Auth Service + Login UI
- [ ] **Phase 2**: Account Service + Dashboard
- [ ] **Phase 3**: Transaction Service + Transfers
- [ ] **Phase 4**: API Gateway + Observability
- [ ] **Phase 5**: Security & RBAC
- [ ] **Phase 6**: CI/CD Polish + Documentation

## 📄 License

MIT License
