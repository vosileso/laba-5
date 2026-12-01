import { useContext } from 'react';
import { ContextFavorites } from './ProviderFavorites';
export function useFavorites() {
  const value = useContext(ContextFavorites);
  if (value === null) {
    throw new Error('Нет ProviderFavorites');
  }
  return value;
}
