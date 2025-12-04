# 📘 Context API Usage Guide

## Understanding Context API in This Project

Context API provides a way to share data across components without prop drilling. This project uses two context providers.

---

## 🔐 AuthContext

**Location**: `src/context/AuthContext.jsx`

### What It Provides

```javascript
{
  isAuthenticated, // boolean - is user logged in?
    user, // object - current user data
    login, // function - login user
    register, // function - register new user
    logout; // function - logout user
}
```

### How to Use

```javascript
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { isAuthenticated, user, login, logout } = useAuth();

  const handleLogin = async () => {
    const result = await login(username, password);
    if (result.success) {
      // Navigate or show success
    } else {
      // Show error
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {user.username}!</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}
```

### Example: Protected Route

```javascript
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

---

## ❤️ FavoritesContext

**Location**: `src/context/FavoritesContext.jsx`

### What It Provides

```javascript
{
  favorites, // array - list of favorite destination objects
    favoriteIds, // array - list of favorite destination IDs
    addFavorite, // function - add destination to favorites
    removeFavorite, // function - remove destination from favorites
    isFavorite, // function - check if destination is favorited
    refreshFavorites; // function - reload favorites from server
}
```

### How to Use

```javascript
import { useFavorites } from "../context/FavoritesContext";

function DestinationCard({ destination }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const handleToggle = async () => {
    if (isFavorite(destination.id)) {
      await removeFavorite(destination.id);
    } else {
      await addFavorite(destination.id);
    }
  };

  return (
    <div className="card">
      <h3>{destination.name}</h3>
      <button onClick={handleToggle}>
        {isFavorite(destination.id) ? "❤️ Remove" : "🤍 Add"}
      </button>
    </div>
  );
}
```

### Example: Favorites Page

```javascript
import { useFavorites } from "../context/FavoritesContext";

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div>
      <h2>My Favorites ({favorites.length})</h2>
      {favorites.map((destination) => (
        <div key={destination.id}>
          <h3>{destination.name}</h3>
          <button onClick={() => removeFavorite(destination.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
```

---

## 🏗️ How Context Providers Are Set Up

In `App.jsx`:

```javascript
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";

function App() {
  return (
    <Router>
      <AuthProvider>
        {" "}
        {/* Wraps entire app */}
        <FavoritesProvider>
          {" "}
          {/* Nested inside AuthProvider */}
          <Routes>{/* All routes here */}</Routes>
        </FavoritesProvider>
      </AuthProvider>
    </Router>
  );
}
```

**Important**: `FavoritesProvider` is nested inside `AuthProvider` because it depends on authentication state.

---

## 💡 Best Practices

### ✅ DO

```javascript
// Use the custom hooks
const { isAuthenticated } = useAuth();
const { favorites } = useFavorites();

// Check authentication before using favorites
if (isAuthenticated) {
  // Use favorites features
}
```

### ❌ DON'T

```javascript
// Don't access context directly
import { AuthContext } from "../context/AuthContext";
const value = useContext(AuthContext); // Use useAuth() instead

// Don't forget error handling
const handleAdd = async (id) => {
  await addFavorite(id); // Missing try-catch!
};
```

---

## 🔄 Data Flow Example

### Login Flow

1. User clicks Login button
2. Component calls `login(username, password)` from `useAuth()`
3. `AuthContext` makes API call
4. On success, updates `isAuthenticated` and `user` state
5. All components using `useAuth()` re-render with new data
6. `FavoritesContext` detects auth change and loads favorites

### Add Favorite Flow

1. User clicks heart icon on destination card
2. Component calls `addFavorite(destinationId)` from `useFavorites()`
3. `FavoritesContext` makes API call
4. On success, updates `favorites` and `favoriteIds` state
5. All components using `useFavorites()` re-render
6. Heart icon updates across all pages immediately

---

## 🎯 Common Use Cases

### 1. Show/Hide Based on Auth

```javascript
function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user.username}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
```

### 2. Toggle Favorite

```javascript
function ToggleFavoriteButton({ destinationId }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      if (isFavorite(destinationId)) {
        await removeFavorite(destinationId);
      } else {
        await addFavorite(destinationId);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleToggle} disabled={loading}>
      {loading ? "..." : isFavorite(destinationId) ? "❤️" : "🤍"}
    </button>
  );
}
```

### 3. Favorites Count Badge

```javascript
function FavoritesLink() {
  const { favorites } = useFavorites();

  return (
    <Link to="/favorites">
      Favorites
      {favorites.length > 0 && (
        <span className="badge">{favorites.length}</span>
      )}
    </Link>
  );
}
```

---

## 🚨 Important Notes

1. **Always use custom hooks**: Use `useAuth()` and `useFavorites()`, not `useContext()` directly
2. **Error handling**: Wrap async operations in try-catch
3. **Loading states**: Show loading indicators during API calls
4. **Authentication dependency**: Favorites only load when user is authenticated
5. **Automatic cleanup**: Context handles state cleanup on logout

---

## 🎓 Learning Resources

- [React Context API Docs](https://react.dev/reference/react/useContext)
- [Context Best Practices](https://react.dev/learn/passing-data-deeply-with-context)
- [When to Use Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
