import { site } from "../config.js";
import { AppWindow } from "./AppWindow.jsx";
import { DownloadButton, Section } from "./ui.jsx";
import { GithubIcon } from "./Icons.jsx";

export default function Hero() {
  return (
    <Section id="top" className="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12 xl:gap-14">
        <div className="min-w-0 lg:pt-3">
          <p className="mono inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[11px] text-muted">
            <span className="size-[5px] rounded-full bg-accent" />
            Ранняя разработка · Windows
          </p>

          <h1 className="mt-5 text-[2rem] font-semibold leading-[1.13] tracking-[-0.02em] text-text sm:text-[2.6rem] lg:text-[2.3rem] xl:text-[2.85rem]">
            Локальный обход DPI для Windows.{" "}
            <span className="text-[#b6bac1]">Без лишних программ и серверов.</span>
          </h1>

          <p className="mt-5 max-w-[34rem] text-[15px] leading-[1.7] text-muted sm:text-[16px]">
            Tw1gss запускает SOCKS5-прокси прямо на вашем ПК и меняет параметры
            TCP/TLS. Пока это бесплатный проект без серверов, позже добавим
            полноценный VPN.
          </p>

          <div className="mt-7 flex flex-col items-start gap-3">
            <DownloadButton className="w-full px-5 py-3 sm:w-auto" />
            <p className="text-[12px] leading-relaxed text-dim">
              Публичных сборок пока нет. Как только появится первый установщик —
              кнопка станет активной, а архив будет лежать в GitHub Releases.
            </p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-dim">
              <span>Бесплатно</span>
              <span className="text-[#3a3e46]">•</span>
              <span>Исходный код открыт</span>
              <span className="text-[#3a3e46]">•</span>
              <span>Python не нужен</span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              className="mono inline-flex items-center gap-2 text-[12px] text-dim transition-colors hover:text-muted"
            >
              <GithubIcon size={13} />
              Исходный код на GitHub
            </a>
            <span className="mono text-[12px] text-dim">Windows 10 / 11 · x64</span>
          </div>
        </div>

        <div className="min-w-0">
          <AppWindow />
        </div>
      </div>
    </Section>
  );
}
