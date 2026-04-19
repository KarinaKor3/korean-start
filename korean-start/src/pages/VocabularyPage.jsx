import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import vocabulary from "../data/vocabulary.json";
import { THEME_META } from "../constants/themes";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";

export function VocabularyPage() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("all");
  const [searchParams] = useSearchParams();
  const themeFilter = searchParams.get("theme");
  const knownWordIds = useProgressStore((state) => state.knownWordIds);
  const favoriteWordIds = useProgressStore((state) => state.favoriteWordIds);
  const toggleFavorite = useProgressStore((state) => state.toggleFavorite);

  const filteredWords = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const list = vocabulary.filter((word) => {
      if (themeFilter && word.theme !== themeFilter) return false;
      if (mode === "favorites" && !favoriteWordIds[word.id]) return false;
      if (!normalizedQuery) return true;
      return [word.korean, word.translation].join(" ").toLowerCase().includes(normalizedQuery);
    });

    return list.sort((a, b) => {
      const af = favoriteWordIds[a.id] ? 1 : 0;
      const bf = favoriteWordIds[b.id] ? 1 : 0;
      return bf - af;
    });
  }, [favoriteWordIds, mode, query, themeFilter]);

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <h1 className="text-2xl font-semibold text-ink">Словарь</h1>
        <p className="text-sm text-zinc-500">Ищите слова и добавляйте важные в избранное.</p>
        {themeFilter ? (
          <p className="text-xs uppercase tracking-wide text-zinc-400">
            Фильтр: {THEME_META[themeFilter]?.title || themeFilter}
          </p>
        ) : null}
      </header>

      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск: 안녕하세요, спасибо, вода..."
        className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-accent transition focus:ring-2"
      />

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setMode("all")}
          className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            mode === "all"
              ? "bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-white shadow-lg"
              : "bg-white text-zinc-600 shadow"
          }`}
        >
          Все слова
        </button>
        <button
          type="button"
          onClick={() => setMode("favorites")}
          className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            mode === "favorites"
              ? "bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-white shadow-lg"
              : "bg-white text-zinc-600 shadow"
          }`}
        >
          Избранное
        </button>
      </div>

      <div className="space-y-3">
        {filteredWords.length === 0 ? (
          <Card>
            <p className="text-sm text-zinc-500">
              {mode === "favorites"
                ? "Пока нет избранных слов. Нажмите ☆ рядом со словом."
                : "Ничего не найдено по вашему запросу."}
            </p>
          </Card>
        ) : null}
        {filteredWords.map((word) => (
          <Card key={word.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-2xl font-semibold text-ink">{word.korean}</p>
                {word.transcription ? (
                  <p className="mt-1 text-sm text-gray-500">{word.transcription}</p>
                ) : null}
                <p className="mt-2 text-sm text-zinc-700">{word.translation}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-zinc-400">
                  {THEME_META[word.theme]?.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(word.id)}
                className={`rounded-xl px-3 py-2 text-sm transition ${
                  favoriteWordIds[word.id]
                    ? "bg-amber-100 text-amber-600"
                    : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                }`}
              >
                {favoriteWordIds[word.id] ? "★" : "☆"}
              </button>
            </div>
            {knownWordIds[word.id] ? (
              <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                Выучено
              </span>
            ) : null}
          </Card>
        ))}
      </div>
    </div>
  );
}
