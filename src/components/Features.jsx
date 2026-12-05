import { Section, SectionHead } from "./ui.jsx";

function Core() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="15" height="15" rx="3" />
      <path d="M7 10h6M10 7v6" />
    </svg>
  );
}

function Split() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h4M11 10h6" />
      <path d="M7 7h2.5M7 13h2.5" />
      <path d="m12.5 7 2.5 3-2.5 3" opacity="0.55" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 2.5 16 4.7v5.1c0 3.4-2.4 6.4-6 7.7-3.6-1.3-6-4.3-6-7.7V4.7L10 2.5Z" />
      <path d="m7.6 9.7 1.7 1.7 3.2-3.4" />
    </svg>
  );
}

function Feather() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.5 3.5c-3 0-8.5 1-10.5 6.5L4 16l1.5.4 1.2-3.4" />
      <path d="M7 13c4-1 7-4.5 9.5-9.5" opacity="0.5" />
      <path d="M11 7.5 15 5" opacity="0.5" />
    </svg>
  );
}

const CARDS = [
  {
    icon: Core,
    title: "Своё ядро",
    text: "Работает само по себе: отдельный ciadpi.exe качать и прописывать аргументы не нужно. Сейчас ядро доделывается.",
  },
  {
    icon: Split,
    title: "Несколько режимов",
    text: "Умеет делить TCP-пакеты и TLS ClientHello. Если стратегия не сработала — переключите в настройках.",
  },
  {
    icon: Shield,
    title: "Ничего не собирает",
    text: "Весь трафик крутится локально. Сайты, IP и DNS-запросы никуда не пишутся — ни к нам, ни к аналитике.",
  },
  {
    icon: Feather,
    title: "Лёгкий вес",
    text: "Соберём один exe: запуск сразу, без установки библиотек, Python и правки реестра.",
  },
];

const FLOW = [
  { label: "Браузер", hint: "SOCKS5" },
  { label: "127.0.0.1:1080", hint: "Tw1gss" },
  { label: "split / split_tls", hint: "ядро" },
  { label: "Сайт", hint: "напрямую" },
];

export default function Features() {
  return (
    <Section id="how" className="pb-16 sm:pb-24">
      <SectionHead
        eyebrow="Как работает"
        title="Что умеет сейчас"
        note="Без магии: программа сидит между браузером и сайтом, режет первые пакеты так, чтобы DPI не понял, куда вы идёте. Серверов и шифрования здесь пока нет."
      />

      {/* схема */}
      <div className="card mb-6 px-4 py-4 sm:px-5">
        <div className="mono mb-3 text-[10.5px] uppercase tracking-[0.14em] text-dim">
          Путь запроса
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
          {FLOW.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="rounded-md border border-line bg-[#14161a] px-2.5 py-1.5">
                <span className={`text-[12.5px] ${i === 1 ? "mono text-accent" : "text-text"}`}>
                  {step.label}
                </span>
                <span className="ml-2 text-[10.5px] text-dim">{step.hint}</span>
              </div>
              {i < FLOW.length - 1 && (
                <svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true" className="text-[#3a3e46]">
                  <path d="M0 4h14m0 0-3.2-3.2M14 4 10.8 7.2" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {CARDS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-5 transition-colors hover:border-[#343841]">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-md border border-line bg-[#14161a] text-accent">
                <Icon />
              </span>
              <div>
                <h3 className="text-[15px] font-medium text-text">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
