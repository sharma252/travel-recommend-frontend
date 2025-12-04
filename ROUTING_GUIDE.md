# 🗺️ React Router Quick Reference

## Basic Routing Setup

### App.jsx Structure

```javascript
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="destinations/:id" element={<Details />} />
        </Route>
      </Routes>
    </Router>
  );
}
```

---

## 🔗 Navigation

### Using Link Component

```javascript
import { Link } from 'react-router-dom';

<Link to="/">Home</Link>
<Link to="/destinations">Destinations</Link>
<Link to="/search">Search</Link>
```

### Using NavLink (Active Styling)

```javascript
import { NavLink } from "react-router-dom";

<NavLink to="/" className="nav-link">
  Home
</NavLink>;

// Automatically adds "active" class when current route matches
```

### Programmatic Navigation

```javascript
import { useNavigate } from "react-router-dom";

function MyComponent() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/destinations");
  };

  const goBack = () => {
    navigate(-1); // Go back one page
  };

  return <button onClick={handleClick}>Go to Destinations</button>;
}
```

---

## 📦 Passing Data Between Routes

### Method 1: URL Parameters

```javascript
// Route definition
<Route path="/destinations/:id" element={<Details />} />

// Navigate with parameter
<Link to="/destinations/123">View Destination</Link>
navigate(`/destinations/${id}`);

// Access parameter in component
import { useParams } from 'react-router-dom';

function Details() {
  const { id } = useParams();
  return <div>Destination ID: {id}</div>;
}
```

### Method 2: Location State

```javascript
// Navigate with state
navigate("/destinations/123", {
  state: { destination: destinationObject },
});

<Link to="/details" state={{ data: myData }}>
  View Details
</Link>;

// Access state in component
import { useLocation } from "react-router-dom";

function Details() {
  const location = useLocation();
  const destination = location.state?.destination;

  return <div>{destination.name}</div>;
}
```

### Method 3: Query Parameters

```javascript
// Navigate with query params
navigate("/search?type=beach&budget=1000");

// Access query params
import { useSearchParams } from "react-router-dom";

function Search() {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const budget = searchParams.get("budget");

  return (
    <div>
      Searching for {type} under ${budget}
    </div>
  );
}
```

---

## 🔒 Protected Routes

### Implementation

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

### Usage

```javascript
<Route
  path="/favorites"
  element={
    <ProtectedRoute>
      <Favorites />
    </ProtectedRoute>
  }
/>
```

---

## 🏗️ Nested Routes with Layout

### Layout Component

```javascript
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet /> {/* Child routes render here */}
      </main>
      <Footer />
    </div>
  );
}
```

### Route Structure

```javascript
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
  </Route>
</Routes>
```

---

## 🎯 Common Patterns

### Redirect After Action

```javascript
function Login() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    await authService.login(username, password);
    navigate("/destinations"); // Redirect after login
  };
}
```

### 404 Not Found

```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Conditional Redirect

```javascript
function HomePage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LandingPage />;
}
```

---

## 📍 Hooks Reference

### useNavigate()

```javascript
const navigate = useNavigate();
navigate("/path"); // Navigate to path
navigate("/path", { replace: true }); // Replace in history
navigate(-1); // Go back
navigate(1); // Go forward
```

### useParams()

```javascript
const { id, slug } = useParams();
// From route: /posts/:id/:slug
```

### useLocation()

```javascript
const location = useLocation();
console.log(location.pathname); // Current path
console.log(location.state); // Passed state
console.log(location.search); // Query string
```

### useSearchParams()

```javascript
const [searchParams, setSearchParams] = useSearchParams();
const term = searchParams.get("q");
setSearchParams({ q: "new search" });
```

---

## 🎨 This Project's Routes

```javascript
/                        → Home (public)
/login                   → Login (public)
/register                → Register (public)
/destinations            → DestinationsList (protected)
/destinations/:id        → DestinationDetails (protected)
/search                  → Search (protected)
/favorites               → Favorites (protected)
*                        → Redirect to / (404)
```

---

## 💡 Best Practices

✅ **DO**

- Use `<Link>` and `<NavLink>` for navigation
- Use `useNavigate()` for programmatic navigation
- Pass large objects via state, not URL params
- Use `replace` option for redirects
- Implement 404 catch-all route

❌ **DON'T**

- Use `<a>` tags (causes page reload)
- Put sensitive data in URL params
- Forget to handle missing parameters
- Chain multiple redirects
- Use window.location (breaks SPA)

---

## 🔄 Navigation Flow Example

```javascript
// User clicks link
<Link to="/destinations/123" state={{ from: "search" }}>
  View Beach Resort
</Link>;

// React Router navigates (no page reload)
// URL changes to: /destinations/123

// Component receives data
function DestinationDetails() {
  const { id } = useParams(); // "123"
  const location = useLocation();
  const from = location.state?.from; // "search"
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1); // Returns to previous page
  };

  return (
    <div>
      <button onClick={goBack}>← Back to {from}</button>
      <h1>Destination {id}</h1>
    </div>
  );
}
```

---

## 🚀 Quick Tips

1. **Always wrap app in `<Router>`** - Usually in main.jsx or App.jsx
2. **Use `<Outlet />`** - For nested routes to render child components
3. **`index` route** - Renders when parent route is matched exactly
4. **`replace` prop** - Replaces current history entry instead of adding
5. **Route order matters** - More specific routes should come first
6. **`*` wildcard** - Catches all unmatched routes (404)

---

## 📚 Documentation

- [React Router Docs](https://reactrouter.com/)
- [API Reference](https://reactrouter.com/en/main/routers/picking-a-router)
