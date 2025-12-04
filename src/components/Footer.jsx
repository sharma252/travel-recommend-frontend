import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-primary text-light mt-auto">
      <div className="container py-4">
        <div className="row">
          <div className="col-md-4 mb-3 mb-md-0">
            <h5 className="text-light">🌍 Travel Recommender</h5>
            <p className="small text-light mb-0">
              Discover amazing destinations around the world. Your next
              adventure awaits!
            </p>
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <h6 className="text-uppercase mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-light text-decoration-none small">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className="text-light text-decoration-none small"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="/search"
                  className="text-light text-decoration-none small"
                >
                  Search
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="text-light text-decoration-none small"
                >
                  Favorites
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="text-uppercase mb-3">Connect With Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted" aria-label="Facebook">
                <i className="bi bi-facebook fs-5"></i>
              </a>
              <a href="#" className="text-muted" aria-label="Twitter">
                <i className="bi bi-twitter fs-5"></i>
              </a>
              <a href="#" className="text-muted" aria-label="Instagram">
                <i className="bi bi-instagram fs-5"></i>
              </a>
              <a href="#" className="text-muted" aria-label="LinkedIn">
                <i className="bi bi-linkedin fs-5"></i>
              </a>
            </div>
          </div>
        </div>
        <hr className="my-3 bg-secondary" />
        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <small className="text-light">
              © {currentYear} Travel Recommender. All rights reserved.
            </small>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <small className="text-light">Made with ❤️ for travelers</small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
