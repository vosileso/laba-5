import { BASE_URL } from './config';
import { fallbackFor } from './fallback';

// Общая функция запросов.
// path   — путь после BASE_URL, например "/public/books?limit=3".
// signal — для отмены запроса, передаём из useLoad.
//
// Логика:
// 1) Идём к настоящему FreeAPI (прямой адрес, как в лекции 5).
// 2) Если сервер ответил 404/500 — fetch НЕ отклоняет Promise,
//    поэтому сами проверяем response.ok и кидаем ошибку со status.
//    (Это нужно для задания 3: /books/999999999 -> «Книга не найдена».)
// 3) Если сеть вообще не ответила за 4 секунды (зависание запроса
//    в превью StackBlitz, корпоративный firewall и т.п.) — fetch
//    падает с ошибкой, и мы берём локальную копию ответа из fallback.ts.
//    Реальная отмена (useLoad cleanup) данными НЕ подменяется.
export async function getJSON(path, signal) {
  // Свой контроллер: связываем внешний signal (отмена из useLoad)
  // с нашим таймаутом, без зависимости от AbortSignal.any/timeout.
  const own = new AbortController();
  if (signal) {
    if (signal.aborted) own.abort();
    else signal.addEventListener('abort', () => own.abort(), { once: true });
  }
  // 4 секунды: если API недоступен — быстрее показываем данные,
  // а не держим вечную «Загрузку...». На обычной сети API отвечает
  // за ~1.3 сек, так что таймаут не срабатывает.
  const timer = setTimeout(() => own.abort(), 4000);

  try {
    const response = await fetch(BASE_URL + path, { signal: own.signal });
    clearTimeout(timer);

    if (!response.ok) {
      // : any — у обычного Error нет поля status, а нам нужно
      // сохранить номер статуса для RequestError.
      const error: any = new Error('HTTP ' + response.status);
      error.status = response.status;
      throw error;
    }

    return response.json();
  } catch (err) {
    clearTimeout(timer);

    // Реальная отмена запроса (useLoad cleanup, переход на другую
    // книгу) — её НЕ подменяем локальными данными, иначе сломаем
    // задание 4 (отмена устаревших запросов).
    if (signal?.aborted) throw err;

    // Сеть/таймаут: API недоступен из этого окружения.
    // Берём локальную копию ответа, если она есть.
    return fallbackFor(path);
  }
}
