import { BookCard } from './BookCard';
import { RequestError } from './RequestError';
import { useFavorites } from './useFavorites';
import { useLoad } from './useLoad';
import { getBooks } from './api';

export const Catalog = () => {
  const { idsFavorites, addFavorites } = useFavorites();
  const { data: books, loading, error, retry } = useLoad(getBooks, 1);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <RequestError error={error} onRetry={retry} />;
  if (!books.length) return <p>Книг пока нет</p>;

  return (
    <section>
      <h1>Каталог</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          rowGap: 16,
          columnGap: 16,
        }}
      >
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isFavorite={idsFavorites.includes(book.id)}
            onAdd={addFavorites}
          />
        ))}
      </div>
    </section>
  );
};
