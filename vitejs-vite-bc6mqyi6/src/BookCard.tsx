import { Link } from 'react-router';

export const BookCard = ({ book, isFavorite, onAdd }) => {
  return (
    <article style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p>{book.author}</p>
      <button disabled={isFavorite} onClick={() => onAdd(book.id)}>
        {isFavorite ? 'В избранном' : 'В избранное'}
      </button>
    </article>
  );
};
