# Quick Fix for Vite/Rolldown Issue

## Problem
You're encountering a native binding error with Vite 8.x and Rolldown on Windows.

## Solution: Downgrade to Vite 5.x

Run these commands in the `golf-subscription-app` directory:

```bash
# Remove the problematic version
npm uninstall vite

# Install stable Vite 5.x
npm install vite@5.4.11 --save-dev

# Clean install
rm -rf node_modules package-lock.json
npm install

# Start the dev server
npm run dev
```

## Alternative: Use Different Node Version

If the above doesn't work, try using Node.js v20 LTS:

```bash
# If you have nvm installed
nvm install 20
nvm use 20

# Then reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Verify Installation

After running the fix, you should see:

```
VITE v5.4.11  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

Then open http://localhost:3000 in your browser!

## What You'll See

1. **Landing Page** - Beautiful hero section with pricing
2. **Login/Signup** - Working authentication (use any email/password)
3. **Dashboard** - Add scores, select charity, view stats
4. **Admin Panel** - Use admin@example.com to access
5. **Draw Results** - View monthly winners

## Demo Credentials

**Regular User:**
- Email: user@example.com
- Password: password123

**Admin:**
- Email: admin@example.com  
- Password: admin123

Enjoy! 🎉
