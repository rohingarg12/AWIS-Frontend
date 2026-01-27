# AWIS CRM - Installation Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** version 18.0 or higher
- **npm** version 9.0 or higher (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A code editor (VS Code recommended)

### Check Your Versions

```bash
node --version    # Should be v18.0.0 or higher
npm --version     # Should be 9.0.0 or higher
```

If you need to install or update Node.js, visit: https://nodejs.org/

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /Users/anas/Desktop/AWIS_FE
```

### Step 2: Install Dependencies

This will install all required packages (~200MB):

```bash
npm install
```

**Expected output:**
```
added 300+ packages in 30s
```

**If you encounter errors:**
- Clear npm cache: `npm cache clean --force`
- Delete node_modules: `rm -rf node_modules package-lock.json`
- Try again: `npm install`

### Step 3: Create Environment File

```bash
cp .env.example .env
```

**Edit .env if needed:**
```bash
nano .env
# or
code .env
```

Default content:
```
VITE_API_URL=http://localhost:3000/api
```

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.1.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 5: Open in Browser

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the AWIS CRM login page! 🎉

## 🔐 First Login

Use any credentials to login (mock authentication):

**Example:**
- Email: `admin@awis.com`
- Password: `password123`

## ✅ Verification Checklist

After installation, verify everything works:

- [ ] Application loads without errors
- [ ] Login page is visible
- [ ] Can login with any credentials
- [ ] Dashboard displays after login
- [ ] Sidebar navigation works
- [ ] Theme toggle works (moon/sun icon)
- [ ] All pages are accessible
- [ ] No console errors (F12 → Console)

## 🛠️ Available Scripts

### Development
```bash
npm run dev          # Start development server
```

### Production Build
```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Code Quality
```bash
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### Issue: Port 5173 Already in Use

**Solution 1:** Kill the process
```bash
lsof -ti:5173 | xargs kill -9
```

**Solution 2:** Use a different port
```bash
npm run dev -- --port 3000
```

### Issue: Module Not Found Errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript Errors

**Solution:**
```bash
npx tsc --noEmit
```

This will show all TypeScript errors. Fix them or contact support.

### Issue: Vite Build Fails

**Solution:**
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Issue: Styles Not Loading

**Solution:**
```bash
# Rebuild Tailwind
npm run dev
# Hard refresh browser (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
```

### Issue: Cannot Find Module '@/*'

**Solution:**
This is a path alias issue. Ensure `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

And `vite.config.ts` has:
```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
  },
}
```

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🔧 IDE Setup (VS Code)

### Recommended Extensions

Install these VS Code extensions for the best experience:

1. **ESLint** - `dbaeumer.vscode-eslint`
2. **Prettier** - `esbenp.prettier-vscode`
3. **Tailwind CSS IntelliSense** - `bradlc.vscode-tailwindcss`
4. **TypeScript Vue Plugin (Volar)** - `Vue.volar`
5. **Path Intellisense** - `christian-kohler.path-intellisense`

### VS Code Settings

Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

## 🌐 Network Access

To access from other devices on your network:

```bash
npm run dev -- --host
```

Then access via:
```
http://YOUR_LOCAL_IP:5173
```

Find your local IP:
- **Mac/Linux:** `ifconfig | grep inet`
- **Windows:** `ipconfig`

## 📦 Production Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized files.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Hosting

**Vercel (Recommended):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy
```

**Manual Deployment:**
1. Build: `npm run build`
2. Upload `dist/` folder to your hosting
3. Configure server to serve `index.html` for all routes

## 🔒 Environment Variables

For production, set these environment variables:

```bash
VITE_API_URL=https://your-api-domain.com/api
```

**Important:** Never commit `.env` files with sensitive data!

## 📊 Performance

Expected performance metrics:

- **First Load:** < 2 seconds
- **Page Navigation:** < 100ms
- **Bundle Size:** ~500KB (gzipped)
- **Lighthouse Score:** 90+

## 🆘 Getting Help

If you encounter issues:

1. **Check Console:** Open browser DevTools (F12) and check Console tab
2. **Check Network:** Check Network tab for failed requests
3. **Check Documentation:** Review README.md and ARCHITECTURE.md
4. **Check Logs:** Look at terminal output for errors

## 📞 Support Contacts

For technical support:
- Email: support@awis.com
- Documentation: See README.md
- Architecture: See ARCHITECTURE.md

## ✨ Next Steps

After successful installation:

1. ✅ Explore the dashboard
2. ✅ Create a test applicant
3. ✅ Create an application
4. ✅ Try the AI assistant
5. ✅ Review the code structure
6. ✅ Read ARCHITECTURE.md
7. ✅ Plan backend integration

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)

## 🔄 Updating Dependencies

To update all dependencies:

```bash
npm update
```

To check for outdated packages:

```bash
npm outdated
```

To update specific package:

```bash
npm install package-name@latest
```

## 🧪 Testing (Future)

Testing setup is ready for:
- Unit tests with Vitest
- Integration tests with React Testing Library
- E2E tests with Cypress

## 📝 Notes

- This is a **frontend-only** application
- Backend API integration is **ready** but not connected
- All data is currently **mocked** for development
- Authentication is **simulated** for demo purposes

---

**Installation Complete! 🎉**

You're now ready to use AWIS CRM. Happy coding!

For more information, see:
- [README.md](./README.md) - Full documentation
- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical details
