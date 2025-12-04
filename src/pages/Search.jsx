import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiService from "../services/apiService";
import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/DestinationCard";
import { DESTINATION_TYPES } from "../utils/constants";

const Search = () => {
  const [type, setType] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [duration, setDuration] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const filters = {};
      if (type) filters.type = type;
      if (maxBudget) filters.maxBudget = parseInt(maxBudget);
      if (duration) filters.duration = parseInt(duration);

      const data = await apiService.searchDestinations(filters);
      setResults(data);
    } catch (error) {
      console.error("Error searching:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (destinationId) => {
    try {
      if (isFavorite(destinationId)) {
        await removeFavorite(destinationId);
      } else {
        await addFavorite(destinationId);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  const handleViewDestination = (destination) => {
    navigate(`/destinations/${destination.id}`, { state: { destination } });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Search Destinations</h2>
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Type</label>
              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">All Types</option>
                {DESTINATION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Max Budget (per day)</label>
              <input
                type="number"
                className="form-control"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder="e.g., 150"
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Duration (days)</label>
              <input
                type="number"
                className="form-control"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 7"
              />
            </div>
          </div>
          <button
            onClick={handleSearch}
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>

      {searched && (
        <div className="row">
          {results.length > 0 ? (
            results.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onView={handleViewDestination}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={isFavorite(destination.id)}
              />
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info">
                No destinations found matching your criteria.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
