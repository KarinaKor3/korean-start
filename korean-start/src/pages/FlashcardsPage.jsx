import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import vocabulary from "../data/vocabulary.json";
import { THEME_META } from "../constants/themes";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export function FlashcardsPage() {
  const { categoryId = "" } = useParams();
  const markKnown = useProgressStore((state) => state.markKnown);
  const markForReview = useProgressStore((state) => state.markForReview);

  const words = useMemo(
    () => vocabulary.filter((word) => word.theme === categoryId),
    [categoryId]
  );
  const category = THEME_META[categoryId];

  const [index, setIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setIndex(0);
    setShowTranslation(false);
    setIsDone(false);
  }, [categoryId]);

  if (!category || words.length === 0) {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-ink">Категория не найдена</h2>
        <p className="mt-1 text-sm text-zinc-500">Проверьте адрес или вернитесь на главную.</p>
        <Link to="/" className="mt-4 block">
          <Button className="w-full">Вернуться к категориям</Button>
        </Link>
      </Card>
    );
  }

  if (isDone) {
    return (
      <Card className="text-center">
        <p className="text-sm font-medium text-accent">
          {category.emoji} {category.title}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-ink">
          Отлично! Вы изучили {words.length} слов
        </h2>
        <p className="mt-1 text-sm text-zinc-500">
          Можно повторить категорию или перейти к следующей теме.
        </p>
        <Link to="/" className="mt-4 block">
          <Button className="w-full">Вернуться к категориям</Button>
        </Link>
      </Card>
    );
  }

  const currentWord = words[index];

  const goNext = () => {
    if (index >= words.length - 1) return;
    setShowTranslation(false);
    setIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (index <= 0) return;
    setShowTranslation(false);
    setIndex((prev) => prev - 1);
  };

  const finishOrNext = () => {
    if (index >= words.length - 1) {
      setIsDone(true);
      return;
    }
    goNext();
  };

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <p className="text-sm font-medium text-accent">
          {category.emoji} {category.title}
        </p>
        <p className="text-sm text-zinc-500">
          Слово {index + 1} из {words.length}
        </p>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentWord.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Card
            className="min-h-[300px] cursor-pointer"
            onClick={() => setShowTranslation((prev) => !prev)}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="py-8 text-center">
                <p className="text-5xl font-bold text-ink">{currentWord.korean}</p>
                {currentWord.transcription ? (
                  <p className="mt-2 text-sm text-gray-400">{currentWord.transcription}</p>
                ) : null}
              </div>
              <div className="rounded-xl bg-zinc-50 p-4 text-center">
                <AnimatePresence mode="wait">
                  {showTranslation ? (
                    <motion.p
                      key="visible"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-base font-medium text-zinc-700"
                    >
                      {currentWord.translation}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm text-zinc-500"
                    >
                      Нажмите на карточку, чтобы показать перевод
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="danger"
          onClick={() => {
            markForReview(currentWord.id);
            finishOrNext();
          }}
        >
          Учить ещё
        </Button>
        <Button
          variant="success"
          onClick={() => {
            markKnown(currentWord.id);
            finishOrNext();
          }}
        >
          Знаю
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="neutral" className="rounded-xl" onClick={goPrev}>
          ← Назад
        </Button>
        <Button variant="neutral" className="rounded-xl" onClick={goNext}>
          Вперёд →
        </Button>
      </div>
    </div>
  );
}
