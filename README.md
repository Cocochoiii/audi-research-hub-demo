# 🚗 AIR Research Hub Enterprise

<div align="center">
  
  **Audi Innovation Research Hub**
  
  Enterprise-grade research management platform built with modern technologies
  
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
  ![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react)
  ![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat-square&logo=node.js)
  ![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker)
</div>

---

## ✨ Features

### 📚 Research Management
- **Study Library** - Browse, search, and filter research studies
- **Advanced Search** - AI-powered search with suggestions
- **Study Details** - Comprehensive study views with findings, documents, and metrics
- **Featured Content** - Curated featured research highlights

### 📊 Analytics & Insights
- **Dashboard** - Real-time overview with stat cards and recent activity
- **Analytics** - Visual charts (Area, Bar, Pie) and performance metrics
- **Trend Radar** - Interactive technology trend tracking visualization

### 🔐 Enterprise Security
- **JWT Authentication** - Secure token-based auth with refresh tokens
- **Role-Based Access** - Admin, Researcher, Analyst, Viewer roles
- **Rate Limiting** - API protection against abuse
- **Input Validation** - Comprehensive request validation

### 🎨 Premium Audi Design
- **Dark Theme** - Premium dark UI with signature Audi red accents
- **Responsive** - Mobile-first design with smooth animations
- **Framer Motion** - Fluid page transitions and micro-interactions
- **Glass Effects** - Modern glassmorphism UI elements

---

## 🏗️ Project Structure

```
air-research-hub-enterprise/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── api/              # Axios client & API services
│   │   ├── components/       # Reusable UI components
│   │   │   ├── common/       # Button, Input, Modal, Badge, etc.
│   │   │   ├── layout/       # Layout with sidebar & header
│   │   │   └── study/        # StudyCard component
│   │   ├── hooks/            # Custom React hooks
│   │   ├── pages/            # Page components
│   │   ├── store/            # Redux Toolkit slices
│   │   ├── styles/           # Global Tailwind styles
│   │   ├── types/            # TypeScript definitions
│   │   └── utils/            # Utility functions
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── src/
│   │   ├── config/           # Environment configuration
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Auth, validation, rate limiting
│   │   ├── models/           # In-memory database with seed data
│   │   ├── routes/           # API route definitions
│   │   ├── services/         # Business logic layer
│   │   ├── types/            # TypeScript type definitions
│   │   └── utils/            # Logger, helpers, utilities
│   └── package.json
│
├── docker-compose.yml        # Container orchestration
├── package.json              # Root workspace configuration
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Docker & Docker Compose (for containerized deployment)

### Development Setup

```bash
# 1. Install all dependencies
npm run install:all

# 2. Start development servers (both client & server)
npm run dev
```

**Access Points:**
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend API: http://localhost:5000/api/v1
- ❤️ Health Check: http://localhost:5000/api/v1/health

### Docker Deployment

```bash
# Build and start all containers
npm run docker:up

# View container logs
npm run docker:logs

# Stop all containers
npm run docker:down
```

---

## 🔑 Demo Accounts

| Role       | Email                  | Password       |
|------------|------------------------|----------------|
| **Admin**      | coco.choi@audi.com     | Admin@123      |
| **Researcher** | li.wei@audi.com        | Research@123   |
| **Analyst**    | zhang.mei@audi.com     | Analyst@123    |

---

## 🔌 API Reference

### Authentication
```
POST   /api/v1/auth/login           # Login
POST   /api/v1/auth/register        # Register
POST   /api/v1/auth/refresh         # Refresh token
POST   /api/v1/auth/logout          # Logout
GET    /api/v1/auth/profile         # Get profile
PATCH  /api/v1/auth/profile         # Update profile
```

### Studies
```
GET    /api/v1/studies              # List studies (paginated)
GET    /api/v1/studies/featured     # Featured studies
GET    /api/v1/studies/recent       # Recent studies
GET    /api/v1/studies/search?q=    # Search studies
GET    /api/v1/studies/tags         # All tags
GET    /api/v1/studies/:id          # Study details
POST   /api/v1/studies              # Create study (auth)
PATCH  /api/v1/studies/:id          # Update study (auth)
DELETE /api/v1/studies/:id          # Delete study (admin)
```

### Analytics & Trends
```
GET    /api/v1/analytics/overview   # Platform overview
GET    /api/v1/analytics/studies    # Study analytics
GET    /api/v1/trends               # List trends
GET    /api/v1/trends/stats         # Trend statistics
GET    /api/v1/trends/:id           # Trend details
```

---

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library with hooks |
| TypeScript | Type-safe JavaScript |
| Redux Toolkit | State management |
| React Router 6 | Client routing |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| Recharts | Data visualization |
| Axios | HTTP client |
| Vite | Build tool |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express | Web framework |
| TypeScript | Type-safe code |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Winston | Structured logging |
| Express Validator | Input validation |
| Helmet | Security headers |

---

## 📁 Environment Configuration

### Server (server/.env)
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=air-research-hub-super-secret-key-2024
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=air-research-hub-refresh-secret-key-2024
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```

### Client (client/.env)
```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME=AIR Research Hub
```

---

## 🎯 Key Implementation Details

### Authentication Flow
1. User submits login credentials
2. Server validates and returns JWT access + refresh tokens
3. Client stores tokens in localStorage
4. Axios interceptor adds Bearer token to all requests
5. On 401 error, automatically refreshes token and retries

### State Management
- Redux Toolkit with createAsyncThunk for API calls
- Separate slices: auth, studies, analytics, trends
- Typed useAppDispatch and useAppSelector hooks

### UI Components
- Consistent component API with variants and sizes
- Tailwind CSS with custom Audi color palette
- Framer Motion for page transitions
- Responsive design with mobile-first approach

---

## 📄 License

MIT License - © 2024 Audi Innovation Research Team

---

<div align="center">
  <strong>Built with ❤️ for Audi Innovation Research</strong>
</div>
