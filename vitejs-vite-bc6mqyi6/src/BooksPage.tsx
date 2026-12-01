import { Link, useParams } from 'react-router';
import { BookCard } from './BookCard';
import { RequestError } from './RequestError';
import { useFavorites } from './useFavorites';
import { useLoad } from './useLoad';
import { getBook } from './api';

export const BookPage = () => {
  const { id } = useParams();
  const { idsFavorites, addFavorites } = useFavorites();
  const { data: book, loading, error, retry } = useLoad(getBook, id);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <RequestError error={error} onRetry={retry} />;

  return (
    <section>
      <BookCard
        book={book}
        isFavorite={idsFavorites.includes(book.id)}
        onAdd={addFavorites}
      />
      <p>{book.description}</p>
      <p>
        <Link to="/books">Все книги</Link>
      </p>
    </section>
  );
};
