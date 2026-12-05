import { useState } from "react";
import { site } from "../config.js";
import { Twigs, useBlink } from "./Twigs.jsx";
import { CopyIcon, CheckIcon, ArrowIcon, WindowsIcon } from "./Icons.jsx";

const STRATEGIES = [
  { id: "split+split", label: "split_tcp + split_tls", hint: "по умолчанию" },
  { id: "split", label: "split_tcp", hint: "только TCP" },
  { id: "disorder", label: "disorder", hint: "перестановка" },
  { id: "oob", label: "oob", hint: "эксперим." },
];

/** Имитация окна программы: статус, адрес, стратегия и питомец. */
export function AppWindow() {
  const [running, setRunning] = useState(true);
  const [strategy, setStrategy] = useState("split+split");
  const [copied, setCopied] = useState(false);
  const blink = useBlink();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("127.0.0.1:1080");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard может быть недоступен — молча выходим */
    }
  };

  return (
    <div className="relative">
      <div className="card overflow-hidden shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)]">
        {/* заголовок окна */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="size-[9px] rounded-full bg-[#2f333c]" />
          <span className="size-[9px] rounded-full bg-[#2f333c]" />
          <span className="size-[9px] rounded-full bg-[#2f333c]" />
          <span className="mono ml-2 text-[11.5px] text-dim">tw1gss — v0.4.2</span>
          <span className="mono ml-auto hidden text-[11px] text-dim sm:block">Windows</span>
        </div>

        <div className="p-4 sm:p-5">
          {/* статус */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-2 items-center justify-center">
                <span
                  className={`size-2 rounded-full transition-colors ${
                    running ? "bg-accent" : "bg-[#4b5058]"
                  }`}
                />
              </span>
              <span className="text-[13.5px] text-text">
                {running ? "Прокси запущен" : "Прокси остановлен"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRunning((v) => !v)}
              className="mono rounded-md border border-line px-2.5 py-1 text-[11.5px] text-muted transition-colors hover:border-[#3a3e48] hover:text-text"
            >
              {running ? "стоп" : "старт"}
            </button>
          </div>

          {/* адрес */}
          <button
            type="button"
            onClick={copy}
            className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-[#14161a] px-3 py-2.5 text-left transition-colors hover:border-[#343841]"
            title="Скопировать адрес"
          >
            <span className="mono text-[13px] text-text">127.0.0.1:1080</span>
            <span className="flex items-center gap-1.5 text-dim">
              {copied ? <CheckIcon size={13} className="text-accent" /> : <CopyIcon size={13} />}
              <span className="text-[10.5px]">{copied ? "скопировано" : "SOCKS5"}</span>
            </span>
          </button>

          {/* стратегия */}
          <div className="mt-4">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="mono text-[10.5px] uppercase tracking-[0.12em] text-dim">
                Стратегия
              </span>
              <span className="mono text-[10.5px] text-dim">
                {STRATEGIES.find((s) => s.id === strategy)?.hint}
              </span>
            </div>
            <div className="space-y-1.5">
              {STRATEGIES.map((s) => {
                const active = s.id === strategy;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStrategy(s.id)}
                    className={`mono flex w-full items-center gap-2.5 rounded-md border px-2.5 py-[7px] text-left text-[12px] transition-colors ${
                      active
                        ? "border-accent/35 bg-accent/[0.06] text-text"
                        : "border-transparent bg-[#14161a] text-muted hover:border-line"
                    }`}
                  >
                    <span
                      className={`inline-block size-[5px] rounded-full ${
                        active ? "bg-accent" : "bg-[#3c414a]"
                      }`}
                    />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* питомец */}
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-dashed border-line px-3 py-2.5">
            <div className="grid size-11 place-items-center rounded-md bg-[#14161a]">
              <Twigs size={38} mood={running ? "idle" : "idle"} blink={blink || !running} />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] text-text">Твигс рядом</p>
              <p className="truncate text-[11.5px] text-dim">
                {running ? "Скучает. Погладьте, если что." : "Спит, пока прокси выключен."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href={site.download}
        target="_blank"
        rel="noreferrer"
        className="mono mt-3 flex items-center justify-between rounded-lg px-1 text-[11px] text-dim transition-colors hover:text-muted"
      >
        <span className="inline-flex items-center gap-1.5">
          <WindowsIcon size={11} /> tw1gss-0.4.2-win64.zip
        </span>
        <span className="inline-flex items-center gap-1">
          14 МБ <ArrowIcon size={12} />
        </span>
      </a>
    </div>
  );
}

export default AppWindow;
