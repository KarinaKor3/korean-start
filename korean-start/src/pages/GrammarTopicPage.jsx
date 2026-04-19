import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import grammarTopics from "../data/grammar.json";
import { useProgressStore } from "../store/useProgressStore";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export function GrammarTopicPage() {
  const { topicId = "" } = useParams();
  const saveGrammarResult = useProgressStore((state) => state.saveGrammarResult);
  const resetGrammarResult = useProgressStore((state) => state.resetGrammarResult);
  const grammarProgress = useProgressStore((state) => state.grammarProgress);

  const topic = useMemo(
    () => grammarTopics.find((item) => item.id === topicId),
    [topicId]
  );

  const [answers, setAnswers] = useState({});

  if (!topic) {
    return (
      <Card>
        <p className="text-zinc-600">Тема грамматики не найдена.</p>
        <Link to="/grammar" className="mt-3 inline-block text-accent">
          Вернуться к списку тем
        </Link>
      </Card>
    );
  }

  const totalQuestions = topic.quiz.length;
  const answeredQuestions = Object.keys(answers).length;
  const allAnswered = answeredQuestions === totalQuestions;
  const score = topic.quiz.reduce((sum, question) => {
    return answers[question.id] === question.correctAnswer ? sum + 1 : sum;
  }, 0);

  const savedResult = grammarProgress[topic.id];

  useEffect(() => {
    if (allAnswered) {
      saveGrammarResult(topic.id, score, totalQuestions);
    }
  }, [allAnswered, saveGrammarResult, score, topic.id, totalQuestions]);

  return (
    <div className="space-y-4">
      <header className="space-y-1 px-1">
        <p className="text-xs uppercase tracking-wide text-zinc-400">Грамматика</p>
        <h1 className="text-xl font-semibold text-ink">{topic.title}</h1>
      </header>

      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Теория</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{topic.theory}</p>
      </Card>

      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Примеры</h2>
        <ul className="mt-3 space-y-3">
          {topic.examples.map((example) => (
            <li key={example.korean} className="rounded-xl bg-white/80 p-3">
              <p className="text-base font-semibold text-ink">{example.korean}</p>
              {example.transcription ? (
                <p className="text-xs italic text-zinc-500">{example.transcription}</p>
              ) : null}
              <p className="text-sm text-zinc-600">{example.translation}</p>
            </li>
          ))}
        </ul>
      </Card>

      {topic.importantDifference ? (
        <Card>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
            {topic.importantDifference.title}
          </h2>
          <ul className="mt-2 space-y-2">
            {topic.importantDifference.points.map((point) => (
              <li key={point} className="text-sm text-zinc-700">
                - {point}
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-2">
            {topic.importantDifference.compare.map((item) => (
              <div key={item.korean} className="rounded-xl bg-white/70 p-3">
                <p className="text-sm font-semibold text-ink">{item.korean}</p>
                <p className="text-xs text-zinc-600">{item.translation}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <Card>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">Мини-тест</h2>
        <div className="mt-3 space-y-4">
          {topic.quiz.map((question, index) => (
            <div key={question.id} className="rounded-xl border border-white/30 bg-white/70 p-3">
              <p className="text-sm font-medium text-zinc-700">
                {index + 1}. {question.question}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                {question.options.map((option) => {
                  const isSelected = answers[question.id] === option;
                  const isCorrect = question.correctAnswer === option;
                  const showState = Boolean(answers[question.id]);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [question.id]: option }))
                      }
                      className={`rounded-xl px-3 py-2 text-left text-sm transition ${
                        showState && isCorrect
                          ? "bg-emerald-100 text-emerald-700"
                          : showState && isSelected && !isCorrect
                            ? "bg-rose-100 text-rose-700"
                            : isSelected
                              ? "bg-orange-100 text-orange-700"
                              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {Boolean(answers[question.id]) && question.displayHint ? (
                <p className="mt-2 text-xs text-zinc-500">{question.displayHint}</p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-4">
          <Button
            variant="danger"
            className="w-full"
            onClick={() => {
              setAnswers({});
              resetGrammarResult(topic.id);
            }}
          >
            Начать тест заново
          </Button>
        </div>

        {allAnswered ? (
          <p className="mt-3 text-sm font-semibold text-zinc-700">
            Результат: {score} из {totalQuestions}
          </p>
        ) : null}
        {!allAnswered && savedResult?.completed ? (
          <p className="mt-3 text-sm text-zinc-500">
            Последняя попытка: {savedResult.score}/{savedResult.total}
          </p>
        ) : null}
      </Card>

      <Link to="/grammar">
        <Button className="w-full">Вернуться к темам</Button>
      </Link>
    </div>
  );
}
