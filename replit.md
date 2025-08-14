# CaptionBoost - AI-Powered Social Media Caption Generator

## Overview

CaptionBoost is a modern, AI-powered web application that generates engaging social media captions and hashtags for multiple platforms including Instagram, TikTok, Twitter, LinkedIn, and Facebook. The application combines a React frontend with an Express backend, featuring an immersive Three.js background animation and elegant UI components built with Radix UI and shadcn/ui.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **3D Graphics**: Three.js for animated background effects with floating geometric shapes
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state and React hooks for local state
- **Theming**: Dark/light mode support with system preference detection

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for caption and hashtag generation
- **Development**: Development mode uses Vite middleware for hot reloading
- **Production**: Static file serving with Express in production
- **Error Handling**: Centralized error handling middleware with structured logging

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL hosting
- **Schema**: User management, caption history, and blog post storage
- **Development Storage**: In-memory storage implementation for development/testing
- **Migrations**: Drizzle Kit for database schema management

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Management**: User registration, authentication, and plan-based access control
- **Authorization**: Role-based access with free, pro monthly, and pro yearly tiers

### AI Integration
- **AI Provider**: Free open-source models via Ollama (local) with fallback to Hugging Face Inference API
- **Primary Model**: Llama 3.2:3b for local generation (completely free)
- **Fallback Models**: Hugging Face DialoGPT-large (free tier), built-in template system
- **Content Generation**: Platform-specific optimization for character limits and engagement
- **Response Format**: Structured JSON responses with separate captions and hashtags
- **Tone Customization**: Multiple tone options (casual, professional, inspirational, witty, educational)
- **Cost**: Completely free - no API keys required

## External Dependencies

### Core Technologies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application
- **Vite**: Fast build tool and development server

### Database & ORM
- **PostgreSQL**: Primary database via Neon Database serverless hosting
- **Drizzle ORM**: Type-safe SQL toolkit and query builder
- **Drizzle Kit**: Database migration and schema management tools

### AI Services
- **OpenAI API**: GPT-4o model for natural language generation
- **Custom Prompting**: Platform-specific and tone-aware prompt engineering

### UI & Styling
- **Radix UI**: Unstyled, accessible UI primitives
- **shadcn/ui**: Pre-built component library with Tailwind CSS
- **Tailwind CSS**: Utility-first CSS framework
- **Three.js**: 3D graphics library for background animations

### Development & Deployment
- **Replit**: Cloud development environment with custom plugins
- **TypeScript Compiler**: Static type checking and compilation
- **PostCSS**: CSS processing with Tailwind CSS integration

### Additional Libraries
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Type-safe CSS class variants
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema validation