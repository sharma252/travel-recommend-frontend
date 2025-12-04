# 🌍 Travel Recommender Frontend

A modern React application for discovering and exploring travel destinations around the world.

## ✨ Features

- **User Authentication** - Secure login and registration system
- **Destination Discovery** - Browse and search hundreds of destinations
- **Smart Search** - Filter by type, budget, and duration
- **Favorites System** - Save and manage your favorite destinations
- **Detailed Information** - View attractions, budgets, and recommendations
- **Responsive Design** - Works perfectly on all devices

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DestinationCard.jsx
│   ├── Layout.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/            # React Context API for state management
│   ├── AuthContext.jsx      # Authentication state
│   └── FavoritesContext.jsx # Favorites management
├── pages/              # Route-level page components
│   ├── DestinationDetails.jsx
│   ├── DestinationsList.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Search.jsx
├── services/           # API and business logic
│   ├── apiService.js
│   └── authService.js
├── utils/              # Constants and utilities
│   └── constants.js
├── App.jsx             # Main application with routing
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 🛠️ Technologies Used

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Bootstrap 5** - UI framework
- **Context API** - State management
- **Vite** - Build tool and dev server
- **ESLint** - Code linting

## 📱 Available Routes

- `/` - Home page
- `/login` - User login
- `/register` - User registration
- `/destinations` - Browse all destinations (protected)
- `/destinations/:id` - View destination details (protected)
- `/search` - Search destinations (protected)
- `/favorites` - View saved favorites (protected)

## 🔐 Authentication

The app uses JWT token-based authentication stored in localStorage. Protected routes automatically redirect to login if the user is not authenticated.

## 🎨 Key Features

### Context API Implementation

- **AuthContext** - Manages user authentication state globally
- **FavoritesContext** - Handles favorite destinations across components

### React Router Integration

- Declarative routing with nested routes
- Protected routes with authentication checks
- Navigation with useNavigate hook
- Dynamic route parameters

### Component Architecture

- Reusable components following single responsibility principle
- Page components for route-level views
- Service layer for API interactions
- Separation of concerns between UI and business logic

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔗 Backend API

This frontend connects to a Spring Boot backend API. Ensure the backend is running on `http://localhost:8080` before using the application.

## 👥 Demo Accounts

- **Admin**: username: `admin`, password: `admin123`
- **User**: username: `user`, password: `user123`

## 🎯 Best Practices Implemented

- ✅ Proper folder structure with separation of concerns
- ✅ Context API for global state management
- ✅ React Router for navigation
- ✅ Protected routes for authentication
- ✅ Reusable components
- ✅ Service layer for API calls
- ✅ Custom hooks (useAuth, useFavorites)
- ✅ Clean and maintainable code structure
