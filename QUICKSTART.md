# AWIS CRM - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# 1. Navigate to project directory
cd AWIS_FE

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Start development server
npm run dev
```

The application will open at `http://localhost:5173`

## 🔐 Login

Use any email and password (6+ characters) to login. The app uses mock authentication.

**Example:**
- Email: `admin@awis.com`
- Password: `password123`

## 📱 Main Features

### 1. Dashboard
- View analytics and statistics
- See recent activity
- Monitor application status

### 2. Student Applicants
- Navigate to **Applicants → Students**
- Click **Add Applicant** to create new
- Click on any applicant to view profile

### 3. Tourist Applicants
- Navigate to **Applicants → Tourists**
- Similar workflow as student applicants

### 4. Applications
- Navigate to **Applications**
- Click **New Application** to create
- Track application status and progress

### 5. Tasks
- Navigate to **Tasks**
- Create and assign tasks
- Mark tasks as complete

### 6. Universities
- Navigate to **Universities**
- Browse available universities
- View programs and requirements

### 7. AI Assistant
- Navigate to **AI Assistant**
- Chat with Stuvis AI
- Get university recommendations

### 8. Documents
- Navigate to **Documents**
- Upload files via drag & drop
- Manage applicant documents

### 9. Notifications
- Click bell icon in header
- View all notifications
- Mark as read

### 10. Settings
- Click profile icon → Settings
- Update profile information
- Change password
- Customize appearance

### 11. Billing
- Navigate to **Billing**
- View current plan
- Check usage metrics
- Upgrade plan

### 12. Team
- Navigate to **Team**
- Invite team members
- Manage roles and permissions

## 🎨 Theme

Toggle between light and dark mode using the moon/sun icon in the header.

## 📊 Mock Data

The application comes with pre-populated mock data:
- 1 student applicant
- 1 tourist applicant
- 1 application
- 1 task
- 1 university
- Sample notifications

## 🔧 Development

### File Structure

```
src/
├── pages/          # All page components
├── components/     # Reusable components
├── store/          # State management
├── services/       # API integration
└── types/          # TypeScript types
```

### Adding a New Page

1. Create component in `src/pages/[module]/`
2. Add route in `src/routes/index.tsx`
3. Add menu item in `src/components/common/Sidebar.tsx`

### Connecting to Backend

1. Update `VITE_API_URL` in `.env`
2. Replace mock data with API calls
3. Update `src/services/api.ts` methods

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check TypeScript errors
npx tsc --noEmit

# Run linter
npm run lint
```

## 📚 Learn More

- [README.md](./README.md) - Full documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical architecture
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [TailwindCSS Documentation](https://tailwindcss.com)

## 🆘 Need Help?

- Check console for errors (F12 in browser)
- Review error messages carefully
- Ensure all dependencies are installed
- Verify Node.js version (18+)

## 🎯 Next Steps

1. ✅ Explore the dashboard
2. ✅ Create a test applicant
3. ✅ Create an application
4. ✅ Try the AI assistant
5. ✅ Customize settings
6. ✅ Review the code structure
7. ✅ Connect to your backend API

## 🚢 Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy dist/ folder to your hosting
```

## 📝 Important Notes

- This is a **frontend-only** application
- All data is currently **mocked**
- Backend integration is **ready** but not connected
- Authentication is **simulated** for demo purposes

## ✨ Features Checklist

- ✅ Authentication (Login, Signup, 2FA)
- ✅ Dashboard with analytics
- ✅ Student applicant management
- ✅ Tourist applicant management
- ✅ University applications
- ✅ Task management
- ✅ Document management
- ✅ AI Assistant interface
- ✅ Notifications system
- ✅ Team management
- ✅ Billing & subscription
- ✅ Settings & preferences
- ✅ Dark/Light theme
- ✅ Responsive design
- ✅ Form validation
- ✅ Toast notifications
- ✅ Loading states
- ✅ Empty states

---

**Happy Coding! 🎉**

For detailed information, see [README.md](./README.md)
