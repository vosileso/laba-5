import { RequestError } from './RequestError';
import { useFavorites } from './useFavorites';
import { useLoad } from './useLoad';
import { getFavorites } from './favoritesApi';

export const Favorites = () => {
  const { idsFavorites, deleteFavorites } = useFavorites();
  const {
    data: books,
    loading,
    error,
    retry,
  } = useLoad(getFavorites, idsFavorites);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <RequestError error={error} onRetry={retry} />;
  if (!books.length) return <p>Избранное пусто</p>;

  return (
    <section>
      <h1>Избранное</h1>
      <p>Избранных книг: {idsFavorites.length}</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          rowGap: 16,
          columnGap: 16,
        }}
      >
        {books.map((book) => (
          <article
            key={book.id}
            style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}
          >
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <button onClick={() => deleteFavorites(book.id)}>Удалить</button>
          </article>
        ))}
      </div>
    </section>
  );
};
