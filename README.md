# StockMaster Intelligent SCM System

A comprehensive Supply Chain Management system built with modern technologies for real-time inventory management, demand forecasting, and warehouse operations.

## 🚀 Technology Stack

### Frontend
- **React 18** with **Vite** - Fast, modern frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time updates
- **PWA Support** - Progressive Web App capabilities

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **MongoDB** with **Mongoose** - NoSQL database
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - Authentication & authorization

### Machine Learning
- **Python 3** - ML prediction engine
- **Prophet** - Time series forecasting
- **Scikit-learn** - Anomaly detection
- **Pandas** - Data processing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
3. **Python 3** (v3.8 or higher) - [Download](https://www.python.org/downloads/)
4. **npm** or **yarn** (comes with Node.js)

## 🛠️ Installation & Setup

### Step 1: Clone or Navigate to Project Directory

```bash
cd "stock market"
```

### Step 2: Install All Dependencies

#### Option A: Install Everything at Once (Recommended)
```bash
npm run install:all
npm run install:ml
```

This will install:
- Root dependencies
- Backend dependencies (Node.js)
- Frontend dependencies (Node.js)
- ML dependencies (Python) - requires Python 3.8+ and pip

#### Option B: Install Manually

**Backend:**
```bash
cd backend
npm install
cd ..
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

**ML Predictions:**
```bash
cd ml-predictions
pip install -r requirements.txt
# Or on some systems: python -m pip install -r requirements.txt
cd ..
```

### Step 3: Configure Environment Variables

1. Copy the example environment file:
```bash
cp backend/.env.example backend/.env
```

2. Edit `backend/.env` and update the following:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stockmaster
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a strong, random string in production!

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start manually:
mongod
```

**macOS/Linux:**
```bash
# Using Homebrew (macOS)
brew services start mongodb-community

# Or manually
mongod
```

Verify MongoDB is running:
```bash
mongosh
# or
mongo
```

### Step 5: Run the Application

#### Development Mode (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

#### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend:**
```bash
cd backend
npm start
```

**Start Frontend (Production):**
```bash
cd frontend
npm run preview
```

## 👤 Default User Account

After starting the application, you'll need to create a user account. You can do this via the API:

```bash
# Register a new admin user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@stockmaster.com",
    "password": "admin123",
    "fullName": "Administrator",
    "role": "admin"
  }'
```

Or use the registration endpoint through the frontend (if implemented) or API client like Postman.

**Default Credentials (after registration):**
- Username: `admin`
- Password: `admin123`

## 📁 Project Structure

```
stockmaster-scm/
├── backend/                 # Node.js backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth & validation
│   ├── socket/             # Socket.IO handlers
│   └── server.js           # Entry point
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── App.jsx         # Main app component
│   └── vite.config.js      # Vite configuration
├── ml-predictions/         # Python ML scripts
│   ├── demand_forecast.py  # Prophet forecasting
│   ├── anomaly_detection.py # Anomaly detection
│   └── requirements.txt    # Python dependencies
└── README.md               # This file
```

## 🔑 Key Features

### 1. **Inventory Management**
- Product CRUD operations
- Multi-location stock tracking
- Barcode/QR code support
- Low stock alerts

### 2. **Stock Movements**
- Receipts (incoming stock)
- Deliveries (outgoing stock)
- Transfers between locations
- Adjustments
- Returns

### 3. **Real-Time Updates**
- Live dashboard KPIs
- Instant stock move notifications
- Low stock alerts
- Task queue updates

### 4. **Machine Learning**
- Demand forecasting (Prophet)
- Anomaly detection (Isolation Forest)
- Predictive analytics

### 5. **User Management**
- Role-based access control (RBAC)
- JWT authentication
- Multiple user roles: admin, manager, warehouse_staff, viewer

## 🧪 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/barcode/:barcode` - Find by barcode

### Stock Moves
- `GET /api/stock-moves` - List stock moves
- `POST /api/stock-moves` - Create stock move
- `GET /api/stock-moves/:id` - Get stock move details

### Locations
- `GET /api/locations` - List locations
- `POST /api/locations` - Create location
- `PUT /api/locations/:id` - Update location

### Dashboard
- `GET /api/dashboard/kpis` - Get dashboard KPIs
- `GET /api/dashboard/task-queue` - Get task queue

### Predictions
- `POST /api/predictions/demand-forecast` - Generate demand forecast
- `POST /api/predictions/anomaly-detection` - Detect anomalies

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check connection string in `backend/.env`
- Verify MongoDB is listening on default port 27017

### Port Already in Use
- Change `PORT` in `backend/.env`
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill
  ```

### Python Script Errors
- Ensure Python 3.8+ is installed: `python --version`
- Install dependencies: `pip install -r ml-predictions/requirements.txt`
- Check Python path in your system

### Frontend Build Errors
- Clear node_modules and reinstall:
  ```bash
  cd frontend
  rm -rf node_modules package-lock.json
  npm install
  ```

## 📝 Development Notes

### Adding New Features
1. Backend: Add routes in `backend/routes/`
2. Frontend: Add pages in `frontend/src/pages/`
3. Models: Define schemas in `backend/models/`

### Real-Time Events
Socket.IO events are emitted from:
- Product updates
- Stock moves
- Dashboard changes
- Low stock alerts

### ML Predictions
Python scripts are executed via Node.js `child_process`. Ensure Python is in your system PATH.

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in `.env`
2. Use process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start backend/server.js --name stockmaster-api
   ```

### Frontend Deployment
1. Build: `cd frontend && npm run build`
2. Deploy `dist/` folder to static hosting (Vercel, Netlify, etc.)

### MongoDB
- Use MongoDB Atlas for cloud hosting
- Update `MONGODB_URI` in production `.env`

## 📄 License

MIT License - feel free to use this project for your needs.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check MongoDB and Node.js logs

## 📤 Pushing to GitHub

To push this project to GitHub:

1. **Quick Start:** See [QUICK_START_GITHUB.md](QUICK_START_GITHUB.md) for a 5-minute guide
2. **Detailed Guide:** See [GITHUB.md](GITHUB.md) for complete instructions

**Important:** Make sure `backend/.env` is in `.gitignore` (it already is) - never commit secrets!

---

**Happy Coding! 🎉**

