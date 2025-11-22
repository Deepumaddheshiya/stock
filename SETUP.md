# Quick Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies

Run these commands from the project root:

```bash
# Install Node.js dependencies (backend + frontend)
npm run install:all

# Install Python ML libraries (requires Python 3.8+)
npm run install:ml
# Or manually: cd ml-predictions && pip install -r requirements.txt
```

This installs:
- ✅ Backend Node.js packages
- ✅ Frontend Node.js packages  
- ✅ Python ML libraries (Prophet, Scikit-learn, Pandas)

### Step 2: Setup Environment

Create `backend/.env` file:

```bash
# Windows PowerShell
New-Item -Path "backend\.env" -ItemType File

# Or manually create backend/.env with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stockmaster
JWT_SECRET=change-this-to-a-random-secret-key-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 3: Start MongoDB

**Windows:**
- MongoDB should start automatically if installed as a service
- Or run: `mongod` in a terminal

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongosh
# Type 'exit' to quit
```

### Step 4: Run the Application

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

### Step 5: Create First User

Open a new terminal and run:

```bash
# Windows PowerShell
curl.exe -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"email\":\"admin@stockmaster.com\",\"password\":\"admin123\",\"fullName\":\"Administrator\",\"role\":\"admin\"}"

# macOS/Linux
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@stockmaster.com","password":"admin123","fullName":"Administrator","role":"admin"}'
```

### Step 6: Access the Application

1. Open browser: **http://localhost:5173**
2. Login with:
   - Username: `admin`
   - Password: `admin123`

## ✅ Verification Checklist

- [ ] MongoDB is running (`mongosh` works)
- [ ] Backend server starts without errors (port 5000)
- [ ] Frontend server starts without errors (port 5173)
- [ ] Can register/login via API or frontend
- [ ] Can access dashboard after login

## 🐛 Common Issues

### "Cannot connect to MongoDB"
- **Solution:** Start MongoDB service or run `mongod`

### "Port 5000 already in use"
- **Solution:** Change `PORT` in `backend/.env` or kill the process using port 5000

### "Python not found" (for ML predictions)
- **Solution:** Install Python 3.8+ and ensure it's in PATH

### "Module not found" errors
- **Solution:** Run `npm install` in the respective directory (backend or frontend)

## 📚 Next Steps

1. Create locations via `/locations` page
2. Add products via `/products` page
3. Record stock movements via `/receipts` or `/deliveries`
4. View dashboard KPIs
5. Try ML predictions on `/predictions` page

---

**Need Help?** Check the main [README.md](README.md) for detailed documentation.

