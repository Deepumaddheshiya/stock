# Commands to Push Project to GitHub

## ⚠️ STEP 0: Install Git First (Choose One Method)

### Method 1: Install via Winget (Fastest)
```powershell
winget install --id Git.Git -e --source winget
```
**Then close and reopen PowerShell before continuing!**

### Method 2: Manual Install
1. Download from: https://git-scm.com/download/win
2. Run installer with default settings
3. Close and reopen PowerShell

### Verify Git is Installed
```powershell
git --version
```
Should show: `git version 2.x.x`

---

## 📋 STEP 1: Navigate to Project Folder
```powershell
cd "C:\Users\Deepu\stock market"
```

---

## 📋 STEP 2: Configure Git (First Time Only - Replace with Your Info)
```powershell
git config --global user.name "Deepu"
git config --global user.email "your.email@example.com"
```

---

## 📋 STEP 3: Initialize Git Repository
```powershell
git init
```

---

## 📋 STEP 4: Add All Files
```powershell
git add .
```

---

## 📋 STEP 5: Create First Commit
```powershell
git commit -m "Initial commit: StockMaster SCM System"
```

---

## 📋 STEP 6: Create GitHub Repository First!

**Before running next commands:**
1. Go to: https://github.com/new
2. Create repository named: `stockmaster-scm`
3. **DO NOT** initialize with README
4. Copy the repository URL

---

## 📋 STEP 7: Add GitHub Remote (Replace YOUR_USERNAME)
```powershell
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-scm.git
```

**Example:**
```powershell
git remote add origin https://github.com/deepu123/stockmaster-scm.git
```

---

## 📋 STEP 8: Rename Branch to Main
```powershell
git branch -M main
```

---

## 📋 STEP 9: Push to GitHub
```powershell
git push -u origin main
```

**When prompted:**
- **Username:** Your GitHub username
- **Password:** Use a [Personal Access Token](https://github.com/settings/tokens)
  - Generate token with `repo` scope
  - Use token as password (NOT your GitHub password)

---

## 🔄 Future Updates (After Making Changes)
```powershell
git add .
git commit -m "Your commit message"
git push
```

---

## ✅ Complete Command Sequence (Copy All at Once)

**Make sure to:**
1. Install Git first (Step 0)
2. Create GitHub repository (Step 6)
3. Replace YOUR_USERNAME in Step 7
4. Generate Personal Access Token before Step 9

```powershell
# Navigate to project
cd "C:\Users\Deepu\stock market"

# Configure Git (first time only)
git config --global user.name "Deepu"
git config --global user.email "your.email@example.com"

# Initialize and push
git init
git add .
git commit -m "Initial commit: StockMaster SCM System"
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-scm.git
git branch -M main
git push -u origin main
```

---

## 🎯 Quick Checklist

- [ ] Git installed (`git --version` works)
- [ ] GitHub account created
- [ ] Repository created on GitHub.com
- [ ] Personal Access Token generated
- [ ] Commands executed successfully
- [ ] Files visible on GitHub

---

**Need help?** See [PUSH_TO_GITHUB_NOW.md](PUSH_TO_GITHUB_NOW.md) for detailed instructions.


