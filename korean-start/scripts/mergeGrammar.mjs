import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { newTopics } from "./grammarNewTopics.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const grammarPath = path.join(__dirname, "../src/data/grammar.json");

const existing = JSON.parse(fs.readFileSync(grammarPath, "utf8"));

const eIdx = existing.findIndex((t) => t.id === "topic-particle-e");
if (eIdx >= 0 && !existing[eIdx].importantDifference) {
  existing[eIdx].theory =
    "에 ставится с направлениями и статичным местом. С глаголами движения: 학교에 가요. С глаголами состояния/нахождения: 집에 있어요. Со временем события: 월요일에 공부해요.";
  existing[eIdx].importantDifference = {
    title: "Важные замечания: 에 и время",
    points: [
      "Место / направление: куда идём, где находимся — 집에 있어요, 학교에 가요.",
      "Время события: когда что-то происходит — 아침에, 월요일에.",
      "Для места действия (где делают действие) чаще используется 에서, а не 에."
    ],
    compare: [
      { korean: "학교에 가요.", translation: "Иду в школу (направление)." },
      { korean: "월요일에 가요.", translation: "Иду в понедельник (время события)." }
    ]
  };
}

const seen = new Set(existing.map((t) => t.id));
const toAppend = [];
for (const t of newTopics) {
  if (seen.has(t.id)) {
    console.warn("Пропуск (уже в grammar.json):", t.id);
    continue;
  }
  seen.add(t.id);
  toAppend.push(t);
}

const merged = [...existing, ...toAppend];
fs.writeFileSync(grammarPath, JSON.stringify(merged, null, 2), "utf8");
console.log("Grammar topics:", merged.length);
