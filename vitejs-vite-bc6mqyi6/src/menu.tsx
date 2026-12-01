import { NavLink } from 'react-router';
import { useFavorites } from './useFavorites';

export const Menu = () => {
  const { idsFavorites } = useFavorites();

  return (
    <nav
      style={{
        display: 'flex',
        gap: 16,
        justifyContent: 'center',
        marginBottom: 16,
      }}
    >
      <NavLink to="/" end>
        Главная
      </NavLink>
      <NavLink to="/books" end>
        Каталог
      </NavLink>
      <NavLink to="/favorites">Избранное: {idsFavorites.length}</NavLink>
    </nav>
  );
};
