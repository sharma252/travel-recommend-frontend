import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiService from "../services/apiService";
import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/DestinationCard";
import LoadingSpinner from "../components/LoadingSpinner";

const DestinationsList = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { favoriteIds, addFavorite, removeFavorite, isFavorite } =
    useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const destData = await apiService.getDestinations();
      setDestinations(destData);
    } catch (error) {
      console.error("Error loading data:", error);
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

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Destinations</h2>
      <div className="row">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            onView={handleViewDestination}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite(destination.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default DestinationsList;
