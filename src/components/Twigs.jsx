import { useEffect, useState } from "react";

/**
 * Твигс — маленький настольный питомец из Tw1gss.
 * Нарисован вручную в SVG: тело, уши, глаза, лапки. Никаких растровых картинок
 * и анимаций по таймеру — меняется только выражение по действиям пользователя.
 */
const ACCENT = "#34d399";

export function Twigs({ size = 120, mood = "idle", blink = false, className = "" }) {
  const squint = mood === "pat" || mood === "happy";
  const wide = mood === "feed";
  const eyesClosed = blink || squint;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Питомец Твигс"
    >
      {/* уши */}
      <path d="M38 39 L33 20 L52 30 Z" fill="#20232a" stroke="#353a44" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M82 39 L87 20 L68 30 Z" fill="#20232a" stroke="#353a44" strokeWidth="1.5" strokeLinejoin="round" />

      {/* уши внутри */}
      <path d="M40 36 L37 26 L47 31 Z" fill="#2c313a" />
      <path d="M80 36 L83 26 L73 31 Z" fill="#2c313a" />

      {/* тело */}
      <path
        d="M60 30c17 0 28 10.5 28 26.5S77 84 60 84 32 72.5 32 56.5 43 30 60 30Z"
        fill="#1f2229"
        stroke="#3a3f4a"
        strokeWidth="1.6"
      />

      {/* блик сверху */}
      <path
        d="M45 40c3.2-3.4 7.6-5.2 12-5.6"
        stroke="#2b3037"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* глаза */}
      {eyesClosed ? (
        <>
          <path d="M45 57c2.4-2.6 5.6-2.6 8 0" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M67 57c2.4-2.6 5.6-2.6 8 0" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="49" cy="56" rx={wide ? 4.6 : 4} ry={wide ? 5.4 : 4.8} fill="#e8e9ec" />
          <ellipse cx="71" cy="56" rx={wide ? 4.6 : 4} ry={wide ? 5.4 : 4.8} fill="#e8e9ec" />
          <circle cx={wide ? 50.2 : 49.6} cy={wide ? 56.6 : 56.4} r={wide ? 2.2 : 1.9} fill="#14161a" />
          <circle cx={wide ? 72.2 : 71.6} cy={wide ? 56.6 : 56.4} r={wide ? 2.2 : 1.9} fill="#14161a" />
          <circle cx={48.2} cy={54.4} r="0.9" fill="#ffffff" opacity="0.85" />
          <circle cx={70.2} cy={54.4} r="0.9" fill="#ffffff" opacity="0.85" />
        </>
      )}

      {/* клюв */}
      <path d="M57 63.5 L63 63.5 L60 67.5 Z" fill="#3f4550" stroke="#4c535f" strokeWidth="1" strokeLinejoin="round" />

      {/* лапки */}
      <path d="M51 84v6M60 84v7M69 84v6" stroke="#3a3f4a" strokeWidth="2.6" strokeLinecap="round" />

      {/* румянец при кормлении / поглаживании */}
      {(mood === "pat" || mood === "feed") && (
        <>
          <ellipse cx="41" cy="64" rx="4" ry="2.2" fill={ACCENT} opacity="0.22" />
          <ellipse cx="79" cy="64" rx="4" ry="2.2" fill={ACCENT} opacity="0.22" />
        </>
      )}
    </svg>
  );
}

/** Эмодзи-крошки для кнопки «Покормить» */
export const Crumbs = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <circle cx="3" cy="4" r="1.6" fill="currentColor" />
    <circle cx="8" cy="9" r="1.2" fill="currentColor" />
    <circle cx="11" cy="4" r="0.9" fill="currentColor" />
  </svg>
);

export function useBlink(active = true) {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (!active) return;
    let t, alive = true;
    const loop = () => {
      t = setTimeout(() => {
        if (!alive) return;
        setBlink(true);
        setTimeout(() => {
          if (!alive) return;
          setBlink(false);
          loop();
        }, 130);
      }, 3600 + Math.random() * 3200);
    };
    loop();
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [active]);
  return blink;
}
