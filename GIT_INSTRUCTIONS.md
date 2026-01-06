# Git Push Instructions

បញ្ហាជាមួយ path encoding (អក្សរខ្មែរ) អាចបង្កើតបញ្ហានៅក្នុង terminal។ សូមធ្វើតាមជំហានទាំងនេះ:

## វិធី 1: ប្រើ Git Bash (ណែនាំ)

1. បើក **Git Bash** (មិនមែន PowerShell)
2. Navigate ទៅ project folder:
   ```bash
   cd "/d/WEB Development/ស្វែងរកទីតាំងនៅកម្ពុជា"
   ```
3. Run commands:
   ```bash
   git add .
   git commit -m "Initial commit: Location search app for Cambodia"
   git push -u origin main
   ```

## វិធី 2: ប្រើ Batch File

1. Double-click `push-to-github.bat` file
2. ឬ run ក្នុង Command Prompt:
   ```cmd
   push-to-github.bat
   ```

## វិធី 3: Manual Commands

ប្រើ Git Bash ឬ Command Prompt:

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Location search app for Cambodia with React, Node.js, Firebase, and OpenStreetMap"

# Push to GitHub
git push -u origin main
```

## ប្រសិនបើមាន Error

ប្រសិនបើមាន error "'client/' does not have a commit checked out":

```bash
# Remove client from git cache
git rm --cached -r client

# Add client again
git add client/

# Commit and push
git commit -m "Initial commit"
git push -u origin main
```

## Authentication

ប្រសិនបើត្រូវការ authentication:
- ប្រើ Personal Access Token (GitHub Settings > Developer settings > Personal access tokens)
- ឬ configure Git Credential Manager

