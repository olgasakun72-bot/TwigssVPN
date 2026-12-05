import { site } from "../config.js";
import { MARK_PATH, MARK_VIEWBOX } from "../markPath.js";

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
      <span className="mono rounded border border-line px-1.5 py-[1px] text-[10px] uppercase tracking-wide text-dim">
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
