import { useState, useReducer, useEffect, useCallback, useMemo } from "react";

import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer } from "../reducer/favouriteReducer";
import PhotoCard from "./PhotoCard";
import SearchBar from "./SearchBar";

const getInitialFavourites = () => {
  const stored = localStorage.getItem("favourites");
  return stored ? JSON.parse(stored) : [];
};

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = useCallback((value) => {
  setSearchTerm(value);
}, []);

  const filteredPhotos = useMemo(() => {
  return photos.filter((photo) =>
    photo.author.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [photos, searchTerm]);

  const toggleFavourite = (photo) => {
    const isFavourite = favourites.some((fav) => fav.id === photo.id);

    if (isFavourite) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: photo });
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: photo });
    }
  };
  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    [],
    getInitialFavourites,
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  if (loading) {
    return <div className="text-center mt-10">Loading photos...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Photo Gallery</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            toggleFavourite={toggleFavourite}
            isFavourite={favourites.some((fav) => fav.id === photo.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
