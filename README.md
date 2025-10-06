# GITEX Dashboard

A modern dashboard application built with Next.js 15, TypeScript, and Tailwind CSS.

## Project Structure

```
.
├── app/                    # Next.js app directory (App Router)
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   │   ├── analytics/     # Analytics dashboard
│   │   ├── reports/       # Reports section
│   │   ├── settings/      # User settings
│   │   ├── layout.tsx     # Dashboard layout
│   │   └── page.tsx       # Dashboard home page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── profile/           # User profile page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (redirects to dashboard)
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard-specific components
│   ├── layout/            # Layout components
│   └── ui/                # Reusable UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
│   ├── constants/         # Application constants
│   └── types/             # TypeScript types
├── public/                # Static assets
│   └── assets/            # Project assets
├── services/              # Business logic and API services
│   ├── api/               # API service layer
│   └── auth/              # Authentication services
├── utils/                 # Utility functions
├── middleware.ts          # Next.js middleware
├── next.config.ts         # Next.js configuration
├── package.json           # Project dependencies
├── postcss.config.mjs     # PostCSS configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Key Features

- **Authentication**: Login and signup pages with protected routes
- **Dashboard**: Main dashboard with overview cards
- **Analytics**: Detailed analytics and insights
- **Reports**: Report generation and management
- **Settings**: User preferences and account settings
- **Responsive Design**: Mobile-friendly layout
- **Type Safety**: Full TypeScript support
- **Modern Styling**: Tailwind CSS with component-based approach

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

This project follows a component-based architecture with clear separation of concerns:

- **Pages** (`app/`) - Next.js pages using the App Router
- **Components** (`components/`) - Reusable UI components
- **Services** (`services/`) - Business logic and API interactions
- **Hooks** (`hooks/`) - Custom React hooks
- **Utilities** (`utils/`) - Helper functions
- **Types** (`lib/types/`) - TypeScript type definitions
- **Constants** (`lib/constants/`) - Application constants

## Authentication

The application includes a complete authentication system with:

- Login and signup pages
- Protected routes middleware
- Authentication context and hooks
- API service for authentication

## Styling

The project uses Tailwind CSS for styling with a component-based approach:

- Global styles in `app/globals.css`
- Component-specific styles using Tailwind classes
- Custom component classes defined in the `@layer` directive

## API Routes

API routes are defined in the `app/api/` directory:

- `/api/auth` - Authentication endpoints
- Additional endpoints can be added as needed

## Deployment

The application can be deployed to Vercel with zero configuration or to any Node.js hosting platform.