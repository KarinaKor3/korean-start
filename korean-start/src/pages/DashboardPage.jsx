import { Link } from "react-router-dom";
import vocabulary from "../data/vocabulary.json";
import { THEME_META } from "../constants/themes";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";

export function DashboardPage() {
  const knownWordIds = useProgressStore((state) => state.knownWordIds);
  const knownCount = Object.keys(knownWordIds).length;
  const totalWords = vocabulary.length;
  const progress = Math.round((knownCount / totalWords) * 100);

  const themes = Object.values(THEME_META).map((theme) => ({
    ...theme,
    wordsCount: vocabulary.filter((word) => word.theme === theme.id).length
  }));

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <p className="text-sm font-medium text-accent">안녕하세요!</p>
        <h1 className="text-2xl font-semibold text-ink">Категории слов</h1>
        <p className="text-sm text-zinc-500">
          Изучено {knownCount} из {totalWords} слов
        </p>
      </header>

      <Card>
        <div className="mb-2 flex items-center justify-between text-sm text-zinc-500">
          <span>Текущий прогресс</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {themes.map((theme) => (
          <Link to={`/flashcards/${theme.id}`} key={theme.id}>
            <Card className="h-full transition hover:-translate-y-0.5">
              <p className="text-2xl">{theme.emoji}</p>
              <h2 className="mt-2 text-base font-semibold text-ink">{theme.title}</h2>
              <p className="mt-1 text-sm text-zinc-500">{theme.subtitle}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-zinc-400">
                {theme.wordsCount} слов
              </p>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
