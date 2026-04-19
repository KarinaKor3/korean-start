import { Link } from "react-router-dom";
import grammarTopics from "../data/grammar.json";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";

export function GrammarPage() {
  const grammarProgress = useProgressStore((state) => state.grammarProgress);

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <h1 className="text-2xl font-semibold text-ink">Грамматика</h1>
        <p className="text-sm text-zinc-500">
          Короткие объяснения + мини-тесты с мгновенной проверкой.
        </p>
      </header>

      <section className="space-y-3">
        {grammarTopics.map((topic) => {
          const progress = grammarProgress[topic.id];
          return (
            <Link key={topic.id} to={`/grammar/${topic.id}`}>
              <Card className="transition hover:-translate-y-0.5">
                <h2 className="text-base font-semibold text-ink">{topic.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{topic.shortDescription}</p>
                {progress?.completed ? (
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-emerald-600">
                    Пройдено: {progress.score}/{progress.total}
                  </p>
                ) : (
                  <p className="mt-3 text-xs uppercase tracking-wide text-zinc-400">
                    Не пройдено
                  </p>
                )}
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
