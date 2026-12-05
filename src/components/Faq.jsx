import { useState } from "react";
import { Section, SectionHead } from "./ui.jsx";
import { ChevronIcon } from "./Icons.jsx";

const FAQ = [
  {
    q: "Это уже VPN?",
    a: "Пока нет. IP-адрес остаётся вашим, программа помогает только с DPI-фильтрацией. Шифрования трафика тоже нет: провайдер видит тот же трафик, что и раньше — просто не может его так же уверенно распознать и порезать.",
  },
  {
    q: "Почему Windows ругается на файл?",
    a: "У нас пока нет бюджета на платную цифровую подпись, поэтому система предупреждает о неизвестном издателе. Это ожидаемо для маленького открытого проекта. Хеши и исходники лежат на GitHub — можно собрать exe самому и сравнить.",
  },
  {
    q: "Почему не работают все сайты?",
    a: "Провайдеры блокируют трафик по-разному: где-то по SNI, где-то по IP, где-то целиком по протоколу. Пробуйте разные стратегии в настройках, но 100% гарантии обхода мы не даём — и никто честно дать не может.",
  },
  {
    q: "Он замедляет интернет?",
    a: "Немного добавляет задержку на установке соединения, потому что первые пакеты приходится резать. Скорость дальше идёт напрямую — трафик не пересылается через серверы, их просто нет.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" className="pb-16 sm:pb-24">
      <SectionHead eyebrow="FAQ" title="Короткие ответы на неудобные вопросы" />

      <div className="card divide-y divide-line overflow-hidden">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-[#1b1e24] sm:px-5"
                >
                  <span className="text-[14px] text-text">{item.q}</span>
                  <ChevronIcon
                    size={15}
                    className={`shrink-0 text-dim transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>
              <div
                id={`faq-panel-${i}`}
                hidden={!isOpen}
                className="px-4 pb-4 sm:px-5"
              >
                <p className="max-w-[62ch] text-[13.5px] leading-[1.7] text-muted">
                  {item.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
