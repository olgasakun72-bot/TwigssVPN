import { site } from "../config.js";
import { MARK_PATH, MARK_VIEWBOX } from "../markPath.js";
import { ClockIcon } from "./Icons.jsx";

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`mono text-[11px] uppercase tracking-[0.16em] text-dim ${className}`}>
      {children}
    </p>
  );
}

export function SectionHead({ eyebrow, title, note, aside }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="text-[1.6rem] font-semibold leading-tight tracking-tight text-text sm:text-[1.9rem]">
          {title}
        </h2>
        {note && <p className="mt-3 text-[15px] leading-relaxed text-muted">{note}</p>}
      </div>
      {aside}
    </div>
  );
}

export function ButtonPrimary({ href, children, className = "", ...rest }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-[#0b1411] transition-colors hover:bg-[#4ade9f] ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

/**
 * Кнопка скачивания. Пока публичных сборок нет — она не притворяется ссылкой,
 * а честно показывает статус.
 */
export function DownloadButton({ className = "", size = "lg", showHint = true }) {
  const big = size === "lg";
  if (site.downloadAvailable && site.download) {
    return (
      <a
        href={site.download}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-4 py-2.5 font-medium text-[#0b1411] transition-colors hover:bg-[#4ade9f] ${
          big ? "text-[14.5px]" : "text-[13.5px]"
        } ${className}`}
      >
        Скачать для Windows (.exe)
      </a>
    );
  }
  return (
    <span
      role="link"
      aria-disabled="true"
      title="Публичных сборок пока нет"
      className={`inline-flex cursor-not-allowed select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-[#1c1f25] font-medium text-muted ${
        big ? "px-4 py-2.5 text-[14px]" : "px-3.5 py-2 text-[13.5px]"
      } ${className}`}
    >
      <ClockIcon size={big ? 15 : 14} className="text-dim" />
      В разработке
      {showHint && (
        <span className="hidden text-[11px] font-normal text-dim sm:inline">
          · сборок пока нет
        </span>
      )}
    </span>
  );
}

export function ButtonGhost({ href, children, className = "", ...rest }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-transparent px-4 py-2.5 text-[13.5px] text-text transition-colors hover:border-[#3a3e48] hover:bg-[#1c1f25] ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Mark({ size = 26, className = "", color = "#E6E8E4" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={MARK_VIEWBOX}
      className={className}
      aria-hidden="true"
      fill={color}
    >
      <path fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export function Logo({ href = "#top", size = 26 }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2.5" aria-label="Tw1gss — на главную">
      <Mark size={size} />
      <span className="mono text-[17px] font-medium tracking-tight text-text">
        Tw1gss
      </span>
      <span className="mono hidden rounded border border-line px-1.5 py-[1px] text-[10px] uppercase tracking-wide text-dim min-[360px]:inline-block">
        beta
      </span>
    </a>
  );
}

export function Dot({ className = "" }) {
  return (
    <span
      className={`inline-block size-[6px] rounded-full ${className}`}
      aria-hidden="true"
    />
  );
}

export { site };
