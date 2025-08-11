# Overview

This is a full-stack educational e-commerce web application built for "Deneme Kapsülü" - a Turkish educational platform that sells practice exam books and materials. The application serves as an online bookstore specializing in test preparation materials for various educational levels (elementary, middle school, high school) and standardized exams (YKS, LGS, DGS, KPSS).

The system follows a modern web architecture with a React frontend, Node.js/Express backend, and PostgreSQL database, designed to handle product catalogs, shopping cart functionality, and administrative features for managing educational content.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas
- **UI Components**: Radix UI primitives with custom styling via class-variance-authority

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL storage
- **API Design**: RESTful API endpoints with structured error handling
- **Development**: Hot reload with tsx and Vite middleware integration

## Database Schema
- **Categories**: Hierarchical structure supporting nested product categories
- **Products**: Complete product catalog with pricing, inventory, and metadata
- **Cart Items**: Session-based shopping cart with quantity tracking
- **Users**: Basic user authentication with admin role support
- **Database**: PostgreSQL with UUID primary keys and timestamp tracking

## Authentication & Authorization
- **Session-based Authentication**: Using express-session middleware
- **Role-based Access**: Admin users have access to product management features
- **Session Storage**: PostgreSQL-backed session storage for persistence

## Key Features
- **Product Catalog**: Browseable categories with featured products and search
- **Shopping Cart**: Session-based cart with add/update/remove functionality
- **Admin Panel**: Product and category management interface
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Turkish Localization**: Content and UI optimized for Turkish educational market

# External Dependencies

## Database
- **Neon PostgreSQL**: Serverless PostgreSQL database via @neondatabase/serverless
- **Connection**: Environment-based DATABASE_URL configuration
- **ORM**: Drizzle ORM with PostgreSQL dialect and migrations

## UI & Styling
- **Radix UI**: Comprehensive accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide Icons**: Consistent icon system throughout the application
- **Font Awesome**: Additional icons for educational content representation

## Development Tools
- **Vite**: Fast build tool with React plugin and development server
- **TypeScript**: Strong typing across frontend, backend, and shared schemas
- **ESBuild**: Production bundling for server-side code
- **Replit Integration**: Custom plugins for development environment

## Third-party Services
- **Google Fonts**: Inter font family for modern typography
- **WebSockets**: Real-time capabilities via ws library for database connections
- **Session Storage**: PostgreSQL session persistence via connect-pg-simple