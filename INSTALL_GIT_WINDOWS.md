# Install Git on Windows - Step by Step

## 🚨 Problem: Git is Not Installed

You're seeing this error:
```
git : The term 'git' is not recognized
```

This means Git is not installed on your computer. Follow these steps:

## 📥 Step 1: Download Git

1. Go to: **https://git-scm.com/download/win**
2. Click the download button (it will download the latest version automatically)
3. The file will be named something like: `Git-2.42.0-64-bit.exe`

## 🔧 Step 2: Install Git

1. **Run the installer** you just downloaded
2. **Click "Next"** through the installation wizard
3. **Important Settings:**
   - ✅ Keep default options (they're fine)
   - ✅ Select "Git from the command line and also from 3rd-party software"
   - ✅ Use "Use bundled OpenSSH"
   - ✅ Use "Use the OpenSSL library"
   - ✅ Use "Checkout Windows-style, commit Unix-style line endings"
   - ✅ Use "Use MinTTY"
   - ✅ Keep default editor (usually Notepad or VSCode)
4. **Click "Install"**
5. Wait for installation to complete
6. **Click "Finish"**

## ✅ Step 3: Verify Installation

1. **Close your current PowerShell/Command Prompt window**
2. **Open a NEW PowerShell window** (important - restart terminal)
3. Navigate to your project:
   ```powershell
   cd "C:\Users\Deepu\stock market"
   ```
4. Test Git:
   ```powershell
   git --version
   ```
5. You should see something like: `git version 2.42.0.windows.1`

## 🎯 Step 4: Now Push to GitHub

Once Git is installed, follow the steps in [QUICK_START_GITHUB.md](QUICK_START_GITHUB.md)

---

## 🚀 Alternative: Install via Winget (Faster)

If you have Windows Package Manager (winget) installed:

```powershell
winget install --id Git.Git -e --source winget
```

Then restart your terminal and verify:
```powershell
git --version
```

---

## 📝 Quick Checklist

- [ ] Download Git from git-scm.com
- [ ] Run installer with default settings
- [ ] Close and reopen PowerShell
- [ ] Verify with `git --version`
- [ ] Then proceed with GitHub push steps

---

**After installing Git, come back to [QUICK_START_GITHUB.md](QUICK_START_GITHUB.md) to push your project!**


