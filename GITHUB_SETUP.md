# How to Upload to GitHub

Follow these steps to upload your Fibonacci Spiral Art project to GitHub:

## Step 1: Initialize Git Repository

Open your terminal in the project directory and run:

```bash
cd fibonacci-spiral-art
git init
git add .
git commit -m "Initial commit: Fibonacci Spiral Art Generator"
```

## Step 2: Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository: `fibonacci-spiral-art`
5. Add a description: "Abstract art generator using Fibonacci spiral and random colored brush strokes"
6. Choose "Public" or "Private"
7. **DO NOT** initialize with README, .gitignore, or license (we already have these)
8. Click "Create repository"

## Step 3: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/fibonacci-spiral-art.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your project files
3. The README.md will be displayed on the main page

## Step 5: Deploy to GitHub Pages (Optional)

To make your app live on the web:

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add these scripts to your `package.json`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update `vite.config.js` base path:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/fibonacci-spiral-art/',
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages:
   - Go to your repository Settings
   - Navigate to "Pages" in the left sidebar
   - Under "Source", select "gh-pages" branch
   - Click "Save"

Your app will be live at: `https://YOUR_USERNAME.github.io/fibonacci-spiral-art/`

## Future Updates

To push changes to GitHub:

```bash
git add .
git commit -m "Description of changes"
git push
```

To redeploy to GitHub Pages:
```bash
npm run deploy
```

## Troubleshooting

**If you get authentication errors:**
- You may need to set up a Personal Access Token
- Go to GitHub Settings > Developer settings > Personal access tokens
- Generate a new token with 'repo' permissions
- Use the token as your password when pushing

**If remote already exists:**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/fibonacci-spiral-art.git
```
