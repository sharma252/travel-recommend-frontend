import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient shadow-sm sticky-top">
      <div className="container-fluid px-4">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="brand-icon me-2">🌍</span>
          <span className="brand-text">Travel Recommender</span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto ms-lg-4">
            <li className="nav-item">
              <NavLink className="nav-link px-3 py-2" to="/">
                <i className="bi bi-house-door me-1"></i>
                Home
              </NavLink>
            </li>
            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link px-3 py-2" to="/destinations">
                    <i className="bi bi-geo-alt me-1"></i>
                    Destinations
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-3 py-2" to="/search">
                    <i className="bi bi-search me-1"></i>
                    Search
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-3 py-2" to="/favorites">
                    <i className="bi bi-heart me-1"></i>
                    Favorites
                  </NavLink>
                </li>
              </>
            )}
          </ul>
          <div className="d-flex align-items-center gap-2">
            {isAuthenticated ? (
              <>
                <div className="user-info d-none d-lg-flex align-items-center me-2">
                  <div className="user-avatar bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-2">
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <span className="text-white fw-medium">
                    {user?.username || "User"}
                  </span>
                </div>
                <button
                  className="btn btn-outline-light btn-sm rounded-pill px-3"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-light btn-sm rounded-pill px-3"
                >
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-light btn-sm rounded-pill px-3"
                >
                  <i className="bi bi-person-plus me-1"></i>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
