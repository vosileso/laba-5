import { createContext, useState } from 'react';

export const ContextFavorites = createContext(null);

export const ProviderContext = ({ children }) => {
  const [idsFavorites, setIdsFavorites] = useState([]);

  const addFavorites = (id) => {
    setIdsFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const deleteFavorites = (idDelete) => {
    setIdsFavorites((prev) => prev.filter((id) => id !== idDelete));
  };

  const value = {
    idsFavorites,
    addFavorites,
    deleteFavorites,
  };

  return (
    <ContextFavorites.Provider value={value}>
      {children}
    </ContextFavorites.Provider>
  );
};
