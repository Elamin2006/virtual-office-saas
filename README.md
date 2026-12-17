
# Cirvo — Virtual Office SaaS

Cirvo is a virtual office platform designed to help organizations manage members, virtual workspaces, schedules, sessions, attendance, and organizational operations.

The application uses Next.js App Router with React and TypeScript.

## Technology Stack

### Frontend
- Next.js App Router
- React
- TypeScript
- Tailwind CSS 4
- shadcn/ui and Base UI
- Lucide React

### State Management
- Redux Toolkit
- React Redux

### Forms and Validation
- React Hook Form
- Zod
- @hookform/resolvers

### Internationalization
- i18next
- react-i18next
- i18next-browser-languagedetector

### Backend Architecture
The planned production backend is Laravel.

The current frontend migration does not implement API endpoints, database operations, or production authentication.

## Requirements

- Node.js >= 20.9.0
- npm
- Git

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Elamin2006/virtual-office-saas.git
```

Navigate into the project:

```bash
cd virtual-office-saas
```

Switch to the Next.js migration branch:

```bash
git checkout migration/nextjs-app-router
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

## Available Commands

Development:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

Lint:

```bash
npm run lint
```

TypeScript validation:

```bash
npx tsc --noEmit
```

## Application Routes

### Public Marketing Routes

| Route | Description |
|---|---|
| `/` | Marketing homepage |
| `/about` | About Cirvo |
| `/pricing` | Pricing information |
| `/contact` | Contact information |

### Authentication Routes

| Route | Description |
|---|---|
| `/login` | Sign in |
| `/register` | Registration |
| `/forgot-password` | Password recovery |
| `/verify-otp` | OTP verification |
| `/password-reset` | Password reset |

### Dashboard Routes

| Route | Description |
|---|---|
| `/dashboard` | Dashboard overview |
| `/dashboard/virtual-office` | Virtual office preview (static prototype demo) |
| `/dashboard/platform` | Platform management |
| `/dashboard/members` | Members |
| `/dashboard/schedules` | Schedules |
| `/dashboard/workspaces` | Workspaces |
| `/dashboard/guest-space` | Guest space |
| `/dashboard/attendance` | Attendance |
| `/dashboard/reports` | Reports |
| `/dashboard/sessions` | Sessions |
| `/dashboard/settings` | Settings |

### Demonstration

| Route | Description |
|---|---|
| `/authorization-demo` | Role and permission demonstration |

## Project Structure

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── forgot-password/
│   │   ├── login/
│   │   ├── password-reset/
│   │   ├── register/
│   │   ├── verify-otp/
│   │   ├── layout.tsx
│   │   └── loading.tsx
│   │
│   ├── (dashboard)/
│   │   └── dashboard/
│   │       ├── [[...section]]/
│   │       │   └── page.tsx
│   │       ├── layout.tsx
│   │       └── loading.tsx
│   │
│   ├── (home)/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── authorization-demo/
│   │   └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── not-found.tsx
│
├── components/
│   ├── authorization/
│   ├── shared/
│   └── ui/
│
├── features/
│   ├── auth/
│   ├── authorization/
│   ├── dashboard/
│   └── shared/
│
├── hooks/
├── i18n/
├── layouts/
├── lib/
│   ├── authorization/
│   ├── paths.ts
│   └── utils.ts
├── providers/
├── stores/
├── types/
└── utils/

public/
```

## Architecture Guidelines

### App Router

Next.js App Router manages application routing.

Use:
- Server Components by default.
- Client Components for interactive UI.
- Next.js Link for internal navigation.
- Next.js useRouter for programmatic navigation.
- Route groups for organizing layouts.

### State Management

Redux Toolkit manages shared client-side application state.

The store is initialized through the application providers and restored from browser storage after hydration.

### Authorization

The current frontend includes demonstration roles and permission-controlled UI.

Frontend permission checks are not a replacement for backend authorization.

The Laravel backend must enforce authentication and permissions for production.

### Styling

Tailwind CSS 4 is used with the existing global design system and CSS variables.

Reuse existing design tokens and shared components.

## Development Rules

1. Preserve the existing project architecture.
2. Reuse existing components and dependencies.
3. Keep Server Components as the default.
4. Add `"use client"` only when required.
5. Avoid unnecessary dependencies.
6. Use strict TypeScript where practical.
7. Keep frontend mock data separate from backend integration.
8. Do not implement unauthorized backend assumptions.

## Migration

The Next.js migration is maintained on:

`migration/nextjs-app-router`

Migration stages:

1. Initialize Next.js App Router.
2. Migrate global styles and design system.
3. Migrate shared UI components.
4. Migrate authentication features.
5. Migrate dashboard layouts.
6. Migrate state management.
7. Add public marketing routes.
8. Remove Vite configuration.

## Production Readiness

Before production deployment:

- Complete public marketing routes.
- Complete Vite and React Router removal.
- Integrate the Laravel backend.
- Implement secure authentication.
- Enforce backend authorization.
- Configure production environment variables.
- Test all application routes.
- Validate responsive layouts.
- Run TypeScript, ESLint, and production builds.
