# Installing Git on Windows

## 🚀 Quick Installation

### Option 1: Download Installer (Recommended)

1. **Download Git for Windows:**
   - Go to: https://git-scm.com/download/win
   - Click the download button (it will auto-detect 64-bit or 32-bit)
   - The file will be named something like: `Git-2.42.0-64-bit.exe`

2. **Run the Installer:**
   - Double-click the downloaded `.exe` file
   - Click "Next" through the installation wizard
   - **Important:** Keep all default settings (they're fine)
   - Click "Install" and wait for completion
   - Click "Finish"

3. **Restart Your Terminal:**
   - Close your current PowerShell/Command Prompt window
   - Open a new PowerShell window
   - This is important so Git gets added to your PATH

4. **Verify Installation:**
   ```powershell
   git --version
   ```
   You should see something like: `git version 2.42.0.windows.1`

### Option 2: Using Winget (Windows Package Manager)

If you have Windows 10/11 with winget:

```powershell
winget install --id Git.Git -e --source winget
```

Then restart your terminal.

### Option 3: Using Chocolatey

If you have Chocolatey installed:

```powershell
choco install git
```

Then restart your terminal.

## ✅ After Installation

Once Git is installed, you can proceed with pushing to GitHub:

1. **Restart your terminal/PowerShell**
2. **Verify Git works:**
   ```powershell
   git --version
   ```
3. **Continue with the GitHub push steps** from `QUICK_START_GITHUB.md`

## 🔧 Troubleshooting

### "git is still not recognized after installation"
- **Solution:** Restart your computer (sometimes needed for PATH updates)
- Or manually add Git to PATH:
  - Git is usually installed at: `C:\Program Files\Git\cmd`
  - Add this to your system PATH environment variable

### "Permission denied" during installation
- **Solution:** Right-click installer → "Run as administrator"

### Need to update Git later?
- Just download and run the latest installer from git-scm.com
- It will update your existing installation

---

**Once Git is installed, return to [QUICK_START_GITHUB.md](QUICK_START_GITHUB.md) to push your project!**

