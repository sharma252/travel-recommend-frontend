import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import apiService from "../services/apiService";
import LoadingSpinner from "../components/LoadingSpinner";

const DestinationDetails = () => {
  const [destination, setDestination] = useState(null);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    loadDestinationData();
  }, [id]);

  const loadDestinationData = async () => {
    try {
      // Try to get destination from location state first
      if (location.state?.destination) {
        setDestination(location.state.destination);
        await loadAttractions(location.state.destination.id);
      } else {
        // Otherwise fetch from API
        const destData = await apiService.getDestinationById(id);
        setDestination(destData);
        await loadAttractions(id);
      }
    } catch (error) {
      console.error("Error loading destination:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadAttractions = async (destinationId) => {
    try {
      const data = await apiService.getAttractionsByDestination(destinationId);
      setAttractions(data);
    } catch (error) {
      console.error("Error loading attractions:", error);
    }
  };

  if (loading || !destination) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">{destination.name}</h2>
          <h5 className="card-subtitle mb-3 text-muted">
            {destination.country}
          </h5>
          <p className="card-text">{destination.description}</p>
          <div className="row mb-3">
            <div className="col-md-3">
              <strong>Type:</strong>
              <span className="badge bg-info ms-2">{destination.type}</span>
            </div>
            <div className="col-md-3">
              <strong>Rating:</strong>
              <span className="badge bg-warning text-dark ms-2">
                ⭐ {destination.rating}
              </span>
            </div>
            <div className="col-md-3">
              <strong>Duration:</strong> {destination.recommendedDuration} days
            </div>
            <div className="col-md-3">
              <strong>Budget:</strong> ${destination.estimatedBudget}/day
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h4>Attractions</h4>
        <div className="row">
          {attractions.length > 0 ? (
            attractions.map((attraction) => (
              <div key={attraction.id} className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">{attraction.name}</h5>
                    <p className="card-text">{attraction.description}</p>
                    <p className="mb-0">
                      <small className="text-muted">
                        Entry Fee: ${attraction.entryFee || "Free"}
                      </small>
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info">
                No attractions available for this destination.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
