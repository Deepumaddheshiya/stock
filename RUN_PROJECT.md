# How to Run StockMaster SCM Project

## 🚀 Quick Start Guide

### Prerequisites Check

Before running, make sure you have:
- ✅ **Node.js** installed (v18+) - Check: `node --version`
- ✅ **MongoDB** installed and running - Check: `mongosh` or `mongo`
- ✅ **Python 3** installed (v3.8+) - Check: `python --version` (for ML features)

---

## 📦 Step 1: Install Dependencies

Open PowerShell in the project folder and run:

```powershell
# Navigate to project (if not already there)
cd "C:\Users\Deepu\stock market"

# Install all Node.js dependencies
npm run install:all

# Install Python ML libraries (optional, for predictions)
npm run install:ml
# Or manually: cd ml-predictions && pip install -r requirements.txt
```

**This will install:**
- Backend dependencies (Express, Mongoose, Socket.IO, etc.)
- Frontend dependencies (React, Vite, Tailwind, etc.)
- Python ML libraries (Prophet, Scikit-learn, Pandas)

---

## ⚙️ Step 2: Setup Environment Variables

1. **Create backend/.env file:**
   ```powershell
   # Copy the example file
   Copy-Item backend\env.example backend\.env
   ```

2. **Edit `backend/.env`** (or create it manually):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/stockmaster
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

   **Important:** Change `JWT_SECRET` to a random string for security!

---

## 🗄️ Step 3: Start MongoDB

**Windows:**
- MongoDB should start automatically if installed as a service
- Or manually: Open a new terminal and run `mongod`
- Verify: Open another terminal and run `mongosh` (should connect)

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Verify MongoDB is running:**
```powershell
mongosh
# Should connect successfully
# Type 'exit' to quit
```

---

## 🎯 Step 4: Run the Application

You need **TWO terminal windows** open:

### Terminal 1: Backend Server

```powershell
cd "C:\Users\Deepu\stock market\backend"
npm run dev
```

**Expected output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📊 Environment: development
```

### Terminal 2: Frontend Server

```powershell
cd "C:\Users\Deepu\stock market\frontend"
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🌐 Step 5: Access the Application

1. **Open your browser:** http://localhost:5173
2. **You'll see the login page**

---

## 👤 Step 6: Create Your First User

Before you can login, create a user account via API:

**Option A: Using PowerShell (curl.exe)**
```powershell
curl.exe -X POST http://localhost:5000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"username\":\"admin\",\"email\":\"admin@stockmaster.com\",\"password\":\"admin123\",\"fullName\":\"Administrator\",\"role\":\"admin\"}'
```

**Option B: Using Postman or API Client**
- URL: `POST http://localhost:5000/api/auth/register`
- Body (JSON):
  ```json
  {
    "username": "admin",
    "email": "admin@stockmaster.com",
    "password": "admin123",
    "fullName": "Administrator",
    "role": "admin"
  }
  ```

**Option C: Using Browser Console**
Open browser console (F12) on http://localhost:5173 and run:
```javascript
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'admin',
    email: 'admin@stockmaster.com',
    password: 'admin123',
    fullName: 'Administrator',
    role: 'admin'
  })
}).then(r => r.json()).then(console.log)
```

---

## 🔐 Step 7: Login

1. Go to: http://localhost:5173
2. Enter credentials:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click **Login**

---

## ✅ Step 8: Start Using the System

Once logged in, you can:

1. **Dashboard** - View KPIs and recent activity
2. **Products** - Add and manage inventory products
3. **Locations** - Set up warehouse locations
4. **Stock Moves** - Record receipts, deliveries, transfers
5. **Predictions** - Generate demand forecasts (requires ML setup)

---

## 🛠️ Troubleshooting

### "Cannot connect to MongoDB"
- **Solution:** Make sure MongoDB is running
  ```powershell
  mongosh
  # If this fails, start MongoDB service
  ```

### "Port 5000 already in use"
- **Solution:** Change `PORT` in `backend/.env` to another port (e.g., 5001)
- Or kill the process using port 5000:
  ```powershell
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### "Module not found" errors
- **Solution:** Reinstall dependencies
  ```powershell
  cd backend
  rm -r node_modules
  npm install
  ```

### "Python not found" (for ML predictions)
- **Solution:** Install Python 3.8+ from https://www.python.org/downloads/
- Or skip ML features - they're optional

### Frontend shows "Cannot connect to API"
- **Solution:** Make sure backend is running on port 5000
- Check `backend/.env` has correct `PORT=5000`

---

## 📋 Complete Command Checklist

```powershell
# 1. Install dependencies
npm run install:all
npm run install:ml

# 2. Setup environment
# Create backend/.env file (see Step 2)

# 3. Start MongoDB
mongosh  # Verify it works

# 4. Terminal 1 - Backend
cd backend
npm run dev

# 5. Terminal 2 - Frontend  
cd frontend
npm run dev

# 6. Create user (see Step 6)

# 7. Open browser: http://localhost:5173
# 8. Login and start using!
```

---

## 🎯 Quick Reference

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:5000 | 5000 |
| MongoDB | mongodb://localhost:27017 | 27017 |

---

## 📚 Next Steps

1. **Create Locations** - Go to Locations page, add warehouse locations
2. **Add Products** - Go to Products page, add inventory items
3. **Record Stock Moves** - Use Receipts/Deliveries to track inventory
4. **View Dashboard** - Monitor KPIs and alerts
5. **Try Predictions** - Generate demand forecasts (if ML is setup)

---

**Need more help?** Check [README.md](README.md) or [SETUP.md](SETUP.md) for detailed documentation.

