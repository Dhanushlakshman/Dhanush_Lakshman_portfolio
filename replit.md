# Portfolio Website Architecture

## Overview

This is a modern full-stack portfolio website built for Dhanush Lakshman, an AI Developer and Full Stack Builder from Sengunthar Engineering College. The application showcases his projects, skills, education, and provides a contact form for potential collaborations. The site features a sleek, dark-themed design with responsive layouts and smooth animations.

## Recent Changes

- Updated education details: B.Tech in Artificial Intelligence and Data Science from Sengunthar Engineering College, CGPA 7.87, passed out 2025
- Added internship experiences: 3-month AI Engineer internship at DigiDARA Technologies and 1-month Data Analytics internship at IDM Tech Park
- Replaced Real Estate Automation Bot project with College Event Cost Analysis project featuring Power BI, MySQL, Python, Flask, and ML predictions
- Added Community Sentiment Analysis project using Power BI dashboard for analyzing community comments
- Enhanced workshop leadership section with detailed Computer Networks workshop description
- Removed placeholder images as requested, replaced with gradient avatar with initials
- Updated project descriptions to be more detailed and technical

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with a clean separation between frontend and backend components:

- **Frontend**: React-based SPA with TypeScript
- **Backend**: Express.js REST API server
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Build Tool**: Vite for frontend bundling

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom portfolio color scheme
- **State Management**: TanStack Query for API calls and caching
- **Theming**: Dark/light theme support with custom theme provider

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints under `/api` prefix
- **Storage**: In-memory storage with interface for future database integration
- **Development**: Hot module replacement via Vite integration

### Database Schema
- **Users Table**: Basic user authentication structure (id, username, password)
- **Contact Submissions Table**: Stores form submissions (id, name, email, subject, message, createdAt)
- **ORM**: Drizzle ORM with Zod validation schemas

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **Server Processing**: Express routes handle requests and interact with storage layer
3. **Data Storage**: Currently uses in-memory storage, ready for PostgreSQL integration
4. **Response**: JSON responses sent back to client with proper error handling
5. **UI Updates**: React components re-render based on query state changes

### Contact Form Flow
1. User fills out contact form in ContactSection component
2. Form data validated using Zod schema
3. POST request sent to `/api/contact` endpoint
4. Server stores submission and returns success response
5. Client shows toast notification and resets form

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives for accessibility
- **Icons**: Lucide React for consistent iconography
- **Animations**: CSS transitions and transforms
- **Fonts**: System fonts with fallbacks
- **Images**: Unsplash placeholder images

### Backend Dependencies
- **Database**: Neon Database (PostgreSQL) via @neondatabase/serverless
- **Validation**: Zod for runtime type checking
- **Session Management**: connect-pg-simple for PostgreSQL sessions
- **Development**: tsx for TypeScript execution

### Development Tools
- **Build**: Vite with React plugin
- **Database**: Drizzle Kit for migrations
- **Error Handling**: Replit runtime error overlay
- **Linting**: Built-in TypeScript checking

## Deployment Strategy

### Development Environment
- **Local Dev**: `npm run dev` starts both Vite dev server and Express API
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Database**: Drizzle Kit push for schema changes

### Production Build
- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Start**: `npm start` runs production server serving static files and API

### Environment Variables
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment setting (development/production)

### File Structure
```
├── client/          # Frontend React application
├── server/          # Backend Express server
├── shared/          # Shared types and schemas
├── migrations/      # Database migration files
└── dist/           # Production build output
```

The architecture is designed for scalability and maintainability, with clear separation of concerns and type safety throughout the stack. The in-memory storage can be easily replaced with proper database integration when needed.