import { site } from "../config.js";
import { Mark } from "./ui.jsx";
import { GithubIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-9 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark size={22} />
              <span className="mono text-[15px] text-text">Tw1gss</span>
              <span className="mono text-[11px] text-dim">beta</span>
            </div>
            <p className="mt-2 max-w-[34ch] text-[12.5px] leading-relaxed text-dim">
              Локальный обход DPI. Бесплатно, пока проект маленький.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 sm:justify-items-end">
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-text"
            >
              <GithubIcon size={13} /> GitHub
            </a>
            <a
              href={site.releases}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] text-muted transition-colors hover:text-text"
            >
              Releases
            </a>
            <a
              href={`${site.repo}#readme`}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] text-muted transition-colors hover:text-text"
            >
              Документация
            </a>
            <a
              href="#faq"
              className="text-[12.5px] text-muted transition-colors hover:text-text"
            >
              FAQ
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#1f2228] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-dim">
            Created by <span className="text-muted">Poncho435</span> &amp;{" "}
            <span className="text-muted">Tw1gs</span>
          </p>
          <p className="mono text-[11px] text-dim">
            не VPN · без серверов · трафик не уходит третьим лицам
          </p>
        </div>
      </div>
    </footer>
  );
}
