import { Link } from "react-router-dom";
import readingLessons from "../data/lessons.json";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";

export function LessonPage() {
  const readingProgress = useProgressStore((state) => state.readingProgress);

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <h1 className="text-2xl font-semibold text-ink">Чтение</h1>
        <p className="text-sm text-zinc-500">
          Мини-тексты на корейском с переводом, словарем и заданиями.
        </p>
      </header>

      <section className="space-y-3">
        {readingLessons.map((lesson) => {
          const progress = readingProgress[lesson.id];
          return (
            <Link to={`/reading/${lesson.id}`} key={lesson.id}>
              <Card className="transition hover:-translate-y-0.5">
                <h2 className="text-base font-semibold text-ink">{lesson.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{lesson.description}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-zinc-400">
                  {lesson.sentences.length} предложений
                </p>
                {progress?.read ? (
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
                    Прочитано
                  </p>
                ) : null}
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
