# Push to GitHub - Complete Guide

## 🎯 Current Status
You're getting "git is not recognized" - Git needs to be installed first!

## 📋 Complete Step-by-Step Process

### STEP 1: Install Git (REQUIRED FIRST)

**Option A: Manual Download (Recommended)**
1. Visit: **https://git-scm.com/download/win**
2. Download the installer
3. Run it with **default settings**
4. **Restart your PowerShell/terminal**

**Option B: Using Winget (if available)**
```powershell
winget install --id Git.Git -e --source winget
```

**Verify Installation:**
```powershell
git --version
```
Should show: `git version 2.x.x`

---

### STEP 2: Create GitHub Repository

1. Go to: **https://github.com/new**
2. Sign in (or create account)
3. Repository name: `stockmaster-scm`
4. Description: `Intelligent Supply Chain Management System`
5. Choose **Public** or **Private**
6. **DO NOT** check "Initialize with README"
7. Click **"Create repository"**
8. **Copy the repository URL** (you'll need it)

---

### STEP 3: Configure Git (First Time Only)

Open PowerShell in your project folder:

```powershell
# Navigate to project
cd "C:\Users\Deepu\stock market"

# Set your name (replace with your actual name)
git config --global user.name "Deepu"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify
git config --list
```

---

### STEP 4: Initialize and Push

```powershell
# Make sure you're in the project folder
cd "C:\Users\Deepu\stock market"

# Initialize Git repository
git init

# Add all files
git add .

# Check what will be committed
git status

# Create first commit
git commit -m "Initial commit: StockMaster SCM System"

# Add GitHub as remote (REPLACE YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-scm.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

### STEP 5: Authenticate

When you run `git push`, you'll be prompted:

**Username:** Your GitHub username

**Password:** ⚠️ **Use a Personal Access Token, NOT your GitHub password!**

**How to get a Personal Access Token:**

1. Go to: **https://github.com/settings/tokens**
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Name: `StockMaster Project`
4. Expiration: Choose your preference (90 days recommended)
5. **Select scopes:** Check **`repo`** (this gives full repository access)
6. Click **"Generate token"**
7. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
8. Paste this token as your password when pushing

---

### STEP 6: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. README.md should display automatically

---

## 🔄 Future Updates

After making code changes:

```powershell
git add .
git commit -m "Description of changes"
git push
```

---

## 🐛 Troubleshooting

### "git is not recognized"
- **Solution:** Install Git and restart PowerShell

### "Authentication failed"
- **Solution:** Use Personal Access Token (not password)
- Make sure token has `repo` scope

### "Repository not found"
- **Solution:** Check repository name and URL
- Make sure you created the repository on GitHub first

### "Permission denied"
- **Solution:** Verify your username and token are correct

### "Large file" error
- **Solution:** Remove large files or use Git LFS

---

## ✅ Quick Checklist

- [ ] Git installed and verified (`git --version` works)
- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Git configured (name and email)
- [ ] Project initialized (`git init`)
- [ ] Files added (`git add .`)
- [ ] First commit created
- [ ] Remote added (GitHub URL)
- [ ] Personal Access Token generated
- [ ] Successfully pushed to GitHub

---

## 📚 Need More Help?

- **Installation issues:** See [INSTALL_GIT_WINDOWS.md](INSTALL_GIT_WINDOWS.md)
- **Detailed guide:** See [GITHUB.md](GITHUB.md)
- **GitHub Docs:** https://docs.github.com

---

**You're all set! Once Git is installed, follow steps 2-6 above! 🚀**


