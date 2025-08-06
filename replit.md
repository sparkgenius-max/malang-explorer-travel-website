# Overview

This is a travel booking web application called "Malang Explorer" that specializes in travel packages and destinations around Malang, East Java, Indonesia. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a modern design system using shadcn/ui components and Tailwind CSS. The application allows users to browse destinations, view travel packages, make bookings, and submit contact messages.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Icons**: Lucide React icon library

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development**: ESM modules with tsx for development execution
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging with timing information
- **Static Files**: Vite integration for serving frontend in development

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with migrations support
- **Schema**: Shared schema definitions between frontend and backend
- **Connection**: Neon Database serverless PostgreSQL connection
- **Development Storage**: In-memory storage implementation for development/testing
- **Validation**: Zod schemas for runtime type validation with drizzle-zod integration

## Database Schema
- **destinations**: Travel destinations with popularity and newness flags
- **packages**: Travel packages with pricing, features, and categorization
- **bookings**: Customer bookings with traveler details and pricing
- **contact_messages**: Customer inquiries and messages

## API Structure
- **GET /api/destinations**: Retrieve all travel destinations
- **GET /api/packages**: Retrieve all travel packages
- **GET /api/packages/:id**: Retrieve specific package details
- **POST /api/availability**: Check package availability for dates/travelers
- **POST /api/bookings**: Create new booking
- **POST /api/contact**: Submit contact message

## Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **TypeScript**: Strict configuration with path mapping
- **Database Management**: Drizzle Kit for migrations and schema management
- **Development Server**: Hot module replacement with Vite middleware integration

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Connection**: @neondatabase/serverless driver for database connectivity

## UI and Design System
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **shadcn/ui**: Pre-built components built on Radix UI with Tailwind styling
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Class Variance Authority**: Utility for creating component variants
- **Lucide React**: Modern icon library

## Development and Build Tools
- **Vite**: Fast build tool and development server
- **Replit Integration**: Custom plugins for Replit development environment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Form and Validation Libraries
- **React Hook Form**: Performant forms with easy validation
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx & tailwind-merge**: Conditional className utilities
- **nanoid**: URL-safe unique string ID generator

## Development Dependencies
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **connect-pg-simple**: PostgreSQL session store (prepared for session management)