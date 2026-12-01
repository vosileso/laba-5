// Блок ошибки с кнопкой «Повторить».
// error.status === 404 → «Книга не найдена»,
// иначе (сеть, 500, отмена) → «Не удалось загрузить данные».
export const RequestError = ({ error, onRetry }) => {
  const message =
    error.status === 404 ? "Книга не найдена" : "Не удалось загрузить данные";

  return (
    <section role="alert">
      <p>{message}</p>
      <button onClick={onRetry}>Повторить</button>
    </section>
  );
};
