# AWIS CRM - Student & Tourist Visa Management System

A complete, production-grade frontend application for managing student and tourist visa applications, built with React, TypeScript, and modern web technologies.

## 🚀 Features

### Core Modules
- **Authentication** - Login, Signup, 2FA, Password Reset
- **Dashboard** - Analytics, charts, and activity feed
- **Student Visa Management** - Complete applicant lifecycle management
- **Tourist Visa Management** - Tourist application tracking
- **University Applications** - Application creation, tracking, and status management
- **Task Management** - Task creation, assignment, and tracking
- **Document Management** - Upload, organize, and manage documents
- **AI Assistant (Stuvis Engine)** - Intelligent recommendations and insights
- **Notifications** - Real-time notification system
- **Team Management** - Consultant and team member management
- **Billing & Subscription** - Plan management and usage tracking
- **Settings** - Profile, security, appearance, and preferences

### Technical Features
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Dark/Light theme support
- ✅ Global state management with Zustand
- ✅ Form validation with React Hook Form + Zod
- ✅ Reusable UI components
- ✅ Skeleton loaders and empty states
- ✅ Toast notifications
- ✅ Modal dialogs
- ✅ Charts and data visualization
- ✅ TypeScript for type safety
- ✅ Clean, modular architecture

## 📦 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Framer Motion** - Animations
- **Axios** - HTTP client

## 🛠️ Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
cp .env.example .env
```

3. **Start development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
```

5. **Preview production build:**
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Button, Input, Card, etc.)
│   ├── charts/         # Chart components
│   ├── forms/          # Form components
│   └── modals/         # Modal components
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard
│   ├── applicants/     # Applicant management
│   ├── applications/   # Application management
│   ├── tasks/          # Task management
│   ├── universities/   # University management
│   ├── ai/             # AI Assistant
│   ├── documents/      # Document management
│   ├── notifications/  # Notifications
│   ├── settings/       # Settings
│   ├── billing/        # Billing & Subscription
│   └── team/           # Team management
├── layouts/            # Layout components
├── store/              # Zustand stores
├── services/           # API services
├── types/              # TypeScript types
├── data/               # Mock data
├── hooks/              # Custom hooks
├── utils/              # Utility functions
└── routes/             # Route configuration
```

## 🔐 Authentication

The app includes a complete authentication flow:
- Login with email/password
- Signup with organization details
- 2FA verification
- Forgot password
- Reset password
- Session persistence

**Demo Credentials:**
- Email: any valid email
- Password: any password (6+ characters)

## 🎨 UI Components

### Common Components
- Button (primary, secondary, danger, ghost variants)
- Input (with label and error support)
- Select (dropdown with validation)
- Card (container with optional title and action)
- Badge (status indicators)
- Modal (dialog with animations)
- Skeleton (loading states)
- EmptyState (no data states)

### Charts
- Pie Chart (Visa type distribution)
- Bar Chart (Application status, Country distribution)
- Line Chart (Trends)

## 📊 State Management

Global state is managed using Zustand with the following stores:
- `authStore` - User authentication and session
- `applicantStore` - Student and tourist applicants
- `applicationStore` - University applications
- `taskStore` - Tasks and workflows
- `notificationStore` - Notifications
- `aiStore` - AI conversations
- `themeStore` - Theme preferences

## 🔌 API Integration

API service layer is ready with placeholder methods in `src/services/api.ts`:
- Authentication endpoints
- Applicant CRUD operations
- Application management
- Task management
- Document upload
- Analytics
- AI interactions
- Team management
- Settings

**Note:** All API calls currently use mock data. Replace with actual backend endpoints when ready.

## 🎯 Key Features by Module

### Dashboard
- Overview statistics
- Visa type distribution chart
- Application status breakdown
- Country preferences
- Recent activity feed
- Consultant performance metrics

### Applicant Management
- Create/Edit student applicants
- Create/Edit tourist applicants
- View applicant profiles
- Education history
- Test scores (IELTS, TOEFL, GRE, etc.)
- Work experience
- Document attachments
- Notes and timeline

### Application Management
- Create university applications
- Track application status
- Progress visualization
- Document checklist
- Deadline tracking
- Status updates

### Task Management
- Create and assign tasks
- Priority levels (low, medium, high, urgent)
- Status tracking (pending, in progress, completed, overdue)
- Due date management
- Task filtering and grouping

### AI Assistant
- Real-time chat interface
- University recommendations
- Admission probability calculator
- Document analysis
- Conversation history

### Document Management
- Drag & drop upload
- File preview
- Folder organization
- Document categorization
- AI processing integration

## 🌐 Routing

All routes are protected based on authentication status:

**Public Routes:**
- `/login` - Login page
- `/signup` - Signup page
- `/forgot-password` - Password recovery
- `/reset-password` - Password reset
- `/verify-2fa` - 2FA verification

**Protected Routes:**
- `/dashboard` - Main dashboard
- `/applicants/students` - Student applicants list
- `/applicants/students/new` - Create student applicant
- `/applicants/students/:id` - Student profile
- `/applicants/tourists` - Tourist applicants list
- `/applicants/tourists/new` - Create tourist applicant
- `/applicants/tourists/:id` - Tourist profile
- `/applications` - Applications list
- `/applications/new` - Create application
- `/applications/:id` - Application details
- `/tasks` - Tasks list
- `/universities` - Universities list
- `/universities/:id` - University details
- `/ai-assistant` - AI Assistant
- `/documents` - Document management
- `/notifications` - Notifications
- `/settings` - Settings
- `/billing` - Billing & Subscription
- `/team` - Team management

## 🎨 Theming

The app supports light and dark themes with automatic persistence. Theme can be toggled from the header.

Custom theme colors can be configured in `tailwind.config.js`.

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚧 Development

### Adding New Pages
1. Create page component in `src/pages/[module]/`
2. Add route in `src/routes/index.tsx`
3. Add navigation item in `src/components/common/Sidebar.tsx`

### Adding New API Endpoints
1. Add method in `src/services/api.ts`
2. Use in components with try/catch error handling
3. Show toast notifications for success/error

### Adding New Store
1. Create store in `src/store/`
2. Define state and actions
3. Use in components with hooks

## 🔒 Security

- All routes are protected with authentication
- Tokens stored in localStorage with persistence
- Form validation on client-side
- XSS protection through React
- CSRF protection ready for backend integration

## 📝 Environment Variables

Create a `.env` file with:
```
VITE_API_URL=http://localhost:3000/api
```

## 🤝 Contributing

This is a frontend-only application. Backend integration pending.

## 📄 License

Proprietary - AWIS CRM

## 🆘 Support

For support, contact the development team.

---

**Built with ❤️ for AWIS CRM**
