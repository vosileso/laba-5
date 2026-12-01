import { getJSON } from "./request";

// Превращаем «сырую» книгу из ответа API в удобный объект.
// В ответе название и авторы лежат внутри volumeInfo.
export function toBook(raw) {
  const info = raw.volumeInfo;
  return {
    id: raw.id,
    title: info.title,
    author: info.authors?.join(", ") ?? "Автор неизвестен",
    description: info.description ?? "",
  };
}

// Каталог: три книги со страницы page.
// payload.data.data — это массив книг.
export async function getBooks(page = 1, signal) {
  const payload = await getJSON(
    "/public/books?page=" + page + "&limit=3",
    signal
  );
  return payload.data.data.map(toBook);
}

// Одна книга по id.
// payload.data — это объект книги.
export async function getBook(id, signal) {
  const payload = await getJSON("/public/books/" + id, signal);
  return toBook(payload.data);
}
