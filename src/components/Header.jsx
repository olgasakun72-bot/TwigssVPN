import { useEffect, useState } from "react";
import { nav, site } from "../config.js";
import { GithubIcon, DownloadIcon } from "./Icons.jsx";
import { Logo } from "./ui.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled ? "border-line bg-[#111215]/92 backdrop-blur-md" : "border-transparent bg-ink/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[62px] w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] text-muted transition-colors hover:text-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.repo}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg px-2.5 py-2 text-[13.5px] text-muted transition-colors hover:text-text sm:inline-flex"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <a
            href={site.download}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-[13.5px] font-medium text-[#0b1411] transition-colors hover:bg-[#4ade9f]"
          >
            <DownloadIcon size={14} />
            Скачать
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Меню"
            className="ml-0.5 inline-flex size-9 items-center justify-center rounded-lg border border-line text-muted md:hidden"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M3.5 3.5l9 9m0-9-9 9" /> : <path d="M2.5 4.5h11m-11 3.5h11m-11 3.5h11" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-[#14161a] md:hidden">
          <nav className="mx-auto flex max-w-[1120px] flex-col px-5 py-2" aria-label="Мобильная навигация">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#1f2228] py-3 text-[14px] text-muted last:border-0 hover:text-text"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-3 text-[14px] text-muted hover:text-text"
            >
              <GithubIcon size={15} /> GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
