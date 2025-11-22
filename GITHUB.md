# How to Push This Project to GitHub

This guide will walk you through pushing your StockMaster SCM project to GitHub.

## 📋 Prerequisites

1. **Git installed** - [Download Git](https://git-scm.com/download/win)
2. **GitHub account** - [Sign up for GitHub](https://github.com/signup)
3. **GitHub CLI (optional)** - For easier authentication

## 🚀 Step-by-Step Guide

### Step 1: Install Git (if not installed)

1. Download Git from: https://git-scm.com/download/win
2. Run the installer with default settings
3. Restart your terminal/IDE after installation
4. Verify installation:
   ```bash
   git --version
   ```

### Step 2: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name:** `stockmaster-scm` (or your preferred name)
   - **Description:** `Intelligent Supply Chain Management System`
   - **Visibility:** Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**
5. **Copy the repository URL** (you'll need it in Step 5)

### Step 3: Initialize Git in Your Project

Open PowerShell or Command Prompt in your project directory:

```powershell
# Navigate to your project
cd "C:\Users\Deepu\stock market"

# Initialize git repository
git init

# Verify it worked
git status
```

### Step 4: Configure Git (First Time Only)

If this is your first time using Git on this computer:

```powershell
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### Step 5: Add Files and Make First Commit

```powershell
# Add all files to staging
git add .

# Check what will be committed
git status

# Create your first commit
git commit -m "Initial commit: StockMaster SCM System"

# Verify commit was created
git log
```

### Step 6: Connect to GitHub and Push

```powershell
# Add GitHub repository as remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/stockmaster-scm.git

# Verify remote was added
git remote -v

# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note:** You'll be prompted for your GitHub username and password. 
- **Password:** Use a **Personal Access Token** (not your GitHub password)
  - Generate one at: https://github.com/settings/tokens
  - Select scopes: `repo` (full control of private repositories)

### Step 7: Verify on GitHub

1. Go to your GitHub repository page
2. You should see all your files uploaded
3. The README.md should display automatically

## 🔄 Future Updates

After making changes to your code:

```powershell
# Check what changed
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## 🔐 Authentication Methods

### Method 1: Personal Access Token (Recommended)

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `StockMaster Project`
4. Select scopes: **`repo`** (check all repo permissions)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again!)
7. Use this token as your password when pushing

### Method 2: GitHub CLI

```powershell
# Install GitHub CLI
winget install GitHub.cli

# Authenticate
gh auth login

# Then you can push without entering credentials
git push
```

### Method 3: SSH Keys (Advanced)

1. Generate SSH key:
   ```powershell
   ssh-keygen -t ed25519 -C "your.email@example.com"
   ```
2. Add to GitHub: https://github.com/settings/keys
3. Use SSH URL instead:
   ```powershell
   git remote set-url origin git@github.com:YOUR_USERNAME/stockmaster-scm.git
   ```

## 📁 What Gets Pushed

The `.gitignore` files ensure these are **NOT** pushed to GitHub:
- ✅ `node_modules/` - Dependencies (too large)
- ✅ `.env` files - Sensitive credentials
- ✅ `dist/` and `build/` - Build outputs
- ✅ Temporary files and logs
- ✅ Python cache files

**Important:** Make sure `backend/.env` is NOT committed (it contains secrets)!

## 🛠️ Troubleshooting

### "git is not recognized"
- **Solution:** Install Git and restart your terminal

### "Authentication failed"
- **Solution:** Use Personal Access Token instead of password
- Or set up SSH keys

### "Repository not found"
- **Solution:** Check repository name and URL
- Verify you have access to the repository

### "Permission denied"
- **Solution:** Check your GitHub username and token
- Ensure token has `repo` scope

### "Large file" errors
- **Solution:** Git has a 100MB file limit
- Remove large files or use Git LFS

### "Branch protection" errors
- **Solution:** If main branch is protected, create a new branch:
  ```powershell
  git checkout -b develop
  git push -u origin develop
  ```

## 📝 Quick Reference Commands

```powershell
# Check status
git status

# Add all files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

## 🎯 Best Practices

1. **Commit often** - Small, frequent commits are better
2. **Write clear commit messages** - Describe what changed
3. **Don't commit secrets** - Keep `.env` files local
4. **Use branches** - Create branches for features
5. **Pull before push** - Always pull latest changes first

## 📚 Additional Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Need Help?** Check GitHub's documentation or Stack Overflow for Git-related questions.


