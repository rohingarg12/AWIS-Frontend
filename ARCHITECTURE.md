# AWIS CRM - Architecture Documentation

## Overview

AWIS CRM is a comprehensive frontend application for managing student and tourist visa applications. Built with React, TypeScript, and modern web technologies, it provides a complete CRM solution for visa consultancy businesses.

## Technology Stack

### Core
- **React 18.2** - Component-based UI library
- **TypeScript 5.3** - Static type checking
- **Vite 5.1** - Fast build tool and dev server

### State Management
- **Zustand 4.5** - Lightweight state management
- Custom localStorage integration for persistence

### Routing
- **React Router 6.22** - Client-side routing
- Protected routes with authentication guards
- Public/Private route separation

### Forms & Validation
- **React Hook Form 7.50** - Performant form handling
- **Zod 3.22** - Schema validation
- **@hookform/resolvers** - Integration layer

### Styling
- **TailwindCSS 3.4** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

### Data Visualization
- **Recharts 2.12** - Chart library
- Pie charts, bar charts, line charts

### UI/UX
- **Lucide React** - Icon library
- **Framer Motion 11.0** - Animation library
- **React Hot Toast** - Toast notifications
- **clsx** - Conditional classNames

### HTTP Client
- **Axios 1.6** - Promise-based HTTP client
- Interceptors for auth tokens
- Centralized API service

## Project Structure

```
AWIS_FE/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/       # Common UI components
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Skeleton.tsx
│   │   ├── charts/       # Chart components
│   │   │   ├── ApplicationStatusChart.tsx
│   │   │   ├── CountryDistributionChart.tsx
│   │   │   └── VisaTypeChart.tsx
│   │   ├── forms/        # Form components
│   │   │   └── TaskForm.tsx
│   │   └── modals/       # Modal dialogs
│   │
│   ├── pages/            # Page components
│   │   ├── auth/         # Authentication pages
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── ForgotPassword.tsx
│   │   │   ├── ResetPassword.tsx
│   │   │   └── Verify2FA.tsx
│   │   ├── dashboard/    # Dashboard
│   │   │   └── Dashboard.tsx
│   │   ├── applicants/   # Applicant management
│   │   │   ├── StudentApplicantsList.tsx
│   │   │   ├── StudentApplicantCreate.tsx
│   │   │   ├── StudentApplicantProfile.tsx
│   │   │   ├── TouristApplicantsList.tsx
│   │   │   ├── TouristApplicantCreate.tsx
│   │   │   └── TouristApplicantProfile.tsx
│   │   ├── applications/ # Application management
│   │   │   ├── ApplicationsList.tsx
│   │   │   ├── ApplicationCreate.tsx
│   │   │   └── ApplicationDetail.tsx
│   │   ├── tasks/        # Task management
│   │   │   └── TasksList.tsx
│   │   ├── universities/ # University management
│   │   │   ├── UniversitiesList.tsx
│   │   │   └── UniversityDetail.tsx
│   │   ├── ai/           # AI Assistant
│   │   │   └── AIAssistant.tsx
│   │   ├── documents/    # Document management
│   │   │   └── Documents.tsx
│   │   ├── notifications/# Notifications
│   │   │   └── Notifications.tsx
│   │   ├── settings/     # Settings
│   │   │   └── Settings.tsx
│   │   ├── billing/      # Billing & Subscription
│   │   │   └── Billing.tsx
│   │   └── team/         # Team management
│   │       └── Team.tsx
│   │
│   ├── layouts/          # Layout components
│   │   ├── AuthLayout.tsx
│   │   └── MainLayout.tsx
│   │
│   ├── store/            # Zustand stores
│   │   ├── authStore.ts
│   │   ├── applicantStore.ts
│   │   ├── applicationStore.ts
│   │   ├── taskStore.ts
│   │   ├── notificationStore.ts
│   │   ├── aiStore.ts
│   │   └── themeStore.ts
│   │
│   ├── services/         # API services
│   │   └── api.ts
│   │
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   │
│   ├── data/             # Mock data
│   │   └── mockData.ts
│   │
│   ├── hooks/            # Custom hooks
│   │   ├── useLocalStorage.ts
│   │   └── useDebounce.ts
│   │
│   ├── utils/            # Utility functions
│   │   ├── formatters.ts
│   │   └── validators.ts
│   │
│   ├── routes/           # Route configuration
│   │   └── index.tsx
│   │
│   ├── App.tsx           # Root component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
│
├── index.html            # HTML template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── vite.config.ts        # Vite config
├── tailwind.config.js    # Tailwind config
├── postcss.config.js     # PostCSS config
├── .eslintrc.cjs         # ESLint config
├── .gitignore            # Git ignore
├── .env.example          # Environment template
├── README.md             # Project documentation
└── ARCHITECTURE.md       # This file
```

## State Management Architecture

### Store Pattern

Each store follows a consistent pattern:

```typescript
interface StoreState {
  data: DataType[]
  setData: (data: DataType[]) => void
  addItem: (item: DataType) => void
  updateItem: (id: string, data: Partial<DataType>) => void
  deleteItem?: (id: string) => void
}
```

### Stores

1. **authStore** - User authentication and session
   - Persisted to localStorage
   - Contains user, token, isAuthenticated
   - Methods: login, logout, updateUser

2. **applicantStore** - Student and tourist applicants
   - Separate arrays for student and tourist applicants
   - CRUD operations for both types

3. **applicationStore** - University applications
   - Application tracking and management
   - Status updates

4. **taskStore** - Tasks and workflows
   - Task creation, assignment, completion
   - Priority and status management

5. **notificationStore** - Notifications
   - Real-time notification management
   - Read/unread tracking

6. **aiStore** - AI conversations
   - Chat history
   - Active conversation tracking

7. **themeStore** - Theme preferences
   - Persisted to localStorage
   - Light/dark mode toggle

## Routing Architecture

### Route Protection

Routes are protected using wrapper components:

- **PublicRoute** - Redirects to dashboard if authenticated
- **ProtectedRoute** - Redirects to login if not authenticated

### Route Structure

```
/ → /dashboard (redirect)
/login → Login page
/signup → Signup page
/dashboard → Main dashboard
/applicants/students → Student list
/applicants/students/new → Create student
/applicants/students/:id → Student profile
... (similar for other modules)
```

## Component Architecture

### Component Hierarchy

```
App
├── BrowserRouter
│   ├── AppRoutes
│   │   ├── AuthLayout (public routes)
│   │   │   └── Auth Pages
│   │   └── MainLayout (protected routes)
│   │       ├── Sidebar
│   │       ├── Header
│   │       └── Page Content
│   └── Toaster
```

### Component Types

1. **Page Components** - Full page views
2. **Layout Components** - Page structure
3. **Common Components** - Reusable UI elements
4. **Form Components** - Form-specific components
5. **Chart Components** - Data visualization

### Component Patterns

- Functional components with hooks
- TypeScript interfaces for props
- Controlled components for forms
- Composition over inheritance

## API Integration

### Service Layer

All API calls go through `src/services/api.ts`:

```typescript
// Centralized axios instance
const api = axios.create({
  baseURL: process.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Request interceptor for auth token
api.interceptors.request.use((config) => {
  // Add token from localStorage
  return config
})

// Exported methods
export const login = (email, password) => api.post('/auth/login', ...)
export const getApplicants = () => api.get('/applicants')
// ... more methods
```

### API Methods

- Authentication: login, signup, forgotPassword, resetPassword, verify2FA
- Applicants: CRUD for students and tourists
- Applications: CRUD for university applications
- Tasks: CRUD for tasks
- Universities: CRUD for universities
- Documents: upload, get, delete
- Analytics: dashboard data, consultant performance
- Notifications: get, mark read
- AI: chat, conversations, suggestions
- Subscription: get, update
- Team: CRUD for team members
- Settings: get, update

## Form Handling

### Pattern

```typescript
const schema = z.object({
  field: z.string().min(2, 'Error message')
})

type FormData = z.infer<typeof schema>

const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(schema)
})

const onSubmit = async (data: FormData) => {
  // Handle submission
}
```

### Validation

- Client-side validation with Zod schemas
- Real-time error display
- Custom validators in `utils/validators.ts`

## Styling Architecture

### TailwindCSS

- Utility-first approach
- Custom theme in `tailwind.config.js`
- Dark mode support with `dark:` prefix

### Custom Classes

Defined in `index.css`:
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.input-field` - Input field
- `.card` - Card container

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Grid and flexbox layouts

## Data Flow

### Typical Flow

1. User interacts with UI
2. Component calls API service
3. Service makes HTTP request
4. Response updates Zustand store
5. Store update triggers re-render
6. UI reflects new state

### Example

```
User clicks "Create Applicant"
  → Form submission
    → api.createStudentApplicant(data)
      → POST /applicants/students
        → Response received
          → applicantStore.addStudentApplicant(newApplicant)
            → Component re-renders with new data
              → Toast notification shown
```

## Error Handling

### Patterns

1. **API Errors** - Caught in try/catch, shown via toast
2. **Form Errors** - Displayed inline via React Hook Form
3. **Network Errors** - Axios interceptors handle globally
4. **Validation Errors** - Zod schemas provide messages

## Performance Optimizations

1. **Code Splitting** - React.lazy for route-based splitting
2. **Memoization** - React.memo for expensive components
3. **Debouncing** - useDebounce hook for search inputs
4. **Lazy Loading** - Images and heavy components
5. **Skeleton Loaders** - Better perceived performance

## Security Considerations

1. **Authentication** - Token-based with localStorage
2. **Route Protection** - Guards on protected routes
3. **XSS Protection** - React's built-in escaping
4. **CSRF** - Ready for backend CSRF tokens
5. **Input Validation** - Client and server-side

## Testing Strategy (Future)

1. **Unit Tests** - Component testing with Vitest
2. **Integration Tests** - User flow testing
3. **E2E Tests** - Cypress for critical paths
4. **Accessibility** - axe-core for a11y testing

## Deployment

### Build Process

```bash
npm run build
```

Outputs to `dist/` directory.

### Environment Variables

- `VITE_API_URL` - Backend API URL

### Hosting Options

- Vercel (recommended)
- Netlify
- AWS S3 + CloudFront
- Any static hosting

## Future Enhancements

1. **Real-time Updates** - WebSocket integration
2. **Offline Support** - Service workers, PWA
3. **Advanced Analytics** - More charts and insights
4. **Export Features** - PDF, Excel exports
5. **Multi-language** - i18n support
6. **Advanced Search** - Elasticsearch integration
7. **File Preview** - In-app document viewer
8. **Video Calls** - Integrated consultation calls
9. **Calendar** - Appointment scheduling
10. **Mobile App** - React Native version

## Maintenance

### Code Quality

- ESLint for linting
- TypeScript for type safety
- Consistent naming conventions
- Component documentation

### Updates

- Regular dependency updates
- Security patches
- Performance monitoring
- User feedback integration

## Support

For technical questions or issues, refer to:
- README.md for setup instructions
- This file for architecture details
- Code comments for implementation details
