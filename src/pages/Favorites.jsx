import React from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/DestinationCard";

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const navigate = useNavigate();

  const handleRemoveFavorite = async (destinationId) => {
    try {
      await removeFavorite(destinationId);
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  };

  const handleViewDestination = (destination) => {
    navigate(`/destinations/${destination.id}`, { state: { destination } });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Favorites</h2>
      <div className="row">
        {favorites.length > 0 ? (
          favorites.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onView={handleViewDestination}
              onToggleFavorite={handleRemoveFavorite}
              isFavorite={true}
            />
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info">
              You haven't added any favorites yet.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
