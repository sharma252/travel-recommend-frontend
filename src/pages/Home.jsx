import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6">
              <h1 className="display-3 fw-bold mb-4">
                Discover Your Next Adventure
              </h1>
              <p className="lead mb-4">
                Explore breathtaking destinations around the world. Find the
                perfect place for your next journey with personalized
                recommendations, detailed guides, and traveler insights.
              </p>
              <div className="d-flex gap-3">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/destinations"
                      className="btn btn-light btn-lg px-4"
                    >
                      Explore Destinations
                    </Link>
                    <Link
                      to="/search"
                      className="btn btn-outline-light btn-lg px-4"
                    >
                      Search Now
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-light btn-lg px-4">
                      Get Started
                    </Link>
                    <Link
                      to="/register"
                      className="btn btn-outline-light btn-lg px-4"
                    >
                      Sign Up Free
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="display-1">🌍✈️🗺️</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">
              Why Choose Travel Recommender?
            </h2>
            <p className="text-muted">
              Everything you need to plan your perfect trip
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-4 mb-3">🔍</div>
                  <h4 className="card-title">Smart Search</h4>
                  <p className="card-text text-muted">
                    Find destinations by type, budget, and duration. Our
                    intelligent search helps you discover places that match your
                    preferences.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-4 mb-3">❤️</div>
                  <h4 className="card-title">Save Favorites</h4>
                  <p className="card-text text-muted">
                    Create your personal collection of dream destinations. Save,
                    organize, and plan your future adventures effortlessly.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="display-4 mb-3">📍</div>
                  <h4 className="card-title">Detailed Guides</h4>
                  <p className="card-text text-muted">
                    Get comprehensive information about attractions, budgets,
                    and recommended durations for each destination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Explore by Category</h2>
            <p className="text-muted">Choose your travel style</p>
          </div>
          <div className="row g-3">
            {[
              { icon: "🏛️", name: "Historical", color: "primary" },
              { icon: "🏔️", name: "Adventure", color: "danger" },
              { icon: "🏖️", name: "Beach", color: "info" },
              { icon: "🎭", name: "Cultural", color: "warning" },
              { icon: "🌲", name: "Nature", color: "success" },
              { icon: "🏙️", name: "Urban", color: "secondary" },
              { icon: "⛪", name: "Religious", color: "dark" },
              { icon: "🦁", name: "Wildlife", color: "success" },
            ].map((category, index) => (
              <div key={index} className="col-6 col-md-3 col-lg-3">
                <div
                  className={`card border-${category.color} h-100 text-center`}
                >
                  <div className="card-body">
                    <div className="display-6 mb-2">{category.icon}</div>
                    <h6 className="card-title mb-0">{category.name}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="cta-section py-5 bg-primary text-white">
          <div className="container text-center">
            <h2 className="display-5 fw-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="lead mb-4">
              Join thousands of travelers discovering amazing destinations
            </p>
            <Link to="/register" className="btn btn-light btn-lg px-5">
              Create Free Account
            </Link>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="stats-section py-5 bg-light">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-4">
              <div className="display-4 fw-bold text-primary">200+</div>
              <p className="text-muted">Destinations</p>
            </div>
            <div className="col-md-3 mb-4">
              <div className="display-4 fw-bold text-primary">50+</div>
              <p className="text-muted">Countries</p>
            </div>
            <div className="col-md-3 mb-4">
              <div className="display-4 fw-bold text-primary">1000+</div>
              <p className="text-muted">Attractions</p>
            </div>
            <div className="col-md-3 mb-4">
              <div className="display-4 fw-bold text-primary">24/7</div>
              <p className="text-muted">Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
