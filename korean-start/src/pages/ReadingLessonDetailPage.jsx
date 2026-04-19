import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import readingLessons from "../data/lessons.json";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export function ReadingLessonDetailPage() {
  const { lessonId = "" } = useParams();
  const markLessonRead = useProgressStore((state) => state.markLessonRead);
  const saveReadingQuizResult = useProgressStore((state) => state.saveReadingQuizResult);
  const saveOrderingResult = useProgressStore((state) => state.saveOrderingResult);
  const readingProgress = useProgressStore((state) => state.readingProgress);

  const lesson = useMemo(
    () => readingLessons.find((item) => item.id === lessonId),
    [lessonId]
  );

  const lessonIndex = useMemo(
    () => readingLessons.findIndex((item) => item.id === lessonId),
    [lessonId]
  );
  const prevLesson = lessonIndex > 0 ? readingLessons[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < readingLessons.length - 1
      ? readingLessons[lessonIndex + 1]
      : null;

  const [showAllTranslations, setShowAllTranslations] = useState(false);
  const [openedTranslations, setOpenedTranslations] = useState({});
  const [answers, setAnswers] = useState({});
  const [pickedTokens, setPickedTokens] = useState([]);

  useEffect(() => {
    setShowAllTranslations(false);
    setOpenedTranslations({});
    setAnswers({});
    setPickedTokens([]);
  }, [lessonId]);

  if (!lesson) {
    return (
      <Card>
        <p className="text-zinc-600">Урок не найден.</p>
        <Link to="/reading" className="mt-3 inline-block text-accent">
          Вернуться к чтению
        </Link>
      </Card>
    );
  }

  const quizTotal = lesson.quiz.length;
  const quizAnswered = Object.keys(answers).length;
  const quizScore = lesson.quiz.reduce((sum, question) => {
    return answers[question.id] === question.correctAnswer ? sum + 1 : sum;
  }, 0);

  const isOrderCorrect =
    pickedTokens.length === lesson.orderQuestion.correctOrder.length &&
    pickedTokens.every((token, index) => token === lesson.orderQuestion.correctOrder[index]);

  useEffect(() => {
    if (quizAnswered === quizTotal) {
      saveReadingQuizResult(lesson.id, quizScore, quizTotal);
    }
  }, [lesson.id, quizAnswered, quizScore, quizTotal, saveReadingQuizResult]);

  useEffect(() => {
    if (isOrderCorrect) {
      saveOrderingResult(lesson.id, true);
    }
  }, [isOrderCorrect, lesson.id, saveOrderingResult]);

  const progress = readingProgress[lesson.id];

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <p className="text-xs uppercase tracking-wide text-zinc-400">Чтение</p>
        <h1 className="text-xl font-semibold text-ink">{lesson.title}</h1>
        <p className="text-sm text-zinc-500">{lesson.description}</p>
      </header>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Текст</h2>
          <Button
            variant="neutral"
            className="rounded-xl px-3 py-2 text-xs"
            onClick={() => setShowAllTranslations((prev) => !prev)}
          >
            {showAllTranslations ? "Скрыть перевод" : "Показать перевод"}
          </Button>
        </div>
        <div className="space-y-3">
          {lesson.sentences.map((sentence) => {
            const opened = showAllTranslations || openedTranslations[sentence.id];
            return (
              <div key={sentence.id} className="rounded-xl border border-white/30 bg-white/70 p-3">
                <button
                  type="button"
                  onClick={() =>
                    setOpenedTranslations((prev) => ({
                      ...prev,
                      [sentence.id]: !prev[sentence.id]
                    }))
                  }
                  className="text-left"
                >
                  <p className="text-base font-medium text-ink">{sentence.korean}</p>
                  {sentence.transcription ? (
                    <p className="mt-1 text-sm text-gray-500">{sentence.transcription}</p>
                  ) : null}
                </button>
                {opened ? (
                  <p className="mt-2 text-sm text-zinc-600">{sentence.translation}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <details>
          <summary className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-zinc-400">
            Словарь к тексту
          </summary>
          <div className="mt-3 space-y-2">
            {lesson.glossary.map((item) => (
              <div
                key={item.korean}
                className="rounded-xl bg-white/70 px-3 py-2"
              >
                <p className="text-base font-semibold text-ink">{item.korean}</p>
                {item.transcription ? (
                  <p className="mt-1 text-sm text-gray-500">{item.transcription}</p>
                ) : null}
                <p className="text-sm text-zinc-600">{item.translation}</p>
              </div>
            ))}
          </div>
        </details>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Вопросы на понимание
        </h2>
        <div className="mt-3 space-y-4">
          {lesson.quiz.map((question, index) => (
            <div key={question.id} className="rounded-xl border border-white/30 bg-white/70 p-3">
              <p className="text-sm font-medium text-zinc-700">
                {index + 1}. {question.question}
              </p>
              <div className="mt-2 grid gap-2">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option;
                  const checked = Boolean(answers[question.id]);
                  const correct = question.correctAnswer === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [question.id]: option }))
                      }
                      className={`rounded-xl px-3 py-2 text-left text-sm transition ${
                        checked && correct
                          ? "bg-emerald-100 text-emerald-700"
                          : checked && selected && !correct
                            ? "bg-rose-100 text-rose-700"
                            : selected
                              ? "bg-orange-100 text-orange-700"
                              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {quizAnswered === quizTotal ? (
          <p className="mt-3 text-sm font-semibold text-zinc-700">
            Результат: {quizScore} из {quizTotal}
          </p>
        ) : null}
      </Card>

      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Составьте предложение
        </h2>
        <p className="mt-2 text-sm text-zinc-600">{lesson.orderQuestion.prompt}</p>
        <div className="mt-3 flex min-h-[48px] flex-wrap gap-2 rounded-xl bg-zinc-50 p-3">
          {pickedTokens.length > 0 ? (
            pickedTokens.map((token) => (
              <span
                key={`picked-${token}`}
                className="rounded-lg bg-white px-2 py-1 text-sm text-zinc-700"
              >
                {token}
              </span>
            ))
          ) : (
            <span className="text-sm text-zinc-400">Выберите слова в правильном порядке</span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {lesson.orderQuestion.tokens.map((token) => {
            const disabled = pickedTokens.includes(token);
            return (
              <button
                key={token}
                type="button"
                disabled={disabled}
                onClick={() => setPickedTokens((prev) => [...prev, token])}
                className={`rounded-xl px-3 py-2 text-sm transition ${
                  disabled
                    ? "cursor-not-allowed bg-zinc-100 text-zinc-400"
                    : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300"
                }`}
              >
                {token}
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button
            variant="neutral"
            className="rounded-xl"
            onClick={() => setPickedTokens([])}
          >
            Сбросить
          </Button>
          <Button
            variant={isOrderCorrect ? "success" : "primary"}
            className="rounded-xl"
            onClick={() => saveOrderingResult(lesson.id, isOrderCorrect)}
          >
            {isOrderCorrect ? "Верно!" : "Проверить"}
          </Button>
        </div>
      </Card>

      <Button className="w-full" onClick={() => markLessonRead(lesson.id)}>
        Отметить как прочитано
      </Button>
      {progress?.read ? (
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-emerald-600">
          Урок отмечен как прочитанный
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        {prevLesson ? (
          <Link to={`/reading/${prevLesson.id}`}>
            <Button variant="neutral" className="w-full rounded-xl">
              ← Назад
            </Button>
          </Link>
        ) : (
          <Button variant="neutral" className="w-full rounded-xl opacity-40" disabled>
            ← Назад
          </Button>
        )}
        {nextLesson ? (
          <Link to={`/reading/${nextLesson.id}`}>
            <Button variant="neutral" className="w-full rounded-xl">
              Вперёд →
            </Button>
          </Link>
        ) : (
          <Button variant="neutral" className="w-full rounded-xl opacity-40" disabled>
            Вперёд →
          </Button>
        )}
      </div>
    </div>
  );
}
