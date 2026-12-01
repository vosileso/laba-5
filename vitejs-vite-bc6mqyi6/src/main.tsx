import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ProviderContext } from './ProviderFavorites.tsx';
import { Menu } from './menu.tsx';
import { Catalog } from './Catalog.tsx';
import { BookPage } from './BooksPage.tsx';
import { Favorites } from './Favorites.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProviderContext>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/books" element={<Catalog />} />
          <Route path="/books/:id" element={<BookPage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<h1>Страница не найдена</h1>} />
        </Routes>
      </BrowserRouter>
    </ProviderContext>
  </StrictMode>
);
