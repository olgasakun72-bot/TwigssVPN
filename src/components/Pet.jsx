import { useState } from "react";
import { Section, SectionHead } from "./ui.jsx";
import { Twigs, useBlink } from "./Twigs.jsx";

/**
 * Фразы трёх тонов. Набор честный: ни одна реплика не обещает того,
 * чего программа не делает.
 */
const LINES = {
  calm: [
    "Прокси слушает 127.0.0.1:1080. Я просто сижу рядом.",
    "Если сайт не открылся — попробуйте другую стратегию. Не все блокировки одинаковые.",
    "Всё локально. Я даже не знаю, куда вы ходите, и меня это устраивает.",
    "Свернул окно? Я останусь здесь, на рабочем столе. Молча.",
    "Сейчас у меня нет доступа в интернет. Мне он не нужен.",
  ],
  sarcastic: [
    "Да, я снова смотрю, как вы открываете одни и те же три сайта.",
    "Вы прочитали FAQ? Нет? Ну ладно, я подожду.",
    "DPI обойдён. Пожалуйста, не надо лайкать.",
    "Меня нарисовали в SVG, чтобы весил меньше. Личная драма.",
    "Ollama подключена? Тогда я умнее. Или только разговорчивее.",
  ],
  ollama: [
    "Подключён к локальной модели: 127.0.0.1:11434. Интернет мне не нужен.",
    "Ответы приходят с вашего же ПК. Я ничего не отправляю наружу.",
    "Модель отвечает медленнее меня. Зато знает больше слов.",
    "Если Ollama не запущена — я просто молчу. Без ошибок и паники.",
  ],
};

const TONES = [
  { id: "calm", label: "Спокойно" },
  { id: "sarcastic", label: "Сарказм" },
  { id: "ollama", label: "Ollama" },
];

const DOES_NOT = [
  "Не отправляет статистику на наши серверы",
  "Не читает переписку и не делает скриншоты",
  "Молчит, если модель Ollama не подключена",
];

export default function Pet() {
  const [tone, setTone] = useState("calm");
  const [index, setIndex] = useState(0);
  const [mood, setMood] = useState("idle");
  const [fed, setFed] = useState(false);
  const blink = useBlink();

  const line = LINES[tone][index % LINES[tone].length];
  const count = LINES[tone].length;

  const poke = () => {
    setIndex((i) => i + 1);
    setMood("pat");
    setTimeout(() => setMood("idle"), 900);
  };

  const feed = () => {
    setFed(true);
    setMood("feed");
    setTimeout(() => {
      setMood("idle");
      setFed(false);
    }, 1400);
  };

  return (
    <Section id="twigs" className="pb-16 sm:pb-24">
      <SectionHead
        eyebrow="Питомец Твигс"
        title="Маленький питомец, который живёт на рабочем столе"
        note="Пока программа свёрнута, на экране живёт маленький питомец. Его можно покормить, погладить или подключить к локальной нейросети через Ollama, чтобы поболтать."
      />

      <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        {/* интерактив */}
        <div className="card flex flex-col overflow-hidden sm:flex-row">
          {/* сцена с питомцем */}
          <div className="relative flex flex-col items-center justify-center gap-4 border-b border-line bg-[#14161a] px-6 py-5 sm:w-[205px] sm:shrink-0 sm:border-b-0 sm:border-r">
            <Twigs size={112} mood={mood} blink={blink} />
            <div className="text-center">
              <p className="text-[13px] text-text">Твигс</p>
              <p className="mono mt-0.5 text-[10.5px] text-dim">
                {fed ? "жуёт" : mood === "pat" ? "доволен" : "на связи"}
              </p>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`size-[4px] rounded-full ${
                    mood !== "idle" && i === 1 ? "bg-accent" : "bg-[#333840]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* диалог */}
          <div className="flex min-h-[236px] flex-1 flex-col justify-between p-5">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTone(t.id);
                    setIndex(0);
                  }}
                  aria-pressed={tone === t.id}
                  className={`rounded-md border px-2.5 py-1 text-[11.5px] transition-colors ${
                    tone === t.id
                      ? "border-accent/40 bg-accent/[0.07] text-accent"
                      : "border-line text-muted hover:border-[#3a3e48] hover:text-text"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div
              key={`${tone}-${index}`}
              className="flex-1 rounded-lg border border-line bg-[#14161a] px-4 py-3.5"
              aria-live="polite"
            >
              <div className="mono mb-1.5 text-[10.5px] uppercase tracking-[0.12em] text-dim">
                Твигс · {tone === "calm" ? "спокойно" : tone === "sarcastic" ? "сарказм" : "ollama"}
              </div>
              <p className="text-[14px] leading-[1.6] text-text">{line}</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={poke}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-medium text-[#0b1411] transition-colors hover:bg-[#4ade9f]"
                >
                  Погладить
                </button>
                <button
                  type="button"
                  onClick={feed}
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-[13px] text-muted transition-colors hover:border-[#3a3e48] hover:text-text"
                >
                  Покормить
                </button>
              </div>
              <span className="mono text-[11px] text-dim">
                {String((index % count) + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* приватность */}
        <div className="card flex flex-col p-5">
          <h3 className="text-[14.5px] font-medium text-text">
            Слежка за окнами выключена по умолчанию
          </h3>
          <p className="mt-2 text-[13px] leading-[1.65] text-muted">
            Если её включить, данные идут только в вашу локальную модель на этом же
            ПК. Никаких облаков и аккаунтов.
          </p>

          <div className="mt-4 flex items-center justify-between rounded-lg border border-line bg-[#14161a] px-3 py-2.5">
            <span className="text-[12.5px] text-muted">Отслеживание окон</span>
            <span className="mono flex items-center gap-1.5 rounded border border-line px-2 py-0.5 text-[10.5px] text-dim">
              <span className="size-[5px] rounded-full bg-[#4b5058]" />
              выкл
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-lg border border-line bg-[#14161a] px-3 py-2.5">
            <span className="text-[12.5px] text-muted">Локальная модель</span>
            <span className="mono text-[10.5px] text-dim">ollama · не подключена</span>
          </div>

          <div className="mt-auto pt-5">
            <p className="mono text-[10.5px] uppercase tracking-[0.12em] text-dim">
              Чего он не делает
            </p>
            <ul className="mt-2.5 space-y-2">
              {DOES_NOT.map((t) => (
                <li key={t} className="flex gap-2.5 text-[12.5px] leading-[1.55] text-muted">
                  <span className="mt-[7px] inline-block size-[3px] shrink-0 rounded-full bg-[#4b5058]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
