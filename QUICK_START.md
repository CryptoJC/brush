# Quick Start Commands

## Upload to GitHub (Copy-Paste These Commands)

### 1. Initialize Git
cd fibonacci-spiral-art
git init
git add .
git commit -m "Initial commit: Fibonacci Spiral Art Generator"

### 2. Create repository on GitHub.com
# Go to https://github.com/new
# Name: fibonacci-spiral-art
# Don't initialize with README
# Click "Create repository"

### 3. Push to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/fibonacci-spiral-art.git
git branch -M main
git push -u origin main

## Local Development

### Install dependencies
npm install

### Run development server
npm run dev

### Build for production
npm run build

## Deploy to GitHub Pages

### Install gh-pages
npm install --save-dev gh-pages

### Deploy
npm run deploy

That's it! Your code will be on GitHub and optionally live on GitHub Pages.
