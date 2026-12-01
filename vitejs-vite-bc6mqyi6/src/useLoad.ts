import { useEffect, useState } from "react";

// Хук загрузки данных.
// load — функция API (getBooks / getBook / getFavorites).
// key  — её аргумент (1 / id / idsFavorites).
// Возвращает { data, error, loading, retry }.
//
// Это итоговая версия со слайда 22: с AbortController и cleanup.
// Она закрывает сразу и задание 4 (отмена устаревших запросов).
export function useLoad(load, key) {
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    // Начало новой попытки — очищаем старые data и error.
    setState({ data: null, error: null, loading: true });

    async function start() {
      try {
        const data = await load(key, controller.signal);
        // Если запрос не отменили — сохраняем результат.
        if (!controller.signal.aborted) {
          setState({ data, error: null, loading: false });
        }
      } catch (error) {
        // Тоже проверяем aborted: отменённый запрос не должен
        // показывать ошибку на экране.
        if (!controller.signal.aborted) {
          setState({ data: null, error, loading: false });
        }
      }
    }
    start();

    // cleanup: отменяем прежний запрос при размонтировании
    // или перед новой попыткой (новый id, нажатие «Повторить»).
    return () => controller.abort();
  }, [load, key, attempt]);

  // retry меняет attempt → эффект запускается заново.
  const retry = () => setAttempt((n) => n + 1);

  return { ...state, retry };
}
