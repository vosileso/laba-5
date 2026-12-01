import { getBook } from './api';

// Загружаем книги по списку id из избранного. по очереди, без кеширования.
// signal передаётся дальше в getBook, чтобы отменить всю цепочку.
export async function getFavorites(ids, signal) {
  const books = [];
  for (const id of ids) {
    books.push(await getBook(id, signal));
  }
  return books;
}
