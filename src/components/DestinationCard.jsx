import React from "react";

const DestinationCard = ({
  destination,
  onView,
  onToggleFavorite,
  isFavorite,
}) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title">{destination.name}</h5>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onToggleFavorite(destination.id)}
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
          </div>
          <h6 className="card-subtitle mb-2 text-muted">
            {destination.country}
          </h6>
          <p className="card-text">{destination.description}</p>
          <div className="mb-2">
            <span className="badge bg-info me-2">{destination.type}</span>
            <span className="badge bg-warning text-dark">
              ⭐ {destination.rating}
            </span>
          </div>
          <p className="card-text">
            <small className="text-muted">
              Duration: {destination.recommendedDuration} days | Budget: $
              {destination.estimatedBudget}/day
            </small>
          </p>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onView(destination)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
