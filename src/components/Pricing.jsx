import { useId, useRef, useState } from "react";
import { site } from "../config.js";
import { Section, SectionHead, ButtonPrimary, Eyebrow } from "./ui.jsx";
import { CheckIcon, DownloadIcon, ArrowIcon, GithubIcon } from "./Icons.jsx";

const FREE = [
  "Локальный обход DPI (Windows)",
  "Свой SOCKS5-порт, по умолчанию 127.0.0.1:1080",
  "Питомец Твигс на рабочем столе",
  "Подключение своей модели Ollama",
  "Стратегии: split_tcp, split_tls, disorder, oob",
];

const PRO = [
  "Зарубежные серверы, начнём с одной страны",
  "Скрытие IP и шифрование трафика",
  "Один аккаунт на ПК и телефон",
  "Приложение без ручной настройки браузера",
];

function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | done | error
  const formRef = useRef(null);
  const inputId = useId();

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    const looksLikeTg = /^@?[a-zA-Z0-9_]{4,32}$/.test(value);
    if (!looksLikeEmail && !looksLikeTg) {
      setState("error");
      return;
    }
    // Бэкенда пока нет: заявка остаётся локально, честно показываем это.
    try {
      const prev = JSON.parse(localStorage.getItem("tw1gss:waitlist") || "[]");
      localStorage.setItem("tw1gss:waitlist", JSON.stringify([...prev, value]));
    } catch {
      /* приватный режим — не страшно */
    }
    setState("done");
  };

  return (
    <div className="mt-5">
      {state !== "done" ? (
        <form onSubmit={submit} ref={formRef} noValidate>
          <label htmlFor={inputId} className="mono mt-3 mb-1.5 block text-[10.5px] uppercase tracking-[0.1em] text-dim">
            Почта или ник в Telegram
          </label>
          <div className="flex gap-2">
            <input
              id={inputId}
              type="text"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === "error") setState("idle");
              }}
              placeholder="you@example.com / @nick"
              aria-invalid={state === "error"}
              className={`min-w-0 flex-1 rounded-lg border bg-[#14161a] px-3 py-2 text-[13px] text-text placeholder:text-[#5a5f68] focus:outline-none ${
                state === "error"
                  ? "border-[#7a4a4a]"
                  : "border-line focus:border-[#3f6f5d]"
              }`}
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-[#1c1f25] px-3 py-2 text-[12.5px] text-text transition-colors hover:border-[#3a3e48]"
            >
              Записать
              <ArrowIcon size={13} className="text-dim" />
            </button>
          </div>
          <p className={`mt-2 text-[11.5px] ${state === "error" ? "text-[#d98b8b]" : "text-dim"}`}>
            {state === "error"
              ? "Не похоже ни на почту, ни на ник. Пример: you@example.com или @nickname."
              : "Пока без подписок и подтверждений: напишем один раз, когда будет что показать."}
          </p>
        </form>
      ) : (
        <div className="rounded-lg border border-accent/30 bg-accent/[0.06] px-3 py-3">
          <p className="flex items-center gap-2 text-[13px] text-text">
            <CheckIcon size={14} className="text-accent" />
            Записали: <span className="mono text-accent">{email.trim()}</span>
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
            Серверной части для рассылки пока нет, поэтому заявка сохранена только
            в вашем браузере. Релизы и прогресс всё это время лежат на GitHub.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Pricing() {
  return (
    <Section id="pricing" className="pb-16 sm:pb-24">
      <SectionHead
        eyebrow="Тарифы"
        title="Сейчас бесплатно. VPN Pro — когда появятся серверы"
        note="Платить пока не за что: серверов нет, данные никуда не уходят. Платный тариф появится вместе с серверами, а не раньше."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {/* Free */}
        <div className="card relative flex flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-medium text-text">Бесплатно</h3>
              <p className="mono mt-1 text-[11px] uppercase tracking-[0.1em] text-dim">
                сейчас
              </p>
            </div>
            <span className="mono rounded border border-accent/30 bg-accent/[0.07] px-2 py-[3px] text-[10.5px] text-accent">
              доступно
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-[2rem] font-semibold tracking-tight text-text">0 ₽</span>
            <span className="text-[12.5px] text-dim">навсегда для беты</span>
          </div>

          <ul className="mt-5 space-y-2.5">
            {FREE.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-muted">
                <CheckIcon size={13} className="mt-[3px] shrink-0 text-accent" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 pt-1">
            <ButtonPrimary href={site.download} className="w-full py-2.5">
              <DownloadIcon size={15} />
              Скачать
            </ButtonPrimary>
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-[13px] text-muted transition-colors hover:border-[#3a3e48] hover:text-text"
            >
              <GithubIcon size={14} />
              Исходный код
            </a>
          </div>
        </div>

        {/* Pro */}
        <div className="card flex flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-medium text-text">
                VPN Pro
                <span className="mono ml-2 align-middle text-[10.5px] font-normal uppercase tracking-[0.1em] text-dim">
                  скоро
                </span>
              </h3>
              <p className="mono mt-1 text-[11px] uppercase tracking-[0.1em] text-dim">
                подписка · ещё нет
              </p>
            </div>
            <span className="mono rounded border border-line px-2 py-[3px] text-[10.5px] text-dim">
              без цены
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-[1.55rem] font-semibold tracking-tight text-muted">
              В разработке
            </span>
          </div>

          <ul className="mt-5 space-y-2.5">
            {PRO.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-muted">
                <span className="mt-[7px] inline-block size-[3px] shrink-0 rounded-full bg-[#4b5058]" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-1">
            <Eyebrow className="mb-0 mt-4">Узнать о запуске</Eyebrow>
            <Waitlist />
          </div>
        </div>
      </div>

      <p className="mono mt-4 text-[11.5px] leading-relaxed text-dim">
        Никаких скрытых списаний и автосписаний. Если появится подписка — сначала
        будет тестовый период и возможность уйти.
      </p>
    </Section>
  );
}
