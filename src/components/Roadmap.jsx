import { Section, SectionHead } from "./ui.jsx";
import { LinuxIcon, AppleIcon, AndroidIcon, WindowsIcon, CheckIcon } from "./Icons.jsx";

const STEPS = [
  {
    tag: "Сейчас",
    version: "v0.x",
    state: "live",
    title: "Бесплатный локальный DPI-прокси",
    items: [
      "Десктопное приложение для Windows",
      "Тестовые сборки под Linux, macOS и Android",
    ],
    platforms: ["windows", "linux", "apple", "android"],
  },
  {
    tag: "Дальше",
    version: "v1.x",
    state: "next",
    title: "Включение в один клик для всей системы",
    items: [
      "Без ручной настройки браузера и прокси",
      "Нормальный режим на Android",
    ],
    platforms: [],
  },
  {
    tag: "В будущем",
    version: "—",
    state: "later",
    title: "Свои VPN-серверы",
    items: ["Шифрование всего трафика", "Смена IP-адреса"],
    platforms: [],
  },
];

const ICONS = { windows: WindowsIcon, linux: LinuxIcon, apple: AppleIcon, android: AndroidIcon };

function State({ state, version }) {
  if (state === "live") {
    return (
      <span className="mono inline-flex items-center gap-1.5 rounded border border-accent/30 bg-accent/[0.07] px-2 py-[3px] text-[10.5px] text-accent">
        <span className="size-[5px] rounded-full bg-accent" /> доступно
      </span>
    );
  }
  if (state === "next") {
    return (
      <span className="mono rounded border border-line px-2 py-[3px] text-[10.5px] text-muted">
        {version} · в работе
      </span>
    );
  }
  return (
    <span className="mono rounded border border-line px-2 py-[3px] text-[10.5px] text-dim">
      план
    </span>
  );
}

export default function Roadmap() {
  return (
    <Section id="plans" className="pb-16 sm:pb-24">
      <SectionHead
        eyebrow="Roadmap"
        title="Куда движется проект"
        note="Три шага. Без дат, потому что это один разработчик и бесплатная бета — даты были бы враньём."
      />

      <div className="space-y-3">
        {STEPS.map((step, i) => (
          <div
            key={step.tag}
            className={`card grid gap-4 p-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6 sm:p-6 ${
              step.state === "live" ? "sm:border-accent/22 sm:bg-[linear-gradient(180deg,rgba(52,211,153,0.045),rgba(24,26,31,0))]" : "bg-[#16181d]"
            }`}
          >
            <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-start sm:justify-start">
              <div>
                <div className="mono text-[11px] uppercase tracking-[0.14em] text-dim">
                  0{i + 1}
                </div>
                <div className="mt-1 text-[14px] font-medium text-text">{step.tag}</div>
                {step.version !== "—" && (
                  <div className="mono mt-0.5 text-[11.5px] text-dim">{step.version}</div>
                )}
              </div>
              <State state={step.state} version={step.version} />
            </div>

            <div>
              <h3 className="text-[15.5px] font-medium leading-snug text-text">
                {step.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {step.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-muted">
                    <CheckIcon
                      size={13}
                      className={`mt-[3px] shrink-0 ${
                        step.state === "live" ? "text-accent" : "text-[#4b5058]"
                      }`}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {step.platforms.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {step.platforms.map((p) => {
                    const Icon = ICONS[p];
                    const isWin = p === "windows";
                    const caption =
                      p === "windows" ? "стабильно" : p === "apple" ? "macOS · тест" : `${p[0].toUpperCase()}${p.slice(1)} · тест`;
                    return (
                      <span
                        key={p}
                        className={`inline-flex items-center gap-1.5 rounded border px-2 py-[3px] text-[10.5px] ${
                          isWin
                            ? "border-line bg-[#14161a] text-text"
                            : "border-line/70 border-dashed bg-transparent text-dim"
                        }`}
                      >
                        <Icon size={11} />
                        {caption}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
