# 📊 Application Architecture

## Overall Architecture Flow

```
┌─────────────────────────────────────────────────────────┐
│                      Browser (User)                      │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   React Router (URL)                     │
│  Routes: /, /login, /destinations, /search, /favorites  │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                    Context Providers                     │
│  ┌─────────────────┐    ┌──────────────────────┐       │
│  │  AuthContext    │───▶│ FavoritesContext     │       │
│  │  - User state   │    │ - Favorites state    │       │
│  └─────────────────┘    └──────────────────────┘       │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                     Layout Component                     │
│  ┌────────────────────────────────────────────┐         │
│  │              Navbar                        │         │
│  └────────────────────────────────────────────┘         │
│  ┌────────────────────────────────────────────┐         │
│  │              <Outlet />                    │         │
│  │         (Page Components Render Here)      │         │
│  └────────────────────────────────────────────┘         │
└───────────────────────┬─────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│    Pages    │  │  Services   │  │ Components  │
│             │  │             │  │             │
│ - Home      │  │ - Auth API  │  │ - Card      │
│ - Login     │  │ - Dest API  │  │ - Spinner   │
│ - Dest List │  │             │  │ - Protected │
│ - Search    │  │             │  │             │
│ - Favorites │  │             │  │             │
└─────────────┘  └──────┬──────┘  └─────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │   Backend API    │
              │  (Spring Boot)   │
              │ localhost:8080   │
              └──────────────────┘
```

---

## Data Flow Diagrams

### 1. Authentication Flow

```
User Action (Login Button Click)
        │
        ▼
Login Page Component
        │ calls useAuth().login()
        ▼
AuthContext
        │ makes API call
        ▼
authService.login()
        │ POST /api/auth/login
        ▼
Backend API
        │ returns token + user data
        ▼
authService
        │ saves to localStorage
        ▼
AuthContext
        │ updates state:
        │ - isAuthenticated = true
        │ - user = userData
        ▼
ALL Components using useAuth() RE-RENDER
        │
        ├─▶ Navbar shows username
        ├─▶ Protected routes become accessible
        └─▶ FavoritesContext loads favorites
```

### 2. Favorites Flow

```
User Action (Click Heart Icon)
        │
        ▼
DestinationCard Component
        │ calls useFavorites().addFavorite(id)
        ▼
FavoritesContext
        │ makes API call
        ▼
apiService.addFavorite(id)
        │ POST /api/favorites/{id}
        ▼
Backend API
        │ returns success
        ▼
FavoritesContext
        │ reloads all favorites
        │ updates state:
        │ - favorites array
        │ - favoriteIds array
        ▼
ALL Components using useFavorites() RE-RENDER
        │
        ├─▶ Heart icons update (all pages)
        ├─▶ Favorites count badge updates
        └─▶ Favorites page updates list
```

### 3. Navigation Flow

```
User Action (Click Link)
        │
        ▼
React Router <Link to="/destinations">
        │ intercepts click
        ▼
Router Updates URL
        │ changes to /destinations
        │ NO PAGE RELOAD
        ▼
Router Matches Route
        │ finds: <Route path="/destinations" element={...}>
        ▼
ProtectedRoute Component
        │ checks useAuth().isAuthenticated
        ├─▶ Yes: render <DestinationsList />
        └─▶ No:  <Navigate to="/login" />
        ▼
Page Component Renders
        │ fetches data from API
        │ uses Context for state
        ▼
UI Updates
```

---

## Component Hierarchy

```
App
├── Router
    ├── AuthProvider
        ├── FavoritesProvider
            └── Routes
                └── Layout
                    ├── Navbar
                    │   └── uses useAuth(), useFavorites()
                    └── Outlet
                        ├── Home
                        ├── Login
                        │   └── uses useAuth()
                        ├── Register
                        │   └── uses useAuth()
                        └── ProtectedRoute
                            ├── DestinationsList
                            │   ├── uses useFavorites()
                            │   └── DestinationCard (multiple)
                            ├── DestinationDetails
                            │   └── LoadingSpinner
                            ├── Search
                            │   ├── uses useFavorites()
                            │   └── DestinationCard (multiple)
                            └── Favorites
                                ├── uses useFavorites()
                                └── DestinationCard (multiple)
```

---

## State Management Architecture

```
┌──────────────────────────────────────────────────┐
│              GLOBAL STATE (Context)              │
├──────────────────────────────────────────────────┤
│                                                  │
│  AuthContext (auth state)                       │
│  ├─ isAuthenticated: boolean                    │
│  ├─ user: { username, email, ... }              │
│  └─ methods: login(), register(), logout()      │
│                                                  │
│  FavoritesContext (favorites state)             │
│  ├─ favorites: Destination[]                    │
│  ├─ favoriteIds: number[]                       │
│  └─ methods: add(), remove(), isFavorite()      │
│                                                  │
└──────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ LOCAL STATE │  │ LOCAL STATE │  │ LOCAL STATE │
│  (useState) │  │  (useState) │  │  (useState) │
├─────────────┤  ├─────────────┤  ├─────────────┤
│             │  │             │  │             │
│ Login:      │  │ Search:     │  │ Details:    │
│ - username  │  │ - filters   │  │ - loading   │
│ - password  │  │ - results   │  │ - attrs     │
│ - loading   │  │ - loading   │  │             │
│ - error     │  │             │  │             │
│             │  │             │  │             │
└─────────────┘  └─────────────┘  └─────────────┘
```

**Rule**:

- Use **Context** for data needed across multiple components
- Use **useState** for data local to one component

---

## Routing Architecture

```
URL Path                Component          Protected?   Context Used
─────────────────────────────────────────────────────────────────────
/                       Home               No           useAuth
/login                  Login              No           useAuth
/register               Register           No           useAuth
/destinations           DestinationsList   Yes          both
/destinations/:id       DestinationDetails Yes          none
/search                 Search             Yes          both
/favorites              Favorites          Yes          both
/*                      Navigate to /      No           none
```

---

## API Service Architecture

```
┌─────────────────────────────────────────────────┐
│                  Components                      │
└───────────────────────┬─────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│              Service Layer                       │
├─────────────────────────────────────────────────┤
│                                                  │
│  authService.js                                 │
│  ├─ login(username, password)                   │
│  ├─ register(username, email, password)         │
│  ├─ logout()                                    │
│  ├─ getToken()                                  │
│  └─ isAuthenticated()                           │
│                                                  │
│  apiService.js                                  │
│  ├─ getDestinations()                           │
│  ├─ searchDestinations(filters)                │
│  ├─ getDestinationById(id)                     │
│  ├─ getFavorites()                              │
│  ├─ addFavorite(id)                             │
│  ├─ removeFavorite(id)                          │
│  └─ getAttractionsByDestination(id)            │
│                                                  │
└───────────────────────┬─────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────┐
│           Backend REST API                       │
│          (Spring Boot Server)                    │
│          http://localhost:8080/api              │
└─────────────────────────────────────────────────┘
```

---

## File Organization Strategy

```
Principle: Organize by FEATURE/TYPE, not by file type

✅ GOOD:
src/
├── components/     (shared UI components)
├── pages/          (route-level components)
├── context/        (global state)
├── services/       (API calls)
└── utils/          (helpers, constants)

❌ BAD:
src/
├── jsx/            (all .jsx files together)
├── js/             (all .js files together)
└── css/            (all .css files together)
```

**Why?** Feature-based organization makes it easier to:

- Find related files
- Work on features independently
- Delete/refactor features cleanly
- Scale the application

---

## Context Provider Nesting

```
Must nest in correct order because of dependencies!

<Router>                          ← Provides routing
  <AuthProvider>                  ← Provides auth (independent)
    <FavoritesProvider>           ← Provides favorites (needs auth)
      <Routes>                    ← Defines routes
        ...components here...
      </Routes>
    </FavoritesProvider>
  </AuthProvider>
</Router>

Why this order?
- Router must be outermost (needs to wrap everything)
- AuthProvider before FavoritesProvider (favorites needs auth)
- Routes inside providers (routes need access to context)
```

---

## Summary: Key Architectural Decisions

| Decision         | Reason          | Benefit                            |
| ---------------- | --------------- | ---------------------------------- |
| React Router     | SPA navigation  | No page reloads, bookmarkable URLs |
| Context API      | Global state    | No prop drilling, clean code       |
| Service Layer    | API abstraction | Easy to change backend             |
| Protected Routes | Security        | Force authentication               |
| Layout Component | DRY principle   | Navbar shared across all pages     |
| Feature Folders  | Organization    | Easy to find, scale                |

---

## Performance Considerations

```
Current: All components load together
Future: Consider code splitting

// Lazy loading pages
const Home = lazy(() => import('./pages/Home'));
const Destinations = lazy(() => import('./pages/DestinationsList'));

<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/destinations" element={<Destinations />} />
  </Routes>
</Suspense>

Benefits:
- Smaller initial bundle
- Faster first load
- Load pages on-demand
```

---

This architecture is:
✅ Scalable - Easy to add features
✅ Maintainable - Clear organization
✅ Testable - Separated concerns
✅ Modern - Following best practices
✅ Production-ready - Professional structure
