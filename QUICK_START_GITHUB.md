# Quick Start: Push to GitHub (5 Minutes)

## ⚡ Fast Track

### 0. ⚠️ IMPORTANT: Install Git First!

**If you see "git is not recognized" error, you MUST install Git first!**

👉 **See [INSTALL_GIT_WINDOWS.md](INSTALL_GIT_WINDOWS.md) for detailed installation steps**

**Quick Install:**
1. Download: https://git-scm.com/download/win
2. Run installer (use default settings)
3. **Close and reopen PowerShell** (important!)
4. Verify: `git --version`

### 1. Install Git (if needed)
Download: https://git-scm.com/download/win

### 2. Create GitHub Repository
- Go to https://github.com/new
- Name: `stockmaster-scm`
- Click **"Create repository"**
- **Copy the repository URL**

### 3. Run These Commands

Open PowerShell in your project folder and run:

```powershell
# Navigate to project
cd "C:\Users\Deepu\stock market"

# Initialize Git
git init

# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add all files
git add .

# First commit
git commit -m "Initial commit: StockMaster SCM System"

# Connect to GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-scm.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Authenticate
When prompted:
- **Username:** Your GitHub username
- **Password:** Use a [Personal Access Token](https://github.com/settings/tokens)
  - Generate token with `repo` scope
  - Use token as password

### ✅ Done!
Your project is now on GitHub!

---

**For detailed instructions, see [GITHUB.md](GITHUB.md)**

