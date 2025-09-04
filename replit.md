# Interactive Birthday Website

## Overview

This is a completed interactive birthday website application built with React and Express. The project creates a personalized birthday celebration experience with animated components, photo galleries, love notes, and surprise interactions. The application features a romantic pink theme with floating hearts, interactive elements, and smooth animations throughout the user journey.

**Status**: ✅ **COMPLETED** - Ready for girlfriend to enjoy!

## Recent Changes

- **September 4, 2025**: Interactive birthday website fully completed with all romantic features
  - Hero section with animated title reveal and clickable hearts
  - Interactive birthday cake with clickable candles that "blow out"
  - Photo gallery with romantic memories and surprise messages
  - Love notes section with hidden messages revealed on click
  - Interactive age counter and emoji message bubbles
  - Final surprise section with romantic message and action buttons
  - Floating hearts animation and confetti effects
  - Modal popup system for surprise messages
  - Fixed all TypeScript compilation errors

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth animations and transitions
- **State Management**: React Query (@tanstack/react-query) for server state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development Server**: Custom Vite integration for hot module replacement
- **Data Layer**: In-memory storage implementation with interface-based design for easy database migration
- **API Structure**: RESTful API endpoints with `/api` prefix

### Component Design Patterns
- **Atomic Design**: UI components organized into reusable primitives
- **Custom Hooks**: Business logic extracted into reusable hooks (e.g., `useBirthdayEffects`, `useMobile`)
- **Theme System**: CSS custom properties for consistent color scheme and styling
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### Data Storage Design
- **Current**: In-memory storage with Map-based user management
- **Interface**: IStorage interface defines CRUD operations for easy database integration
- **Schema**: Drizzle ORM schema definitions in shared directory for type safety
- **Migration Ready**: Drizzle configuration prepared for PostgreSQL database migration

### Interactive Features Architecture
- **Animation System**: Centralized animation hooks for confetti, heart bursts, and floating elements
- **Modal System**: Reusable surprise modal component for interactive feedback
- **Progressive Disclosure**: Timed reveals and user-triggered content unveiling
- **Visual Effects**: CSS animations and JavaScript-generated particle effects

### Project Structure
- **Monorepo**: Shared types and schemas between client and server
- **Client**: React application with component-based architecture
- **Server**: Express.js with route registration and middleware
- **Shared**: Common TypeScript types and database schemas
- **Build**: Separate build processes for client (Vite) and server (esbuild)

## External Dependencies

### UI and Styling
- **shadcn/ui**: Complete UI component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for interactive elements
- **Lucide React**: Icon library for consistent iconography

### State Management and Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema definitions

### Database and ORM
- **Drizzle ORM**: Type-safe SQL query builder and migration tool
- **Neon Database**: PostgreSQL-compatible serverless database (configured but not required)
- **Drizzle Kit**: CLI tool for database migrations and introspection

### Development and Build Tools
- **Vite**: Development server and build tool for frontend
- **esbuild**: Fast JavaScript bundler for server-side code
- **TypeScript**: Static type checking across the entire application
- **PostCSS**: CSS processing with Tailwind CSS integration

### Runtime Dependencies
- **Express.js**: Web application framework for Node.js
- **wouter**: Minimalist routing for React applications
- **date-fns**: Date utility library for time formatting
- **clsx**: Utility for constructing className strings conditionally